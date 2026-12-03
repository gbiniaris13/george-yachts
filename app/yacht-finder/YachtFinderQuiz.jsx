'use client';

// B.2 (Roberto master rebuild brief, May 2026) — Smart Match Quiz.
//
// Replaces the previous 5-question emoji-driven version. Brief
// strict-spec rewrite:
//   • Q1 — Personal warmth ("Hi — I'm George.") + group composition
//   • Q2 — Geographic vibe (region of Greece)
//   • Q3 — Style / rhythm
//   • Q4 — Investment range pills
//   • Q5 — Approximate dates (optional)
//   • Q6 — Contact (name / email / phone + WhatsApp/Telegram pref)
//
// On submit:
//   • POST /api/inquiry with full quiz state + matched yacht slugs
//   • Telegram fires to George (lib/telegram.js)
//   • Email auto-confirm via existing pipeline
//   • Result screen shows top 3 yacht matches (algorithm: filter by
//     region + budget + group size + style tags + idealFor)
//   • Each result has a 2-line reasoning ("Why this yacht for you")
//
// Identity rules: no "Founder/Owner", no years claims, no charter
// counts. Pull-quotes attribute "George P. Biniaris, Managing Broker".
// Result-screen line: "George will personally review your match and
// send a complete proposal within 24 hours."
//
// Acceptance criteria from brief:
//   • Quiz completion under 90 seconds for typical user
//   • Match algorithm yields 3 distinct yachts
//   • Telegram alert lands within 5s of submit
//   • SSR-safe (Q1 visible without JS)

import { useState, useMemo, useRef, useEffect } from 'react';
import { collectVisitorContext } from '@/lib/visitorContext';
import FormVisitNote from '@/app/components/FormVisitNote';
import { REQUIRED_NOTE, firstContactError } from '@/lib/requiredContact';
import Link from 'next/link';
import Image from 'next/image';

// Phase 7 Round 10 (2026-05-11) — URL-param prefill. Combo landing
// pages (e.g. /honeymoon-yacht-charter-santorini) link here with
// ?usecase=honeymoon&region=Cyclades&type=motor. This helper reads
// those params and pre-seeds answers so visitors arrive 1-2 steps
// further into the quiz instead of restarting from scratch. The
// existing 5 questions still appear; pre-seeded values can be
// changed by the visitor as normal.
const USECASE_TO_GROUP = {
  honeymoon: 'couple',
  anniversary: 'couple',
  romantic: 'couple',
  family: 'family',
  multigenerational: 'multigen',
  corporate: 'corporate',
  wedding: 'friends',
  bachelor: 'friends',
  // 2026-05-12 — added 'group' which the multi-yacht / large-group
  // landing pages emit in their CTA URLs (e.g.
  // /multi-yacht-charter-greece-large-group → /yacht-finder?usecase=group).
  // Was silently dropped before this entry existed.
  group: 'friends',
};
const REGION_PARAM_MAP = {
  cyclades: 'cyclades',
  ionian: 'ionian',
  saronic: 'saronic',
  dodecanese: 'any', // not a quiz option — fall back to "any"
  sporades: 'any',
};
// Phase 7 R24 (2026-05-12, technical brief Priority 1E) - island
// to region mapping so the quiz can pre-seed region from the
// island name. Used both for ?from=mykonos URL params and for
// document.referrer-based prefill from island root pages.
const ISLAND_TO_REGION = {
  // Cyclades
  mykonos: 'cyclades',
  santorini: 'cyclades',
  paros: 'cyclades',
  naxos: 'cyclades',
  milos: 'cyclades',
  folegandros: 'cyclades',
  sifnos: 'cyclades',
  ios: 'cyclades',
  antiparos: 'cyclades',
  tinos: 'cyclades',
  andros: 'cyclades',
  // Ionian
  corfu: 'ionian',
  lefkada: 'ionian',
  kefalonia: 'ionian',
  ithaca: 'ionian',
  paxos: 'ionian',
  zakynthos: 'ionian',
  // Saronic
  hydra: 'saronic',
  spetses: 'saronic',
  // Dodecanese + Sporades fall back to 'any' since not first-class
  // quiz options in QUESTION 2 yet.
  rhodes: 'any',
  symi: 'any',
  kos: 'any',
  patmos: 'any',
  skiathos: 'any',
  skopelos: 'any',
  'crete-chania': 'any',
  athens: 'any',
};
// Read the referrer pathname (same-origin only) and try to extract
// island context from URLs like /yacht-charter-mykonos,
// /yacht-charter-mykonos-anchorages, /greek-yacht-charter-vs-croatia,
// /motor-yacht-charter-mykonos, etc. Returns the matched island slug
// or null.
function extractIslandFromPath(path) {
  if (!path || typeof path !== 'string') return null;
  // /yacht-charter-{slug}, /motor-yacht-charter-{slug}, etc.
  // Iterate known islands longest-first to avoid partial matches.
  const islandsLongestFirst = Object.keys(ISLAND_TO_REGION).sort(
    (a, b) => b.length - a.length
  );
  for (const island of islandsLongestFirst) {
    const re = new RegExp(`(?:^|/|-)${island}(?:-|/|$)`);
    if (re.test(path)) return island;
  }
  return null;
}
function prefillFromUrl() {
  if (typeof window === 'undefined') return {};
  try {
    const sp = new URLSearchParams(window.location.search);
    const out = {};
    const usecase = (sp.get('usecase') || '').toLowerCase();
    const region = (sp.get('region') || '').toLowerCase();
    if (usecase && USECASE_TO_GROUP[usecase]) out.group = USECASE_TO_GROUP[usecase];
    if (region && REGION_PARAM_MAP[region]) out.region = REGION_PARAM_MAP[region];

    // Phase 7 R24 - new ?from= param. Brief spec: ?from=mykonos
    // pre-fills region=cyclades. Mapped via ISLAND_TO_REGION above.
    const fromParam = (sp.get('from') || '').toLowerCase();
    if (fromParam && ISLAND_TO_REGION[fromParam]) {
      out.region = ISLAND_TO_REGION[fromParam];
    }
    // Also accept ?island= as an alternative param name.
    const islandParam = (sp.get('island') || '').toLowerCase();
    if (islandParam && ISLAND_TO_REGION[islandParam]) {
      out.region = ISLAND_TO_REGION[islandParam];
    }

    // Phase 7 R24 - document.referrer fallback. If no URL params
    // pre-seeded the region, try to infer from the referrer page.
    // Same-origin only to avoid leaking referrer interpretation
    // across domains.
    if (!out.region && document?.referrer) {
      try {
        const referrerUrl = new URL(document.referrer);
        if (referrerUrl.hostname === window.location.hostname) {
          const inferredIsland = extractIslandFromPath(referrerUrl.pathname);
          if (inferredIsland) {
            out.region = ISLAND_TO_REGION[inferredIsland];
          }
        }
      } catch {
        // bad referrer URL, skip
      }
    }

    // We don't prefill rhythm or budget from URLs — those are
    // genuinely personal choices the visitor should make.
    return out;
  } catch {
    return {};
  }
}

const GOLD = '#DAA110';

const QUESTIONS = [
  {
    id: 'group',
    eyebrow: "Hi - I'm George.",
    intro: 'Before I match you with the right yacht, tell me one thing.',
    title: "Who's coming with you?",
    options: [
      { value: 'couple', label: 'My partner and I' },
      { value: 'family', label: 'Family with children' },
      { value: 'friends', label: 'A group of friends' },
      { value: 'corporate', label: 'A team or corporate event' },
      { value: 'multigen', label: 'Multi-generational (3 generations)' },
    ],
  },
  {
    id: 'region',
    eyebrow: 'Question 2 of 5',
    title: 'Which corner of Greece feels right?',
    options: [
      {
        value: 'cyclades',
        label: 'Cyclades',
        sub: 'Mykonos, Santorini, Paros - energetic, iconic',
      },
      {
        value: 'ionian',
        label: 'Ionian',
        sub: 'Corfu, Lefkada, Kefalonia - calm, family-friendly',
      },
      {
        value: 'saronic',
        label: 'Saronic',
        sub: 'Hydra, Spetses - short charters from Athens',
      },
      { value: 'any', label: 'I want George to recommend', sub: '' },
    ],
  },
  {
    id: 'rhythm',
    eyebrow: 'Question 3 of 5',
    title: "What's the rhythm you want?",
    options: [
      {
        value: 'quiet',
        label: 'Quiet luxury',
        sub: 'Chef dinners, hidden coves, no crowds',
      },
      {
        value: 'active',
        label: 'Active',
        sub: 'Water toys, beach clubs, snorkeling, sailing',
      },
      {
        value: 'social',
        label: 'Social',
        sub: 'Mykonos nightlife, Nammos, anchored beach parties',
      },
      { value: 'mix', label: 'A bit of everything', sub: '' },
    ],
  },
  {
    id: 'budget',
    eyebrow: 'Question 4 of 5',
    title: 'Investment range for the week',
    options: [
      // 2026-11-02 (George): no option below the floor. The list starts
      // where the fleet starts, EUR 17,000 a week base.
      {
        value: '17-25',
        label: '€17K - €25K',
        sub: 'Catamaran Fleet - the entry crewed catamarans',
      },
      { value: '25-40', label: '€25K - €40K', sub: 'Mid-tier crewed' },
      { value: '40-100', label: '€40K - €100K', sub: 'Premium crewed' },
      { value: 'over-100', label: '€100K+', sub: 'Superyachts' },
      { value: 'discuss', label: "I'd rather discuss with George", sub: '' },
    ],
  },
  {
    id: 'dates',
    eyebrow: 'Question 5 of 5 · Optional',
    title: 'Approximate dates',
    sub: 'Leave blank if your dates are still flexible.',
    custom: 'dates',
  },
];

function matchYachts(answers, fleet) {
  if (!Array.isArray(fleet) || fleet.length === 0) return [];

  const scored = fleet.map((y) => {
    let score = 0;

    // Group → guest count
    const g = answers.group;
    if (g === 'couple' && y.guests <= 4) score += 20;
    else if (g === 'couple' && y.guests <= 6) score += 12;
    if (g === 'family' && y.guests >= 6 && y.guests <= 10) score += 18;
    if (g === 'friends' && y.guests >= 8) score += 18;
    if (g === 'corporate' && y.guests >= 10) score += 18;
    if (g === 'multigen' && y.guests >= 10) score += 16;

    // Budget bucket
    const b = answers.budget;
    if (b === '17-25' && y.price <= 25000) score += 25;
    if (b === '25-40' && y.price > 25000 && y.price <= 40000) score += 25;
    if (b === '40-100' && y.price > 40000 && y.price <= 100000) score += 25;
    if (b === 'over-100' && y.price > 100000) score += 25;
    // Adjacent partial credit
    if (b === '25-40' && y.price >= 20000 && y.price <= 25000) score += 8;
    if (b === '40-100' && y.price >= 30000 && y.price < 40000) score += 8;
    if (b === 'discuss') score += 5;

    // Rhythm → tag matching
    const r = answers.rhythm;
    if (r === 'quiet' && (y.tags.includes('relaxation') || y.tags.includes('cuisine'))) score += 10;
    if (r === 'active' && (y.tags.includes('watersports') || y.tags.includes('adventure'))) score += 10;
    if (r === 'social' && y.tags.includes('design')) score += 6;
    if (r === 'social' && y.guests >= 8) score += 4;

    // Region — best-effort: yachts often base in regions but the
    // schema doesn't always tag them. We give partial credit for
    // "any" so the algorithm doesn't fail when the visitor defers
    // to George.
    if (answers.region === 'any') score += 3;

    return { ...y, score };
  });

  // Best fit first; between equal fits, the lower weekly rate first (1/12/2026).
  scored.sort((a, b) => b.score - a.score || a.price - b.price);
  // Take top 3, but try to ensure variety — different yacht slugs
  // (which is implicit via fleet uniqueness).
  return scored.slice(0, 3);
}

function buildReasoning(yacht, answers) {
  const bits = [];
  if (answers.group === 'family' && yacht.guests >= 8) {
    bits.push(`Sleeps ${yacht.guests}, ideal for a family of your size`);
  } else if (answers.group === 'couple' && yacht.guests <= 6) {
    bits.push('Quietly sized for two - no wasted space');
  } else if (answers.group === 'friends' && yacht.guests >= 8) {
    bits.push(`Sleeps ${yacht.guests} comfortably - your group, your yacht`);
  } else if (yacht.guests) {
    bits.push(`Sleeps ${yacht.guests}`);
  }
  if (answers.rhythm === 'quiet') bits.push('crew tuned to discreet, slow-day cruising');
  else if (answers.rhythm === 'active' && yacht.tags.includes('watersports')) bits.push('full water toys onboard');
  else if (answers.rhythm === 'social') bits.push('proven fit for the Mykonos circuit');
  if (yacht.builder) bits.push(`${yacht.builder}`);
  return bits.slice(0, 2).join(' · ');
}

export default function YachtFinderQuiz({ fleet = [] }) {
  // Phase 7 Round 10 — URL-prefill state runs through useEffect to
  // stay hydration-safe (initial render must match SSR's empty
  // state). Brief flash of Q1 is acceptable.
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [contact, setContact] = useState({
    name: '',
    email: '',
    phone: '',
    channel: 'email',
    website: '', // honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const sectionRef = useRef(null);

  const totalSteps = QUESTIONS.length + 1; // questions + contact
  const isContact = step === QUESTIONS.length;
  const matches = useMemo(() => matchYachts(answers, fleet), [answers, fleet]);

  // Phase 7 Round 10 — read URL params once on mount and jump
  // ahead in the quiz if combo-page CTAs pre-answered some questions.
  useEffect(() => {
    const seed = prefillFromUrl();
    if (Object.keys(seed).length === 0) return;
    setAnswers((prev) => ({ ...seed, ...prev }));
    let next = 0;
    if (seed.group && seed.region) next = 2;
    else if (seed.group || seed.region) next = 1;
    if (next > 0) setStep(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Smooth scroll to top of card on step change
  useEffect(() => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step, done]);

  // N.1 — quiz_started fires once on first Q1 mount; quiz_step_view
  // fires on every step change so abandonment can be measured per Q.
  useEffect(() => {
    if (step === 0 && !done) {
      try {
        window.gtag?.('event', 'quiz_started', { source: 'smart_match_quiz' });
      } catch {}
    }
    try {
      window.gtag?.('event', 'quiz_step_view', { step: step + 1 });
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, done]);

  // N.1 — quiz_abandoned_qN fires when the visitor leaves the page mid-quiz.
  // Skip when done=true (they completed). Use sendBeacon-friendly gtag event.
  useEffect(() => {
    const onLeave = () => {
      if (done) return;
      if (step === 0) return; // didn't engage past Q1 view
      try {
        window.gtag?.('event', `quiz_abandoned_q${step + 1}`, { step: step + 1 });
        window.gtag?.('event', 'quiz_abandoned', { step: step + 1 });
      } catch {}
    };
    window.addEventListener('beforeunload', onLeave);
    window.addEventListener('pagehide', onLeave);
    return () => {
      window.removeEventListener('beforeunload', onLeave);
      window.removeEventListener('pagehide', onLeave);
    };
  }, [step, done]);

  const handleAnswer = (qid, value) => {
    setAnswers((p) => ({ ...p, [qid]: value }));
    setStep((s) => s + 1);
  };

  const handleSkip = () => setStep((s) => s + 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    // 2026-11-02 (George): name, email and phone are required.
    const problem = firstContactError(contact);
    if (problem) {
      setError(problem.message);
      return;
    }
    setSubmitting(true);
    setError('');

    let recaptchaToken = '';
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    if (siteKey && typeof window !== 'undefined' && window.grecaptcha?.enterprise) {
      try {
        recaptchaToken = await window.grecaptcha.enterprise.execute(siteKey, {
          action: 'smart_match_quiz',
        });
      } catch {}
    }

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
          dates: answers.dates || '',
          message: `Smart Match Quiz: ${JSON.stringify(answers)}`,
          shortlist: matches.map((y) => ({
            slug: y.slug,
            name: y.name,
            weeklyRatePrice: `€${y.price.toLocaleString('en-US')}`,
          })),
          source: 'smart_match_quiz',
          preferredChannel: contact.channel,
          recaptchaToken,
          website: contact.website,
          visitor_context: collectVisitorContext(),
        }),
      });
      if (!res.ok) {
        setError('Something went wrong. Please try again or message George on WhatsApp.');
        setSubmitting(false);
        return;
      }
      try {
        window.gtag?.('event', 'quiz_completed', { matches: matches.length });
      } catch {}
      setDone(true);
    } catch {
      setError('Network error - please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div style={{ background: '#0D1B2A', color: '#F8F5F0', minHeight: '100vh', paddingBottom: 80 }}>
      <section
        ref={sectionRef}
        style={{
          maxWidth: 720,
          margin: '0 auto',
          padding: '80px 24px 0',
        }}
      >
        {/* Progress */}
        {!done && (
          <div style={{ display: 'flex', gap: 6, marginBottom: 36 }}>
            {Array.from({ length: totalSteps }).map((_, i) => (
              <span
                key={i}
                aria-hidden="true"
                style={{
                  flex: 1,
                  height: 2,
                  background: i <= step ? GOLD : 'rgba(248, 245, 240,0.08)',
                  transition: 'background 0.4s ease',
                }}
              />
            ))}
          </div>
        )}

        {!done && !isContact && (
          <QuestionStep
            q={QUESTIONS[step]}
            onAnswer={handleAnswer}
            onSkip={handleSkip}
            onBack={step > 0 ? () => setStep(step - 1) : null}
            value={answers[QUESTIONS[step]?.id]}
            setValue={(v) => setAnswers((p) => ({ ...p, [QUESTIONS[step].id]: v }))}
          />
        )}

        {!done && isContact && (
          <ContactStep
            contact={contact}
            setContact={setContact}
            onBack={() => setStep(step - 1)}
            onSubmit={handleSubmit}
            submitting={submitting}
            error={error}
            matchCount={matches.length}
          />
        )}

        {done && <ResultScreen matches={matches} answers={answers} />}
      </section>
    </div>
  );
}

function QuestionStep({ q, onAnswer, onSkip, onBack, value, setValue }) {
  if (!q) return null;
  return (
    <div>
      {q.eyebrow && (
        <p
          style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: 10,
            letterSpacing: '0.42em',
            textTransform: 'uppercase',
            color: GOLD,
            fontWeight: 600,
            margin: '0 0 14px',
          }}
        >
          {q.eyebrow}
        </p>
      )}
      {q.intro && (
        <p
          style={{
            fontFamily: "var(--gy-font-editorial)",
            fontStyle: 'italic',
            fontSize: 18,
            color: 'rgba(248,245,240,0.85)',
            margin: '0 0 18px',
            lineHeight: 1.5,
          }}
        >
          {q.intro}
        </p>
      )}
      <h1
        style={{
          fontFamily: "var(--gy-font-editorial)",
          fontSize: 'clamp(28px, 4.4vw, 44px)',
          fontWeight: 300,
          color: '#F8F5F0',
          margin: '0 0 36px',
          lineHeight: 1.2,
          letterSpacing: '0.01em',
        }}
      >
        {q.title}
      </h1>
      {q.sub && (
        <p
          style={{
            fontFamily: "var(--gy-font-editorial)",
            fontStyle: 'italic',
            fontSize: 16,
            color: 'rgba(248,245,240,0.72)',
            margin: '-24px 0 28px',
          }}
        >
          {q.sub}
        </p>
      )}

      {q.custom === 'dates' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <input
            type="text"
            value={value || ''}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 5-12 July 2026, or July 2026"
            aria-label="Approximate dates"
            style={{
              width: '100%',
              background: 'transparent',
              border: '1px solid rgba(248, 245, 240,0.18)',
              color: '#F8F5F0',
              padding: '16px 18px',
              fontFamily: "var(--gy-font-ui)",
              fontSize: 14,
              outline: 'none',
              borderRadius: 0,
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = GOLD)}
            onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(248, 245, 240,0.18)')}
          />
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => onAnswer(q.id, value || '')}
              style={primaryBtnStyle}
              data-cursor="Continue"
            >
              Continue →
            </button>
            <button type="button" onClick={onSkip} style={ghostBtnStyle}>
              Skip
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {q.options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onAnswer(q.id, opt.value)}
              data-cursor="Select"
              style={{
                textAlign: 'left',
                padding: '18px 22px',
                background: 'transparent',
                border: '1px solid rgba(248, 245, 240,0.15)',
                color: '#F8F5F0',
                fontFamily: "var(--gy-font-editorial)",
                fontSize: 18,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(218, 161, 16,0.08)';
                e.currentTarget.style.borderColor = GOLD;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'rgba(248, 245, 240,0.15)';
              }}
            >
              <div style={{ fontWeight: 400 }}>{opt.label}</div>
              {opt.sub && (
                <div
                  style={{
                    fontFamily: "var(--gy-font-ui)",
                    fontStyle: 'normal',
                    fontSize: 11,
                    color: 'rgba(248,245,240,0.6)',
                    letterSpacing: '0.04em',
                    marginTop: 4,
                  }}
                >
                  {opt.sub}
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {onBack && (
        <button
          type="button"
          onClick={onBack}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'rgba(248,245,240,0.6)',
            fontFamily: "var(--gy-font-ui)",
            fontSize: 11,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            marginTop: 24,
            cursor: 'pointer',
            padding: 0,
          }}
        >
          ← Back
        </button>
      )}
    </div>
  );
}

function ContactStep({ contact, setContact, onBack, onSubmit, submitting, error, matchCount }) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <p
        style={{
          fontFamily: "var(--gy-font-ui)",
          fontSize: 10,
          letterSpacing: '0.42em',
          textTransform: 'uppercase',
          color: GOLD,
          fontWeight: 600,
          margin: '0 0 14px',
        }}
      >
        Last step
      </p>
      <h2
        style={{
          fontFamily: "var(--gy-font-editorial)",
          fontSize: 'clamp(28px, 4.4vw, 44px)',
          fontWeight: 300,
          color: '#F8F5F0',
          margin: '0 0 14px',
          lineHeight: 1.2,
        }}
      >
        Where shall I send your three yacht matches?
      </h2>
      <p
        style={{
          fontFamily: "var(--gy-font-editorial)",
          fontStyle: 'italic',
          fontSize: 16,
          color: 'rgba(248,245,240,0.78)',
          margin: '0 0 32px',
          lineHeight: 1.5,
        }}
      >
        I&rsquo;ve picked {matchCount || 'a small set of'} yachts that fit. I&rsquo;ll personally
        review them and send you a complete proposal within 24 hours.
      </p>

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        value={contact.website}
        onChange={(e) => setContact({ ...contact, website: e.target.value })}
        style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, opacity: 0 }}
      />

      <Field
        label="Full name"
        autoComplete="name"
        value={contact.name}
        onChange={(v) => setContact({ ...contact, name: v })}
        required
      />
      <Field
        label="Email"
        type="email"
        value={contact.email}
        onChange={(v) => setContact({ ...contact, email: v })}
        required
      />
      <Field
        label="Phone / WhatsApp"
        type="tel"
        autoComplete="tel"
        inputMode="tel"
        value={contact.phone}
        onChange={(v) => setContact({ ...contact, phone: v })}
        required
      />
      <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 11.5, color: 'rgba(248,245,240,0.6)', margin: '12px 0 0', lineHeight: 1.5 }}>
        {REQUIRED_NOTE}
      </p>

      <div style={{ marginTop: 24 }}>
        <span
          style={{
            display: 'block',
            fontFamily: "var(--gy-font-ui)",
            fontSize: 9,
            letterSpacing: '0.32em',
            textTransform: 'uppercase',
            color: 'rgba(248,245,240,0.72)',
            marginBottom: 10,
          }}
        >
          Where should George reply?
        </span>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['email', 'whatsapp', 'telegram', 'sms'].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setContact({ ...contact, channel: c })}
              style={{
                padding: '9px 14px',
                fontSize: 10,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                fontWeight: 600,
                border: `1px solid ${contact.channel === c ? GOLD : 'rgba(248, 245, 240,0.2)'}`,
                background: contact.channel === c ? 'rgba(218, 161, 16,0.12)' : 'transparent',
                color: contact.channel === c ? GOLD : 'rgba(248,245,240,0.82)',
                cursor: 'pointer',
                fontFamily: "var(--gy-font-ui)",
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p role="alert" style={{ color: '#e57373', fontSize: 12, marginTop: 16 }}>
          {error}
        </p>
      )}

      <div style={{ display: 'flex', gap: 12, marginTop: 32, alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="submit" disabled={submitting} style={primaryBtnStyle}>
          {submitting ? 'Sending…' : 'Send to George'}
        </button>
        <button type="button" onClick={onBack} style={ghostBtnStyle}>
          ← Back
        </button>
      </div>

      <p
        style={{
          fontFamily: "var(--gy-font-ui)",
          fontSize: 9,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'rgba(248,245,240,0.5)',
          marginTop: 18,
        }}
      >
        George personally reviews every submission. Reply within 24 hours.
      </p>
      <FormVisitNote />
    </form>
  );
}

function ResultScreen({ matches, answers }) {
  return (
    <div>
      <p
        style={{
          fontFamily: "var(--gy-font-ui)",
          fontSize: 10,
          letterSpacing: '0.42em',
          textTransform: 'uppercase',
          color: GOLD,
          fontWeight: 600,
          margin: '0 0 14px',
        }}
      >
        George&rsquo;s selection
      </p>
      <h2
        style={{
          fontFamily: "var(--gy-font-editorial)",
          fontSize: 'clamp(30px, 4.5vw, 48px)',
          fontWeight: 300,
          color: '#F8F5F0',
          margin: '0 0 18px',
          lineHeight: 1.2,
        }}
      >
        Three yachts I picked for you
      </h2>
      <p
        style={{
          fontFamily: "var(--gy-font-editorial)",
          fontStyle: 'italic',
          fontSize: 16,
          color: 'rgba(248,245,240,0.85)',
          margin: '0 0 36px',
          lineHeight: 1.6,
        }}
      >
        These are the closest matches in this house. I&rsquo;ll personally review your
        answers and send a complete proposal within 24 hours.
      </p>

      {matches.length === 0 ? (
        <p style={{ color: 'rgba(248,245,240,0.78)' }}>
          I couldn&rsquo;t find an exact match in our active fleet - but that&rsquo;s
          why I do this work personally. Watch for an email from me shortly.
        </p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 16 }}>
          {matches.map((y) => (
            <li
              key={y.slug}
              style={{
                background: 'rgba(248, 245, 240,0.03)',
                border: '1px solid rgba(248, 245, 240,0.08)',
                padding: 20,
                display: 'flex',
                gap: 16,
                alignItems: 'flex-start',
                flexWrap: 'wrap',
              }}
            >
              {y.img && (
                <Image
                  src={`${y.img}?w=240&h=180&fit=crop&auto=format`}
                  alt={y.name}
                  width={140}
                  height={105}
                  style={{ objectFit: 'cover', flex: '0 0 auto' }}
                />
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p
                  style={{
                    fontFamily: "var(--gy-font-editorial)",
                    fontSize: 22,
                    color: '#F8F5F0',
                    margin: '0 0 4px',
                    fontWeight: 400,
                  }}
                >
                  {y.name}
                </p>
                <p
                  style={{
                    fontFamily: "var(--gy-font-ui)",
                    fontSize: 11,
                    color: 'rgba(248,245,240,0.72)',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    margin: '0 0 8px',
                  }}
                >
                  {y.length} · {y.guests} guests · €{y.price.toLocaleString('en-US')}/week
                </p>
                <p
                  style={{
                    fontFamily: "var(--gy-font-editorial)",
                    fontStyle: 'italic',
                    fontSize: 14,
                    color: 'rgba(248,245,240,0.82)',
                    margin: '0 0 12px',
                    lineHeight: 1.5,
                  }}
                >
                  {buildReasoning(y, answers)}
                </p>
                <Link
                  href={`/yachts/${y.slug}`}
                  style={{
                    fontFamily: "var(--gy-font-ui)",
                    fontSize: 10,
                    letterSpacing: '0.32em',
                    textTransform: 'uppercase',
                    color: GOLD,
                    fontWeight: 600,
                    textDecoration: 'none',
                    borderBottom: `1px solid ${GOLD}`,
                    paddingBottom: 2,
                  }}
                >
                  View this yacht →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div
        style={{
          marginTop: 36,
          padding: 24,
          background: 'rgba(218, 161, 16,0.06)',
          border: '1px solid rgba(218, 161, 16,0.3)',
        }}
      >
        <p
          style={{
            fontFamily: "var(--gy-font-editorial)",
            fontStyle: 'italic',
            fontSize: 16,
            color: 'rgba(248,245,240,0.85)',
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          George will personally review your match and send a complete proposal within 24 hours.
        </p>
      </div>
    </div>
  );
}

function Field({ label, type = 'text', value, onChange, required, autoComplete, inputMode }) {
  return (
    <label style={{ display: 'block', marginTop: 18 }}>
      <span
        style={{
          display: 'block',
          fontFamily: "var(--gy-font-ui)",
          fontSize: 9,
          letterSpacing: '0.32em',
          textTransform: 'uppercase',
          color: 'rgba(248,245,240,0.72)',
          marginBottom: 6,
        }}
      >
        {label}
        {required && <span style={{ color: GOLD }}> *</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        aria-required={required ? 'true' : undefined}
        autoComplete={autoComplete || (type === 'email' ? 'email' : 'off')}
        inputMode={inputMode}
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          borderBottom: '1px solid rgba(248, 245, 240,0.25)',
          color: '#F8F5F0',
          padding: '10px 0',
          fontSize: 14,
          fontFamily: "var(--gy-font-ui)",
          outline: 'none',
          transition: 'border-color 0.3s ease',
          borderRadius: 0,
        }}
        onFocus={(e) => (e.currentTarget.style.borderBottomColor = GOLD)}
        onBlur={(e) => (e.currentTarget.style.borderBottomColor = 'rgba(248, 245, 240,0.25)')}
      />
    </label>
  );
}

const primaryBtnStyle = {
  padding: '14px 30px',
  background: 'linear-gradient(135deg, #B58A0A 0%, #F0C756 38%, #DAA110 62%, #B58A0A 100%)',
  color: '#0D1B2A',
  border: '1px solid rgba(218, 161, 16,0.6)',
  fontFamily: "var(--gy-font-ui)",
  fontSize: 11,
  letterSpacing: '0.32em',
  textTransform: 'uppercase',
  fontWeight: 700,
  cursor: 'pointer',
};

const ghostBtnStyle = {
  padding: '14px 24px',
  background: 'transparent',
  color: 'rgba(248, 245, 240,0.85)',
  border: '1px solid rgba(248, 245, 240,0.25)',
  fontFamily: "var(--gy-font-ui)",
  fontSize: 11,
  letterSpacing: '0.32em',
  textTransform: 'uppercase',
  fontWeight: 600,
  cursor: 'pointer',
};
