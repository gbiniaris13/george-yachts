"use client";

// D3 — Smart Inquiry Form (Typeform-style, George Yachts edition).
//
// Single-question-per-screen flow. Each step auto-focuses the input,
// progresses on Enter or button click, and feeds a progress bar at
// the top. At the end we POST to /api/lead-gate so every finished
// inquiry shows up in Telegram + Gmail + newsletter:subscribers set.
//
// Questions were tuned for the info George needs to quote fast:
//   1.  Fleet preference   (Private / Explorer / Not sure)
//   2.  Region              (Cyclades / Ionian / Saronic / Anywhere)
//   3.  Group size
//   4.  When                (rough dates / season)
//   5.  Duration            (days at sea)
//   6.  Budget band         (per-person or per-week)
//   7.  Style anchor        ("tell me the 3 words that describe this trip")
//   8.  Name
//   9.  Email
//  10.  Phone
//  11.  Anything else       (optional free-text)
//
// Visual pattern: black canvas, big serif question, gold accent number,
// minimal inputs, full-width inputs on mobile. prefers-reduced-motion
// gets an instant cross-fade; default is a 180ms slide-up.

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { collectVisitorContext } from "@/lib/visitorContext";
import FormVisitNote from "@/app/components/FormVisitNote";
import PhoneField from "@/app/components/PhoneField";
import { cleanYachtInMind } from "@/lib/yachtInMind";
import { BUDGET_BANDS, BRIEF_STEPS as STEPS, DEFAULT_REQUIRED_MESSAGE } from "@/lib/briefQuestions";
import { REQUIRED_NOTE, REQUIRED_MESSAGES, SEND_FAILED_MESSAGE, isValidEmail, isValidName, isValidPhone } from "@/lib/requiredContact";

const GOLD = "#DAA110";

/* ─── Question set ─────────────────────────────────────────────── */
// 2026-12-21: the questions themselves moved to lib/briefQuestions.js, so the
// client app can read the same list (/api/brief-questions). Nothing else
// moved: the checks, the send and the rescue net are below, as they were.
const eur = (k) => `€${k},000`;
// The tapped steps as one readable line: touching steps merge into one
// range, separate ones are listed apart.
function budgetRange(keys) {
  const picked = BUDGET_BANDS.filter((b) => Array.isArray(keys) && keys.includes(b.key));
  if (!picked.length) return "";
  const runs = [];
  for (const b of picked) {
    const last = runs[runs.length - 1];
    if (last && last.hi === b.lo) last.hi = b.hi;
    else runs.push({ lo: b.lo, hi: b.hi });
  }
  return runs
    .map((r) => (r.hi === null ? `${eur(r.lo)}+` : r.lo === 0 ? `Up to ${eur(r.hi)}` : `${eur(r.lo)} - ${eur(r.hi)}`))
    .join(" or ");
}

const TOTAL = STEPS.length;

// How the charter-history answer reads for George and in the Helm.
const CHARTER_HISTORY = { first: "First yacht charter", before: "Has chartered before" };

// 2026-12-25 (George): where the page stands when the question changes.
// A phone, upright (the Home pill is top left up to 600px, globals.css) or
// held sideways (a short screen). On a tablet and a computer nothing here
// runs, and the page behaves as it always has.
const PHONE = "(max-width: 600px), (max-height: 480px)";
const onPhone = () => window.matchMedia(PHONE).matches;
// One move, never animated: html carries scroll-behavior: smooth, and Lenis
// keeps its own copy of the position (the same call as ScrollMemory.jsx).
function jumpTo(y) {
  const lenis = window.__gyLenis;
  if (lenis && typeof lenis.scrollTo === "function") lenis.scrollTo(y, { immediate: true, force: true });
  window.scrollTo({ top: y, behavior: "instant" });
}

export default function InquiryClient() {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const inputRef = useRef(null);
  // 2026-12-25: the country picked beside the phone. It is not sent on its
  // own (the code is already inside answers.phone); it is only remembered so
  // that Back shows the same country again, e.g. Canada and not the United
  // States, which share +1.
  const [phoneCountry, setPhoneCountry] = useState(undefined);

  // 2026-11-30 (George): the question flow's rescue net, narrowed on 2026-12-03:
  // what was not sent is not collected. If the visitor pressed Send and it broke
  // (server error, no network, page closed before the answer), what they wrote
  // goes to /api/contact/partial, once per session, deduped on the server.
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const finishedRef = useRef(false);
  finishedRef.current = done;
  const attemptsRef = useRef(0);
  const sendErrorRef = useRef("");
  useEffect(() => {
    const rescue = () => {
      try {
        if (finishedRef.current) return;
        if (!(attemptsRef.current > 0) || !/^(http_\d{3}|network_error|in_flight)$/.test(sendErrorRef.current)) return;
        if (sessionStorage.getItem("gy_partial_sent")) return;
        const a = answersRef.current || {};
        const email = String(a.email || "").trim();
        const phone = String(a.phone || "").trim();
        const reachable =
          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || phone.replace(/\D/g, "").length >= 7;
        if (!reachable) return;
        const line = (k, v) => (v ? `${k}: ${v}` : null);
        // The tapped answers read as the labels the visitor saw.
        const shown = (key) => {
          const v = a[key];
          const opt = STEPS.find((s) => s.key === key)?.options?.find((o) => o.value === v);
          return opt ? opt.label : v;
        };
        const range = budgetRange(a.budget);
        const data = {
          name: String(a.name || "").trim(),
          email,
          phone,
          guests: a.guests || "",
          budget: range ? `${range} a week, all in` : "",
          timing: shown("when") || "",
          yacht_in_mind: cleanYachtInMind(a.yacht_in_mind),
          message: [
            "Question flow (/inquiry), the send did not go through.",
            line("Waters", shown("region")),
            line("In three words", a.style),
            line("Occasion", shown("occasion")),
            line("Yacht of interest", a.yacht_of_interest),
            line("Found us via", shown("found")),
            line("Charter experience", CHARTER_HISTORY[a.charter_history]),
            line("Note", a.notes),
          ].filter(Boolean).join(" · "),
          visitor_context: collectVisitorContext(),
          submit_attempts: attemptsRef.current,
          last_submit_error: sendErrorRef.current,
        };
        // text/plain keeps sendBeacon happy in every browser; the route
        // parses the body as JSON regardless of the header.
        const blob = new Blob([JSON.stringify(data)], { type: "text/plain;charset=UTF-8" });
        if (navigator.sendBeacon && navigator.sendBeacon("/api/contact/partial", blob)) {
          sessionStorage.setItem("gy_partial_sent", "1");
        }
      } catch {}
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") rescue();
    };
    window.addEventListener("pagehide", rescue);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pagehide", rescue);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  // Roberto 2026-05-02 — yacht options for the new "yacht_of_interest"
  // step. Populated once on mount from /api/fleet so the visitor
  // sees real yacht names (forces inventory exposure even when they
  // skipped the fleet page on the way here).
  const [yachtOptions, setYachtOptions] = useState([]);

  useEffect(() => {
    let active = true;
    fetch("/api/fleet")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!active) return;
        const list = Array.isArray(d?.yachts) ? d.yachts : [];
        setYachtOptions(
          list.map((y) => ({ value: y.slug || y.name, label: y.name })),
        );
        // Roberto 2026-05-02 — Pre-select a yacht when the visitor
        // arrived via the yacht detail page's "Submit an Inquiry"
        // button (URL shape: /inquiry?yacht=<slug>). Falls through
        // silently if the slug doesn't match anything in the fleet
        // (e.g. yacht just removed from Sanity).
        try {
          const sp = new URLSearchParams(window.location.search);
          const preselect = sp.get("yacht");
          if (preselect && list.some((y) => (y.slug || y.name) === preselect)) {
            setAnswers((a) => ({ ...a, yacht_of_interest: preselect }));
          }
        } catch {
          /* SSR or no URL — ignore */
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const step = STEPS[idx];
  const progress = ((idx + 1) / TOTAL) * 100;

  // 2026-12-25 (George): on a phone every question, and the thank-you, opens
  // the way the page opens, with "QUESTION n / 13" and the whole question in
  // sight, clear of the menu and of the Home pill. Before, a new question
  // inherited the scroll of the one before it: after the budget list the
  // visitor landed on the footer with no question in sight, and on an iPhone
  // the page stayed pushed up after the keyboard (Safari moves the page for
  // the keyboard and does not put it back), so the first line of the
  // questions that followed sat under the Home pill.
  // restRef: where the page stands for the question on screen. Before the
  // paint, so the new question is never seen in the old place.
  const restRef = useRef(0);
  const keyboardUpRef = useRef(false);
  const openedRef = useRef(false);
  useLayoutEffect(() => {
    if (!openedRef.current) {
      // The page has just opened: where it stands is ScrollMemory's business.
      openedRef.current = true;
      return;
    }
    if (!onPhone()) return;
    restRef.current = 0;
    jumpTo(0);
  }, [idx, done]);

  // The phone's keyboard. While it is down, a touch or a focus notes where
  // the page stands; when it goes down again, the page returns there.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    let timer;
    const note = () => {
      if (!keyboardUpRef.current) restRef.current = window.scrollY;
    };
    const onResize = () => {
      const up = window.innerHeight - vv.height * vv.scale > 120;
      if (up === keyboardUpRef.current) return;
      keyboardUpRef.current = up;
      clearTimeout(timer);
      if (up) return;
      timer = setTimeout(() => {
        if (!onPhone() || Math.abs(window.scrollY - restRef.current) < 2) return;
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: restRef.current, behavior: calm ? "instant" : "smooth" });
      }, 60);
    };
    window.addEventListener("touchstart", note, { passive: true });
    window.addEventListener("focusin", note);
    vv.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("touchstart", note);
      window.removeEventListener("focusin", note);
      vv.removeEventListener("resize", onResize);
      clearTimeout(timer);
    };
  }, []);

  // Auto-focus the input whenever we advance. On a phone the page has just
  // been placed for the question, and the focus must not move it.
  useEffect(() => {
    if (!step) return;
    const t = setTimeout(() => {
      const el = inputRef.current;
      if (!onPhone()) {
        el?.focus?.();
        return;
      }
      el?.focus?.({ preventScroll: true });
      // Enter on the name goes straight to the email with the keyboard
      // still up. On a small phone the field would then sit behind it:
      // move the page just enough to keep the field in sight.
      const vv = window.visualViewport;
      if (!el || !vv || !keyboardUpRef.current) return;
      const over = el.getBoundingClientRect().bottom + 16 - (vv.pageTop - window.scrollY + vv.height);
      if (over > 0) window.scrollBy({ top: over, behavior: "instant" });
    }, 120);
    return () => clearTimeout(t);
  }, [idx, step]);

  const setValue = (v) => {
    setAnswers((a) => ({ ...a, [step.key]: v }));
    setError("");
  };

  const advance = () => {
    const v = answers[step.key];
    if (step.required && (!v || !String(v).trim())) {
      setError(step.requiredMessage || DEFAULT_REQUIRED_MESSAGE);
      return;
    }
    // 2026-11-02: the same rule as every other request form (lib/requiredContact).
    if (step.key === "name" && !isValidName(v)) {
      setError(REQUIRED_MESSAGES.name);
      return;
    }
    if (step.type === "email" && !isValidEmail(v)) {
      setError(REQUIRED_MESSAGES.email);
      return;
    }
    if (step.type === "tel" && !isValidPhone(v)) {
      setError(REQUIRED_MESSAGES.phone);
      return;
    }
    if (idx < TOTAL - 1) {
      setIdx(idx + 1);
    } else {
      submit();
    }
  };

  const back = () => {
    if (idx > 0) setIdx(idx - 1);
  };

  const submit = async () => {
    setSubmitting(true);
    setError("");
    attemptsRef.current += 1;
    sendErrorRef.current = "in_flight";
    try {
      const res = await fetch("/api/lead-gate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "inquiry",
          // 2026-11-30: where the visitor came from (ChatGPT, Google),
          // what they looked at, how long: same as the contact form.
          visitor_context: collectVisitorContext(),
          name: (answers.name || "").trim(),
          email: (answers.email || "").trim(),
          phone: (answers.phone || "").trim(),
          meta: {
            fleet: answers.fleet || null,
            // Roberto 2026-05-02 — UX Batch 5
            yacht_of_interest: answers.yacht_of_interest || null,
            region: answers.region || null,
            guests: answers.guests || null,
            when: answers.when || null,
            duration: answers.duration || null,
            budget: budgetRange(answers.budget) ? `${budgetRange(answers.budget)} a week, all in` : null,
            style: answers.style || null,
            // 2026-11-05 (form sweep): Q6 was asked and never sent.
            occasion: answers.occasion || null,
            found: answers.found || null,
            charter_history: CHARTER_HISTORY[answers.charter_history] || null,
            yacht_in_mind: cleanYachtInMind(answers.yacht_in_mind) || null,
            notes: answers.notes || null,
          },
        }),
      });
      // 2026-11-05 (form sweep): the thank-you page used to show whatever
      // the server answered, so a brief that reached no one was thanked.
      // Now a failed send keeps the visitor on the last step, answers
      // intact, with George's WhatsApp and email.
      if (!res.ok) {
        sendErrorRef.current = `http_${res.status}`;
        setError(SEND_FAILED_MESSAGE);
        return;
      }
      sendErrorRef.current = "";
      setDone(true);
      // GA4 conversion event — primary funnel completion. Tracks
      // region, fleet tier, party size, budget band so we can analyze
      // conversion rate by traffic segment.
      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        try {
          window.gtag("event", "inquiry_submit", {
            charter_region: answers.region || null,
            fleet_tier: answers.fleet || null,
            party_size: answers.guests || null,
            budget_band: answers.budget || null,
            charter_when: answers.when || null,
            duration: answers.duration || null,
          });
        } catch {}
      }
    } catch {
      sendErrorRef.current = "network_error";
      setError(SEND_FAILED_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && (step.type === "text" || step.type === "email" || step.type === "tel" || step.type === "number")) {
      e.preventDefault();
      advance();
    }
  };

  /* ─── Render ───────────────────────────────────────────────── */
  if (done) {
    // Phase 6 / H3 (luxury rebuild) — generative editorial cover with
    // the visitor's name + chosen region. Server-rendered via /api/cover
    // (Next.js ImageResponse) so it costs nothing per visit and gets
    // cached at the edge for 24h.
    const regionMap = {
      cyclades: "Cyclades",
      ionian: "Ionian",
      saronic: "Saronic",
      mix: "Greek Waters",
    };
    const friendlyRegion = regionMap[answers.region] || "Greek Waters";
    const coverParams = new URLSearchParams({
      name: answers.name || "",
      destination: friendlyRegion,
      ...(answers.yacht_of_interest && answers.yacht_of_interest !== "flexible"
        ? { yacht: answers.yacht_of_interest }
        : {}),
    }).toString();
    const coverUrl = `/api/cover?${coverParams}`;

    return (
      <div style={wrap} className="gy-brief-wrap">
        <div style={{ ...card, textAlign: "center" }}>
          <p style={eyebrow}>Inquiry received</p>
          <h1 style={{ ...question, marginBottom: 18 }}>Thank you.</h1>
          <p style={subtext}>
            George reads every brief personally. You'll hear back within 24 hours - usually much sooner.
          </p>

          {/* Generative editorial cover */}
          <figure
            style={{
              margin: "40px auto 0",
              maxWidth: 720,
              border: "1px solid rgba(218, 161, 16,0.32)",
              boxShadow: "0 24px 56px rgba(13, 27, 42,0.45)",
              background: "#0D1B2A",
              animation: "gy-cover-reveal 0.9s cubic-bezier(0.2, 0.8, 0.2, 1)",
            }}
          >
            {/* Using a plain <img> so the response loads instantly without
                Next/Image's loader pipeline, this is a one-shot render. */}
            <img
              src={coverUrl}
              alt={`Editorial cover for ${answers.name || "your"} ${friendlyRegion} brief`}
              style={{ display: "block", width: "100%", height: "auto" }}
              width={1200}
              height={630}
            />
            <figcaption
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 11,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: "#DAA110",
                fontWeight: 600,
                padding: "14px 0",
              }}
            >
              Drafted just now · save it, share it, or wait for George
            </figcaption>
          </figure>

          <div style={{ marginTop: 36, display: "flex", justifyContent: "center", gap: 18, flexWrap: "wrap" }}>
            <a href={coverUrl} download="george-yachts-cover.png" style={ctaPrimary}>
              Save the cover
            </a>
            <a
              href="https://api.whatsapp.com/send/?phone=17867988798&text=Hi%20George%2C%20I%20just%20submitted%20an%20inquiry%20on%20the%20site."
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...ctaPrimary, background: "transparent", border: "1px solid rgba(218, 161, 16,0.55)", color: "#DAA110" }}
            >
              Message on WhatsApp now
            </a>
          </div>

          <style jsx global>{`
            @keyframes gy-cover-reveal {
              0%   { opacity: 0; transform: translateY(16px) scale(0.97); }
              100% { opacity: 1; transform: translateY(0)    scale(1);    }
            }

            /* 2026-12-25: a phone held sideways. The screen is short and the Home
               pill sits bottom left, over the first letters of the question. The
               card keeps clear of it, and of the round buttons on the right. */
            @media (min-width: 601px) and (max-height: 480px) {
              .gy-brief-wrap { padding-left: 132px !important; padding-right: 132px !important; }
            }
          `}</style>
        </div>
      </div>
    );
  }

  return (
    <div style={wrap} className="gy-brief-wrap">
      {/* Progress */}
      <div style={progressTrack}>
        <div style={{ ...progressFill, width: `${progress}%` }} />
      </div>

      <div style={card}>
        <p style={eyebrow}>
          Question {idx + 1} / {TOTAL}
        </p>
        <h1 style={question}>{step.label}</h1>
        {Array.isArray(step.note) ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 10, margin: "0 0 18px", maxWidth: 560 }}>
            {step.note.map((line, i) => (
              <p
                key={i}
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 13,
                  lineHeight: 1.6,
                  margin: 0,
                  color: i === step.note.length - 1 ? GOLD : "rgba(248,245,240,0.72)",
                }}
              >
                {line}
              </p>
            ))}
          </div>
        ) : (step.note || step.required) && (
          <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 12, color: "rgba(248,245,240,0.6)", margin: "0 0 18px", lineHeight: 1.5 }}>
            {step.note || REQUIRED_NOTE}
          </p>
        )}

        {/* Input per type */}
        <div style={{ marginTop: 28 }}>
          {step.type === "choice" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {step.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setValue(opt.value);
                    // Small pause to show the selection, then advance
                    setTimeout(() => {
                      if (idx < TOTAL - 1) setIdx(idx + 1);
                      else submit();
                    }, 180);
                  }}
                  style={{
                    ...choiceBtn,
                    borderColor:
                      answers[step.key] === opt.value
                        ? GOLD
                        : "rgba(218, 161, 16,0.22)",
                    color:
                      answers[step.key] === opt.value ? GOLD : "#F8F5F0",
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {step.type === "multi" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10 }}>
                {step.options.map((opt) => {
                  const picked = Array.isArray(answers[step.key]) && answers[step.key].includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={picked}
                      onClick={() => {
                        const cur = Array.isArray(answers[step.key]) ? answers[step.key] : [];
                        const next = picked ? cur.filter((x) => x !== opt.value) : [...cur, opt.value];
                        setValue(next.length ? next : "");
                      }}
                      style={{
                        ...choiceBtn,
                        textAlign: "center",
                        borderColor: picked ? GOLD : "rgba(218, 161, 16,0.22)",
                        color: picked ? GOLD : "#F8F5F0",
                        background: picked ? "rgba(218, 161, 16,0.08)" : choiceBtn.background,
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              <p aria-live="polite" style={{ fontFamily: "var(--gy-font-ui)", fontSize: 13, color: GOLD, margin: "16px 0 0", minHeight: 20 }}>
                {budgetRange(answers[step.key]) ? `Your range: ${budgetRange(answers[step.key])} a week, all in` : ""}
              </p>
            </div>
          )}

          {step.type === "yacht-choice" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {/* Native select, single tap on mobile, opens system
                  picker. We append a "flexible" sentinel so the step
                  never feels like a hard gate.
                  2026-05-12, aria-label added so screen readers
                  announce the question for each field; without it the
                  unlabeled <select> reads as just 'combo box'. */}
              <select
                aria-label={step.label}
                value={answers[step.key] || ""}
                onChange={(e) => setValue(e.target.value)}
                style={{
                  ...textInput,
                  appearance: "none",
                  WebkitAppearance: "none",
                  background:
                    "linear-gradient(135deg, rgba(248, 245, 240,0.04), rgba(248, 245, 240,0.02))",
                  paddingRight: 36,
                  cursor: "pointer",
                }}
              >
                <option value="" disabled>
                  Pick one or "I'm flexible" below
                </option>
                <option value="flexible">
                  I'm flexible - show me what fits
                </option>
                {yachtOptions.length === 0 ? (
                  <option value="" disabled>
                    Loading the fleet…
                  </option>
                ) : (
                  yachtOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))
                )}
              </select>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 11,
                  letterSpacing: "0.05em",
                  color: "rgba(248, 245, 240,0.45)",
                  margin: "4px 2px 0",
                }}
              >
                {yachtOptions.length > 0
                  ? `${yachtOptions.length} yachts in our 2026 fleet - pick the one you've been thinking about, or stay flexible.`
                  : "Loading the fleet…"}
              </p>
            </div>
          )}

          {/* 2026-12-25 (George): the phone has a country picker beside it.
              answers.phone still holds one line, "+1 212 555 0142". */}
          {step.type === "tel" && (
            <PhoneField
              inputRef={inputRef}
              variant="dark"
              ariaLabel={step.label}
              placeholder={step.placeholder}
              value={answers[step.key] || ""}
              onChange={setValue}
              country={phoneCountry}
              onCountryChange={setPhoneCountry}
              onKeyDown={onKeyDown}
            />
          )}

          {(step.type === "text" || step.type === "email") && (
            <input
              ref={inputRef}
              type={step.type}
              maxLength={step.maxLength}
              aria-label={step.label}
              value={answers[step.key] || ""}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder={step.placeholder}
              style={step.maxLength ? { ...textInput, textOverflow: "ellipsis" } : textInput}
            />
          )}

          {step.type === "number" && (
            <input
              ref={inputRef}
              type="number"
              aria-label={step.label}
              min={step.min}
              max={step.max}
              value={answers[step.key] || ""}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder={step.placeholder}
              style={textInput}
            />
          )}

          {step.type === "textarea" && (
            <textarea
              ref={inputRef}
              aria-label={step.label}
              value={answers[step.key] || ""}
              onChange={(e) => setValue(e.target.value)}
              placeholder={step.placeholder}
              rows={4}
              style={{ ...textInput, resize: "vertical", minHeight: 120 }}
            />
          )}
        </div>

        {error && (
          <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 11, color: "#ff9b9b", marginTop: 14 }}>
            {error}
          </p>
        )}

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 34, alignItems: "center" }}>
          <button
            onClick={back}
            disabled={idx === 0}
            style={{ ...navBtn, opacity: idx === 0 ? 0.25 : 1, cursor: idx === 0 ? "default" : "pointer" }}
          >
            ← Back
          </button>

          {/* 2026-12-01: an optional choice question can be passed by. */}
          {step.type === "choice" && step.skippable && (
            <button
              onClick={() => {
                setAnswers((a) => ({ ...a, [step.key]: "" }));
                advance();
              }}
              disabled={submitting}
              style={navBtn}
            >
              Skip →
            </button>
          )}

          {step.type !== "choice" && (
            <button onClick={advance} disabled={submitting} style={ctaPrimary}>
              {idx === TOTAL - 1 ? (submitting ? "Sending…" : "Send inquiry") : "Continue →"}
            </button>
          )}
        </div>
        {idx === TOTAL - 1 && <FormVisitNote style={{ marginTop: 14 }} />}
      </div>

      <style jsx global>{`
        input[type="number"]::-webkit-outer-spin-button,
        input[type="number"]::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type="number"] { -moz-appearance: textfield; }

        /* 2026-12-25: a phone held sideways. The screen is short and the Home
           pill sits bottom left, over the first letters of the question. The
           card keeps clear of it, and of the round buttons on the right. */
        @media (min-width: 601px) and (max-height: 480px) {
          .gy-brief-wrap { padding-left: 132px !important; padding-right: 132px !important; }
        }
      `}</style>
    </div>
  );
}

/* ─── Inline styles — avoids a fight with global Tailwind ─────── */
// Phase 27 (Forbes-launch eve, 2026-05-05) — 140px top padding wasted
// the entire above-the-fold on iPhone SE (375×667) — visitor saw ONLY
// black before the form even started. Use clamp so desktop keeps its
// breathing room while mobile lands the question card immediately.
const wrap = {
  minHeight: "100vh",
  background: "#0D1B2A",
  padding: "clamp(80px, 12vw, 140px) 24px 80px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};
const progressTrack = {
  position: "fixed",
  top: "72px",
  left: 0,
  right: 0,
  height: 2,
  background: "rgba(218, 161, 16,0.08)",
  zIndex: 39,
};
const progressFill = {
  height: "100%",
  background: `linear-gradient(90deg, ${GOLD}, #DAA110)`,
  transition: "width 0.35s cubic-bezier(0.2,0.8,0.2,1)",
};
const card = {
  width: "100%",
  maxWidth: 640,
  padding: "36px 28px 30px",
  background: "#0D1B2A",
  border: "1px solid rgba(218, 161, 16,0.16)",
  animation: "fade-in 0.25s ease both",
};
const eyebrow = {
  fontFamily: "var(--gy-font-ui)",
  fontSize: 9,
  letterSpacing: "0.4em",
  textTransform: "uppercase",
  color: `${GOLD}cc`,
  marginBottom: 16,
  fontWeight: 600,
};
const question = {
  fontFamily: "var(--gy-font-editorial)",
  fontSize: "clamp(24px, 3.4vw, 36px)",
  fontWeight: 300,
  color: "#F8F5F0",
  lineHeight: 1.2,
  margin: 0,
  letterSpacing: "0.005em",
};
const subtext = {
  fontFamily: "var(--gy-font-editorial)",
  fontSize: 17,
  lineHeight: 1.6,
  color: "rgba(248,245,240,0.72)",
  fontWeight: 300,
  margin: 0,
};
// Phase 27 — fontSize MUST be ≥16px on inputs to prevent iOS Safari
// from auto-zooming when the field is focused. The previous Cormorant
// 18px worked numerically but Cormorant's x-height is small enough
// that iOS sometimes mis-measured and zoomed anyway. Switched to
// Montserrat 16px which is iOS-safe AND keeps the input legible
// without the keyboard pushing the form off-screen.
const textInput = {
  width: "100%",
  padding: "14px 16px",
  background: "#0D1B2A",
  border: "1px solid rgba(218, 161, 16,0.25)",
  color: "#F8F5F0",
  fontFamily: "var(--gy-font-ui)",
  fontSize: 16,
  fontWeight: 400,
  outline: "none",
  letterSpacing: "0.01em",
};
const choiceBtn = {
  padding: "14px 18px",
  background: "rgba(13, 27, 42, 0.5)",
  border: "1px solid rgba(218, 161, 16,0.22)",
  color: "#F8F5F0",
  fontFamily: "var(--gy-font-ui)",
  fontSize: 13,
  letterSpacing: "0.03em",
  textAlign: "left",
  cursor: "pointer",
  transition: "all 0.25s ease",
};
const navBtn = {
  background: "none",
  border: "none",
  color: "rgba(248, 245, 240,0.5)",
  fontFamily: "var(--gy-font-ui)",
  fontSize: 11,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  cursor: "pointer",
};
const ctaPrimary = {
  display: "inline-block",
  padding: "14px 34px",
  background: `linear-gradient(90deg, #B58A0A 0%, #F0C756 38%, #DAA110 62%, #B58A0A 100%)`,
  color: "#0D1B2A",
  fontFamily: "var(--gy-font-ui)",
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  border: "none",
  cursor: "pointer",
  textDecoration: "none",
};
