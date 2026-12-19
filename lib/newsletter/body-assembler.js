// Body assembler — Brief §8 templates per content type.
//
// Deterministic, template-driven. NO LLM call at runtime. Reasons:
//   1. Free-tier — no AI bill.
//   2. Zero hallucination — outputs are reproducible and reviewable.
//   3. Always passes §13 validator + Update 2 §5.1 hard rules
//      because we never type those tokens into a slot.
//   4. George approves on Telegram before send anyway, so the value
//      of "creative variation" is near zero.
//
// Update 2 §3 voice rules — encoded here as templates, not as
// runtime LLM nudges:
//   • Lead with what you know, not what's claimed
//   • One specific over three generic
//   • Working broker tone (no marketing energy, no second-person sales)
//   • Sign-off "- George" (short hyphen, no period; the em dash was
//     removed 2026-08-07, it reads as machine-written)
//   • Stripped Sanity inputs: subtitle ALL CAPS marketing fragments
//     are filtered, georgeInsiderTip is validated before inclusion
//   • If a field's content is empty or fails the voice gate, the
//     line is OMITTED — never replaced with a generic superlative
//
// Each builder returns:
//   { subject, preheader, body_text, content_type, hero_image_url, audience_suggested }

import { truncateAtSentence } from "./sanity-yachts";
import { routeAudience } from "./router";
import { FORBIDDEN_COMPETITOR_NAMES } from "./validator";
import { awardsFor } from "@/lib/yachtAwards";
import { blogSeoTitle } from "@/lib/blogSeoTitles";

// ─── Sign-offs (mirrors validator.SIGN_OFFS) ───────────────────────
// 2026-09-03 — the leading ", George" was the ghost of an em dash
// removed on 7/8 (", George" is what "— George" became). Dash-free
// sign-offs that read as a letter, title per the house rule
// (Founder and Managing Broker, never owner).
// 2026-09-29: George saw "George" and then "George P. Biniaris" under the
// same letter. One signature, the formal one. The site address is in the
// footer already.
const SIGNOFFS = {
  bridge: "Warm regards from Athens,\n\nGeorge P. Biniaris\nFounder and Managing Broker, George Yachts",
  wake: "George P. Biniaris\nFounder and Managing Broker, George Yachts",
  compass: "George P. Biniaris\nGeorge Yachts, Greek waters",
  greece: "Γιώργος\n\nΓιώργος Π. Μπινιάρης\nGeorge Yachts",
};

// ─── Stream-tone openers ───────────────────────────────────────────
// Update 2 §3.4 specifies per-flow per-stream openers. Defaults
// listed here are the /announce defaults; per-flow overrides below.
// No trailing dashes: the house bans long dashes and the validator
// counted the old opener's "-" as one, blocking the issue.
const OPENERS = {
  bridge: "From Athens.",
  wake: "For your Greek-waters file.",
  compass: "Athens, brief note.",
  greece: "Καλημέρα από Αθήνα.",
};

// House rule, enforced at the final assembly step: no em or en dashes
// anywhere in a newsletter body. Sanity descriptions, blog excerpts
// and George's free text all arrive with them; between words they
// become a comma pause, between digits a plain hyphen.
function scrubDashes(text) {
  return String(text ?? "")
    .replace(/(\d)\s*[—–]\s*(?=\d)/g, "$1-")
    .replace(/[ \t]*[—–]+[ \t]*/g, ", ")
    .replace(/,\s*,/g, ",")
    .replace(/\n,\s*/g, "\n")
    .replace(/,\s*\n/g, "\n")
    .replace(/[ \t]+([,.!?])/g, "$1");
}

// ─── Voice gate (mirror of validator.js banned phrases) ────────────
// Used INSIDE the assembler to drop Sanity-sourced strings before
// they ever make it into the body. The validator is the last line of
// defense; this is the first. Same word list — keep them in sync.
const VOICE_BANNED = [
  "5-star", "5 stars", "five-star", "five stars",
  "★★★", "⭐⭐⭐", "top-rated", "top rated", "award-winning", "award winning",
  "family favourite", "family favorite", "best in class", "best-in-class",
  "limited time", "limited-time", "exclusive offer", "act now", "book now",
  "extraordinary", "world-class", "world class", "unparalleled",
  "state of the art", "state-of-the-art", "truly unique",
  "one of a kind", "one-of-a-kind", "the best week of",
  "year after year", "hard to quantify", "something special",
  "guests rave", "rave reviews", "a truly memorable", "memorable journey",
];

const ALL_CAPS_RUN_RE = /\b([A-Z][A-Z0-9&'-]{1,}\s+){2,}[A-Z][A-Z0-9&'-]{1,}\b/g;

/**
 * True if a Sanity-sourced string contains any banned-phrase pattern
 * or 3+ consecutive ALL CAPS words. We use this to gate inclusion
 * of free-text fields like georgeInsiderTip.
 */
function failsVoiceGate(text) {
  if (!text || typeof text !== "string") return true; // empty = drop
  const t = text.toLowerCase();
  for (const p of VOICE_BANNED) {
    if (t.includes(p)) return true;
  }
  if (ALL_CAPS_RUN_RE.test(text)) return true;
  // Update 2 §3.1.4: drop the insider/free-text source if any line
  // has more than 1 em-dash. Keeps the validator from blocking a
  // structurally valid /announce just because Sanity content has
  // parenthetical em-dashes ("Captain Zacharias — Yachtmaster — has
  // been on board since 2019.")
  for (const line of text.split("\n")) {
    if ((line.match(/-/g) ?? []).length > 1) return true;
  }
  return false;
}

/**
 * Take a yacht's `subtitle` field (which often contains marketing
 * fluff like "LAGOON 52 | 5-STAR REVIEWS, FAMILY FAVOURITE") and
 * extract just the boat-class fragment ("Lagoon 52"). Strategy:
 *   1. Split on common separators: |, ·, —, ,, /
 *   2. Drop fragments that are pure ALL CAPS or contain banned phrases
 *   3. Title-case the survivor (e.g. "LAGOON 52" → "Lagoon 52")
 *   4. If nothing survives, return null (caller skips the line)
 */
function cleanClassFragment(subtitle) {
  if (!subtitle || typeof subtitle !== "string") return null;
  // Split on common separators but NOT on `/` — that would
  // destroy marine acronyms (M/Y, S/Y, S/CAT, M/V).
  const segments = subtitle
    .split(/[|·—,]/)
    .map((s) => s.trim())
    .filter(Boolean);
  for (const seg of segments) {
    if (failsVoiceGate(seg)) continue;
    // A shipyard whose name is also a brokerage (Camper & Nicholsons)
    // would trip the validator's §13.2 competitor rule and block the
    // whole letter. The hull keeps her page; the class line skips it.
    const low = seg.toLowerCase();
    if (FORBIDDEN_COMPETITOR_NAMES.some((n) => low.includes(n))) continue;
    // Title-case ALL CAPS segments. Leave mixed case alone.
    if (seg === seg.toUpperCase()) {
      return seg
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase())
        // Preserve common marine acronyms
        .replace(/\bMy\b/, "M/Y")
        .replace(/\bSy\b/, "S/Y")
        .replace(/\bScat\b/i, "S/CAT");
    }
    return seg;
  }
  return null;
}

// ─── Helpers ────────────────────────────────────────────────────────

function withSignoff(stream, body) {
  const sig = SIGNOFFS[stream] ?? SIGNOFFS.bridge;
  return `${scrubDashes(body).trim()}\n\n${sig}`;
}

function ensureGreekContext(body) {
  if (/greek|greece|aegean|ionian|cyclades|saronic|sporades|filotimo/i.test(body)) {
    return body;
  }
  return `${body}\n\n(Context: Greek waters, where George Yachts works exclusively.)`;
}

function preheaderFrom(body, fallback) {
  const first = String(body).split(/\n+/).map((s) => s.trim()).find(Boolean) ?? "";
  if (first.length > 20 && first.length < 130) return first;
  return fallback;
}

// Ordinal helper for "she's in her 6th season" lines.
function ordinal(n) {
  const num = Number(n);
  if (!Number.isFinite(num) || num < 1) return null;
  const mod10 = num % 10;
  const mod100 = num % 100;
  if (mod10 === 1 && mod100 !== 11) return `${num}st`;
  if (mod10 === 2 && mod100 !== 12) return `${num}nd`;
  if (mod10 === 3 && mod100 !== 13) return `${num}rd`;
  return `${num}th`;
}

/**
 * Update 2 §5.3 amendment (2026-04-29) — STABLE-INFO-ONLY insider
 * block. Crew identities (captain/chef names + credentials) are
 * volatile across bookings; emitting them in a sent newsletter
 * creates a credibility liability when George later talks to a
 * client and the crew has changed. Body now sources only fields
 * that are properties of the BOAT, not of its current personnel:
 *
 *   1. First 1-2 sentences of the Sanity `description` (Portable
 *      Text → plain via pt::text()), voice-gated. This is George's
 *      curated boat-level prose — long-lived.
 *   2. `idealFor` if set — "Built for {idealFor}." Boat-level.
 *   3. `seasons_active_count` if ≥2 — "She's in her Nth season with
 *      us." Boat-level (number of seasons under our brokerage).
 *
 * Each line voice-gated; failed inputs silently dropped. Returns
 * empty string if nothing populated → caller falls back to
 * `georgeInsiderTip` (also voice-gated) → omission per §3.2.1.
 *
 * NOTE: captain_name, captain_on_board_since, captain_credentials_short,
 *       chef_name, chef_specialty_one_line are intentionally NOT
 *       read here. They remain in the schema as record-of-truth
 *       for admin contexts (e.g. /intel safety briefings) but
 *       never appear in /announce.
 */
function buildInsiderBlockFromStable(y) {
  const lines = [];

  // 1. Description excerpt — first 1-2 sentences, ~50 words.
  if (y.description_text && !failsVoiceGate(y.description_text)) {
    const trimmed = truncateAtSentence(y.description_text, 50);
    if (trimmed && trimmed.length >= 30) lines.push(trimmed);
  }

  // 2. idealFor → positioning of who-she-fits in one breath.
  // Voice-gated and trailing-punctuation-cleaned to avoid double dots.
  const ideal = y.idealFor?.trim().replace(/[.!?,;:]+$/, "");
  if (ideal && !failsVoiceGate(ideal)) {
    lines.push(`Built for ${ideal}.`);
  }

  // 3. Seasons-active line — only when meaningful (≥2 seasons).
  // This is a property of the BOAT under our brokerage, not of any
  // specific captain.
  const seasonOrd = ordinal(y.seasons_active_count);
  if (seasonOrd && Number(y.seasons_active_count) >= 2) {
    lines.push(`She's in her ${seasonOrd} season with us.`);
  }

  return lines.join(" ");
}

/**
 * Extract just the numeric crew count from the Sanity `crew` field,
 * which George's records sometimes contain a full crew bio:
 *   "2-3 — Captain Zacharias (Yachtmaster Offshore), Cook/Hostess Elena…"
 * We want only "2-3" for the spec line. Anything past the first
 * non-digit/hyphen character is dropped; the bio info belongs in
 * the "What I know about her:" block, not the spec line.
 */
function sanitizeCrewCount(crewRaw) {
  if (crewRaw == null) return null;
  const s = String(crewRaw).trim();
  const m = s.match(/^(\d+(?:\s*[-–]\s*\d+)?)/);
  if (!m) return null;
  return m[1].replace(/\s+/g, "");
}

/**
 * Strip imperial conversion from length so we get "15.84m" instead of
 * "15.84 m / 52 ft". Update 2 §4 "After" target uses metric only —
 * the audience is European and the imperial parenthetical is clutter.
 */
function sanitizeLength(lengthRaw) {
  if (lengthRaw == null) return null;
  const s = String(lengthRaw).trim();
  // "15.84 m / 52 ft" → "15.84 m" → "15.84m"
  const m = s.match(/^(\d+(?:[.,]\d+)?\s*m\b)/i);
  if (m) return m[1].replace(/\s+/g, "");
  // Fallback: return as-is, just collapsed whitespace
  return s.replace(/\s+/g, " ");
}

// Build the spec line: "[length] · [N] guests · [N] cabins · crew of [N]"
// Update 2 §4 "After" example. Sanitize each field so stuffed-in
// Sanity values don't leak through ("crew of 2-3 — Captain Zacharias…").
function buildSpecLine(yacht) {
  const parts = [];
  const len = sanitizeLength(yacht.length);
  if (len) parts.push(len);
  if (yacht.sleeps) parts.push(`${yacht.sleeps} guests`);
  if (yacht.cabins) parts.push(`${yacht.cabins} cabins`);
  const crewCount = sanitizeCrewCount(yacht.crew);
  if (crewCount) parts.push(`crew of ${crewCount}`);
  return parts.join(" · ");
}

// ─── §8.1 — Announcement (new yacht in fleet) ──────────────────────
//
// Rewritten per Update 2 §3.3 + §4 "After" spec. Strict skeleton,
// breathing whitespace, no header clutter, voice-gated insider note.

export function buildAnnouncement({
  stream,
  yacht,            // from getYachtForNewsletter
  george_angle,     // 1-3 sentences from George — used as the
                    // positioning line per §3.3 ("This is a family boat.")
  link_label = "See her on the site",
  include_captain_credentials = false,  // Composer UI checkbox
                                        // per Update 2 caveat #1
}) {
  if (!yacht) throw new Error("yacht required for announcement");

  // Per-stream opener (§3.4)
  const opener = OPENERS[stream] ?? OPENERS.bridge;

  // Subject lines tuned per stream voice — no badges, no clutter.
  const subject =
    stream === "bridge"
      ? `New in our Greek fleet: ${yacht.name}`
      : stream === "wake"
        ? `For your file: ${yacht.name} (Greek waters)`
        : stream === "compass"
          ? `Fleet add, ${yacht.name}`
          : `Νέο σκάφος στον στόλο: ${yacht.name}`;

  // Class line. Prefer cleaned subtitle, fall back to builder, fall
  // back to nothing. NEVER emit "5-STAR REVIEWS" etc.
  const cleanedClass = cleanClassFragment(yacht.subtitle);
  const classLine = cleanedClass
    ? `${yacht.name}, ${cleanedClass}`
    : yacht.builder
      ? `${yacht.name}, ${yacht.builder}`
      : yacht.name;

  // Spec line per §4 "After"
  const specs = buildSpecLine(yacht);

  // "What I know about her:" block. Update 2 §5.3 amendment priority:
  //   1. STABLE yacht-level info from Sanity (description excerpt,
  //      idealFor, seasons_active_count) — boat-level, not crew-level
  //   2. Fallback to legacy georgeInsiderTip if stable is empty AND
  //      the tip passes the voice gate
  //   3. Otherwise OMIT entirely (§3.2.1: never fabricate)
  //
  // Crew identities (captain_name, chef_name, captain_credentials_short)
  // are deliberately NOT used here — they're volatile across bookings.
  const stableInsider = buildInsiderBlockFromStable(yacht);
  let insiderBlock = "";
  if (stableInsider) {
    insiderBlock = `\n\nWhat I know about her:\n${stableInsider}`;
  } else if (yacht.georgeInsiderTip && !failsVoiceGate(yacht.georgeInsiderTip)) {
    insiderBlock = `\n\nWhat I know about her:\n${truncateAtSentence(yacht.georgeInsiderTip, 70)}`;
  }

  // Positioning sentence. Priority:
  //   1. George's per-issue angle (always wins — most contextual)
  //   2. yacht.positioning_one_liner from Sanity (default for the boat)
  //   3. Omit (§3.2.1: never fabricate)
  let positioningLine = "";
  const angleClean = george_angle?.trim();
  const posClean = yacht.positioning_one_liner?.trim();
  if (angleClean) {
    positioningLine = `\n\n${angleClean}`;
  } else if (posClean && !failsVoiceGate(posClean)) {
    positioningLine = `\n\n${posClean}`;
  }

  // CTA per §3.5. Wake gets a slightly more functional CTA than Bridge.
  const cta =
    stream === "wake"
      ? `\n\nIf she fits a brief you're working on, hit reply.`
      : stream === "compass"
        ? `\n\n${link_label}: ${yacht.page_url}`
        : `\n\nIf she sounds like the right fit for someone you know, hit reply.`;

  // Page link line. Wake gets it; Bridge gets it as the closing
  // breadcrumb after the CTA. Compass already has it inline above.
  const pageLink =
    stream === "compass"
      ? ""
      : yacht.page_url
        ? `\n\n${link_label}: ${yacht.page_url}`
        : "";

  // Assemble. Update 2 §4 "After" — opener on its own line, blank
  // line, then a single declarative sentence, then class + specs,
  // then insider, then positioning, then CTA, then link.
  const body = [
    opener,
    "",
    "A new boat just joined our Greek-waters fleet.",
    "",
    classLine,
    specs,
  ]
    .filter((line, i) => i < 6 || line) // keep first 6 even if blank
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    + insiderBlock
    + positioningLine
    + cta
    + pageLink;

  return {
    subject,
    preheader: preheaderFrom(body, `New in this house, ${yacht.name}.`),
    body_text: withSignoff(stream, body),
    content_type: "announcement",
    hero_image_url: yacht.hero_image_url ?? null,
    audience_suggested: routeAudience("announcement").suggested,
  };
}

// ─── §8.2 — Offer (special week / discount) ────────────────────────
// Brief §13.1 + §13.4 are EXTREMELY strict here:
//   - no specific bookable week
//   - no prices ever
//   - no calendar dates
// Update 2 §3.5: soft urgency, no marketing. Close with "Reply if any
// of your clients are still deciding on Greece this summer."

export function buildOffer({
  stream,
  yacht,            // optional — generic offer if absent
  george_angle,     // window + region or human framing (§3.5: "Window + region")
  // posture kept for back-compat but no longer auto-emitted in body
  posture: _posture,
}) {
  const opener = OPENERS[stream] ?? OPENERS.bridge;
  const subjectName = yacht?.name ? `: ${yacht.name}` : "";

  const subject =
    stream === "bridge"
      ? `A note on availability${subjectName}`
      : stream === "wake"
        ? `Greek-waters availability${subjectName}`
        : `Availability note${subjectName}`;

  // Yacht context — only when George picked a specific boat.
  // "Greece" alone reads thin in a sentence; widen to "Greek waters".
  let yachtLine = "";
  if (yacht) {
    const cls = cleanClassFragment(yacht.subtitle);
    const rawRegion = yacht.cruisingRegion?.trim() || "";
    const region =
      !rawRegion || /^greece$/i.test(rawRegion) ? "Greek waters" : rawRegion;
    yachtLine = cls
      ? `On ${yacht.name}, a ${cls} cruising ${region}.`
      : `On ${yacht.name}, cruising ${region}.`;
  }

  // Lead — soft urgency, no marketing. George's angle (window + region
  // or framing) IS the lead. If absent, fallback is a posture sentence
  // that doesn't fabricate specifics.
  const lead = george_angle?.trim()
    ? george_angle.trim()
    : "A few of the right pieces are lining up this stretch.";

  // Per-stream close per §3.5. Bridge speaks directly to the client
  // (they ARE the someone); Wake speaks about THEIR clients.
  const close =
    stream === "wake"
      ? "Reply if any of your clients are still deciding on Greece this summer."
      : "If a Greek-waters week has been on your mind, hit reply. I'll pull what's actually open. No calendar, just a conversation.";

  const link = yacht?.page_url ? `\n\nMore on her: ${yacht.page_url}` : "";

  // Assemble with explicit blank lines between sections.
  const sections = [opener, lead];
  if (yachtLine) sections.push(yachtLine);
  sections.push(close);
  const body = sections.join("\n\n") + link;

  return {
    subject,
    preheader: preheaderFrom(body, "A note on availability."),
    body_text: withSignoff(stream, body),
    content_type: "offer",
    hero_image_url: yacht?.hero_image_url ?? null,
    audience_suggested: routeAudience("offer").suggested, // bridge + wake only
  };
}

// ─── §8.3 — Story / charter recap (George's free text) ─────────────
// Update 2 §3.5: personal + warm, lead with a specific moment, often
// no CTA. Story stands alone.

export function buildStory({
  stream,
  subject_line,
  body_text,        // George's whole story, hand-written
  hero_image_url = null,
}) {
  if (!body_text || body_text.trim().length < 40) {
    throw new Error("story body_text too short");
  }
  const subject =
    subject_line?.trim() ||
    (stream === "greece" ? "Από τη γέφυρα" : "From the bridge");

  // No template framing — George's voice carries. We don't even
  // prepend the opener for stories (§3.5: "personal, warm, lead with
  // a specific moment"). Whatever he wrote IS the body.
  const body = body_text.trim();

  return {
    subject,
    preheader: preheaderFrom(body, subject),
    body_text: withSignoff(stream, body),
    content_type: "story",
    hero_image_url,
    audience_suggested: routeAudience("story").suggested,
  };
}

// ─── §8.5 — Intel / market signal ──────────────────────────────────
// Update 2 §3.5: industry-peer tone, no fluff, lead with the signal,
// close with "Reply if you want the data behind this."

export function buildIntel({
  stream,
  headline,
  signal_text,      // George's intel — 80-200 words
  source_note = null,
}) {
  if (!signal_text || signal_text.trim().length < 40) {
    throw new Error("intel signal_text too short");
  }

  // Defensive: when George copies a signal from another doc, it often
  // ends with a trailing "Source: ..." attribution line. Strip it so
  // we don't double-emit when source_note is also provided.
  // If source_note is EMPTY but signal has a trailing Source: line,
  // promote the inline value into source_note so attribution isn't
  // lost. The separate field handles the parenthetical formatting.
  const inlineSourceMatch = String(signal_text).match(
    /\n+\s*Source\s*:\s*([^\n]+?)\s*$/i,
  );
  if (inlineSourceMatch) {
    signal_text = String(signal_text)
      .replace(/\n+\s*Source\s*:\s*[^\n]*$/i, "")
      .trim();
    if (!source_note || !String(source_note).trim()) {
      source_note = inlineSourceMatch[1].trim();
    }
  } else {
    signal_text = String(signal_text).trim();
  }

  // Compass: clipped peer memo. Wake: collegial advisor briefing.
  // Bridge: soft market context. Different opener per stream.
  const opener =
    stream === "compass"
      ? "Athens, brief note."
      : stream === "wake"
        ? "For your Greek-waters file."
        : "Quick read from Athens.";

  const subject =
    stream === "compass"
      ? headline?.trim() || "Greek-waters signal"
      : stream === "wake"
        ? `Greek-waters intel: ${headline?.trim() || "what we're seeing"}`
        : `What we're seeing in Greek waters`;

  const headlineLine = headline?.trim()
    ? `\n\n${headline.trim()}.`
    : "";

  const sourceLine = source_note?.trim()
    ? `\n\n(${source_note.trim()})`
    : "";

  const close = `\n\nReply if you want the data behind this.`;

  const body = `${opener}${headlineLine}\n\n${signal_text.trim()}${sourceLine}${close}`;
  const withCtx = ensureGreekContext(body);

  return {
    subject,
    preheader: preheaderFrom(withCtx, headline?.trim() || "Greek-waters signal"),
    body_text: withSignoff(stream, withCtx),
    content_type: "intel",
    hero_image_url: null,
    audience_suggested: routeAudience("intel").suggested,
  };
}

// ─── §8.4 — Blog recap ─────────────────────────────────────────────
// Update 2 §3.5: editorial framing, slightly distanced, link to read.
// No body filler.

export function buildBlogRecap({
  stream,
  post,             // from getPostForNewsletter
  george_angle,     // why this post matters NOW
}) {
  if (!post) throw new Error("post required for blog recap");
  const opener = OPENERS[stream] ?? OPENERS.bridge;

  // 2026-09-29: the subject is the short title the tab already carries,
  // not the 20-word editorial headline three times over (subject,
  // preview, body). The excerpt runs whole, the link is a link.
  const shortTitle = post.slug ? blogSeoTitle(post.slug, post.title) : post.title;
  const subject =
    stream === "bridge"
      ? `${shortTitle}`
      : `New on the site: ${shortTitle}`;

  const teaser = post.excerpt
    ? truncateAtSentence(post.excerpt, 110)
    : "I wrote something new on the site.";

  const angle = george_angle?.trim()
    ? `\n\n${george_angle.trim()}`
    : "";

  const body = `${opener}\n\n# ${post.title}\n\n${teaser}${angle}\n\n[Read the full piece](${post.page_url})`;

  return {
    subject,
    preheader: firstSentence(post.excerpt) || shortTitle,
    body_text: withSignoff(stream, body),
    content_type: "blog",
    hero_image_url: post.hero_image_url ?? null,
    audience_suggested: routeAudience("blog").suggested,
  };
}

// ─── §8.6 — Spotlight (existing yacht in rotation) ─────────────────
//
// Used by the full-auto rotation engine to re-present a yacht already
// in the fleet. Same voice/whitespace discipline as the announcement,
// but WITHOUT the "a new boat just joined" line (that would be a false
// claim for an existing boat) and WITHOUT availability/offer framing
// (which would over-index on selling vs. the research's 80/20 rule).
// Storytelling from real Sanity fields only — never fabricates.

export function buildSpotlight({
  stream,
  yacht,            // from getYachtForNewsletter
  george_angle,     // optional per-issue positioning override
  link_label = "See her on the site",
}) {
  if (!yacht) throw new Error("yacht required for spotlight");

  const opener = OPENERS[stream] ?? OPENERS.bridge;

  const subject =
    stream === "bridge"
      ? `From our Greek fleet: ${yacht.name}`
      : stream === "wake"
        ? `For your file: ${yacht.name} (Greek waters)`
        : stream === "compass"
          ? `Fleet note, ${yacht.name}`
          : `Από τον στόλο μας: ${yacht.name}`;

  const cleanedClass = cleanClassFragment(yacht.subtitle);
  const classLine = cleanedClass
    ? `${yacht.name}, ${cleanedClass}`
    : yacht.builder
      ? `${yacht.name}, ${yacht.builder}`
      : yacht.name;

  const specs = buildSpecLine(yacht);

  // Region line — widen bare "Greece" to "Greek waters" for prose.
  const rawRegion = yacht.cruisingRegion?.trim() || "";
  const region =
    !rawRegion || /^greece$/i.test(rawRegion) ? "Greek waters" : rawRegion;
  const cruiseLine = `\n\nShe cruises ${region}.`;

  // Stable, boat-level insider note (same source priority as announce).
  const stableInsider = buildInsiderBlockFromStable(yacht);
  let insiderBlock = "";
  if (stableInsider) {
    insiderBlock = `\n\nWhat I know about her:\n${stableInsider}`;
  } else if (yacht.georgeInsiderTip && !failsVoiceGate(yacht.georgeInsiderTip)) {
    insiderBlock = `\n\nWhat I know about her:\n${truncateAtSentence(yacht.georgeInsiderTip, 70)}`;
  }

  // Positioning: George's angle wins, else Sanity one-liner, else omit.
  let positioningLine = "";
  const angleClean = george_angle?.trim();
  const posClean = yacht.positioning_one_liner?.trim();
  if (angleClean) {
    positioningLine = `\n\n${angleClean}`;
  } else if (posClean && !failsVoiceGate(posClean)) {
    positioningLine = `\n\n${posClean}`;
  }

  const cta =
    stream === "wake"
      ? `\n\nIf she fits a brief you're working on, hit reply.`
      : stream === "compass"
        ? ""
        : `\n\nIf she's the right fit for someone you know, hit reply.`;

  const pageLink = yacht.page_url ? `\n\n${link_label}: ${yacht.page_url}` : "";

  const head = [opener, "", classLine, specs]
    .filter((line, i) => i < 4 || line)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const body =
    head + cruiseLine + insiderBlock + positioningLine + cta + pageLink;

  return {
    subject,
    preheader: preheaderFrom(body, `${yacht.name}, Greek waters.`),
    body_text: withSignoff(stream, body),
    content_type: "spotlight",
    hero_image_url: yacht.hero_image_url ?? null,
    audience_suggested: routeAudience("spotlight").suggested,
  };
}

// ─── The letter (2026-09-29) ────────────────────────────────────────
//
// George, 29/9: "the site is Forbes, the email is a notification". One
// letter from the desk instead of an article teaser: a note he approved
// for the issue, then the new hulls or one yacht with the rate her page
// publishes, then the article. Every line still comes from Sanity or
// from George; nothing is written by a model at send time.

function firstSentence(text) {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const m = clean.match(/^(.+?[.!?])(\s|$)/);
  const s = m ? m[1] : clean;
  return s.length <= 140 ? s : truncateAtSentence(s, 20);
}

// "SEABARIT LX" → "Seabarit LX", "MAJESTY OF GREECE" → "Majesty of Greece".
// The site sets names in capitals; a letter sets them as a name. It also
// keeps the validator's three-capitals rule out of the way.
function letterName(name) {
  const small = new Set(["of", "de", "la", "le", "the", "and", "del", "di"]);
  // Sanity names carry the type prefix ("S/CAT ALMA", "M/Y FREEDOM"); the
  // letter groups by type already and calls her by her name.
  return String(name ?? "")
    .trim()
    .replace(/^(?:m\/y|s\/y|m\/cat|s\/cat|p\/cat|my|sy|mcat|scat|pcat)\s+/i, "")
    .split(/\s+/)
    .map((w, i) => {
      if (/^[A-Z0-9]{1,2}$/.test(w) && i > 0) return w; // LX, II, U, D2
      if (/\d/.test(w)) return w.toUpperCase();
      const low = w.toLowerCase();
      if (i > 0 && small.has(low)) return low;
      return low.charAt(0).toUpperCase() + low.slice(1);
    })
    .join(" ");
}

function regionOf(y) {
  const raw = y?.cruisingRegion?.trim() || "";
  return !raw || /^greece$/i.test(raw) ? "Greek waters" : raw;
}

function letterYachtBlock(stream, y, isNew) {
  const name = letterName(y.name);
  const cls = cleanClassFragment(y.subtitle);
  const specs = buildSpecLine(y);
  const lines = [];
  lines.push(
    stream === "wake"
      ? `## ${isNew ? "New for your file" : "One for your file"}`
      : `## ${isNew ? "New in the fleet" : "One yacht this fortnight"}`,
  );
  lines.push(`# ${name}`);
  // Her name is the heading just above; the line under it starts with the class.
  const head = [cls ? `${cls}.` : null, specs ? `${specs}.` : null]
    .filter(Boolean)
    .join(" ");
  // Facts only: class, specs, a specific cruising ground when Sanity
  // names one, and who she is built for. The long description stays on
  // her page; pt::text() of it reads like a torn brochure in a letter.
  const region = regionOf(y);
  const facts = [head, region !== "Greek waters" ? `She cruises ${region}.` : null]
    .filter(Boolean)
    .join(" ");
  if (facts) lines.push(facts);
  const ideal = y.idealFor?.trim().replace(/[.!?,;:]+$/, "");
  if (ideal && !failsVoiceGate(ideal)) {
    lines.push(`Built for ${ideal.charAt(0).toLowerCase()}${ideal.slice(1)}.`);
  }
  if (y.rate_line) {
    lines.push(
      stream === "wake"
        ? `${y.rate_line.charAt(0).toUpperCase()}${y.rate_line.slice(1)} a week, one price per yacht, fully crewed, plus APA and VAT. Net rates and 2027 availability by reply.`
        : `${y.rate_line.charAt(0).toUpperCase()}${y.rate_line.slice(1)} a week, one price per yacht, fully crewed, plus APA and VAT.`,
    );
  } else {
    lines.push(stream === "wake" ? "Rates and 2027 availability by reply." : "Her weeks and rates by reply.");
  }
  if (y.page_url) lines.push(`[See her on the site](${y.page_url})`);
  return lines.join("\n\n");
}

function letterFleetBlock(stream, yachts) {
  const groups = new Map();
  for (const y of yachts) {
    const key = y.category ?? "motor-yachts";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(y);
  }
  const orderedKeys = [
    ...CATEGORY_ORDER.filter((k) => groups.has(k)),
    ...[...groups.keys()].filter((k) => !CATEGORY_ORDER.includes(k)),
  ];
  const counts = orderedKeys
    .map((k) => {
      const c = groups.get(k).length;
      const label = (CATEGORY_LABEL[k] ?? "yachts").toLowerCase();
      return `${c} ${c === 1 ? label.replace(/s$/, "") : label}`;
    })
    .join(", ");
  const n = yachts.length;
  const lead =
    stream === "wake"
      ? `${n} yachts joined the Greek-waters fleet for 2027: ${counts}. Every page is linked; rates and availability by reply.`
      : `The fleet has grown for 2027: ${counts}, each with her own page and photographs on the site. In the order I would show them to you.`;
  const sections = orderedKeys.map((k) => {
    const label = CATEGORY_LABEL[k] ?? "Yachts";
    const lines = groups.get(k).map((y) => {
      const name = letterName(y.name);
      const cls = cleanClassFragment(y.subtitle);
      const specs = buildSpecLine(y);
      const parts = [`${[name, cls].filter(Boolean).join(", ")}${specs ? `. ${specs}` : ""}.`];
      const ideal = y.idealFor?.trim().replace(/[.!?,;:]+$/, "");
      if (stream === "wake" && ideal && !failsVoiceGate(ideal)) {
        parts.push(`Suits ${ideal.charAt(0).toLowerCase()}${ideal.slice(1)}.`);
      }
      const awards = awardsFor(y.slug).slice(0, 1);
      for (const a of awards) {
        const who = a.kind === "crew" ? " (crew award)" : "";
        parts.push(`${a.organiser} ${a.year}: ${a.award}${who}.`);
      }
      if (y.page_url) parts.push(`[Her page](${y.page_url})`);
      return parts.join(" ");
    });
    return `## ${label}\n\n${lines.join("\n\n")}`;
  });
  const subject =
    stream === "wake"
      ? `For your file: ${n} new yachts in Greek waters for 2027`
      : `New for 2027: ${counts}`;
  return { text: `## New for 2027\n\n${lead}\n\n${sections.join("\n\n")}`, subject, counts, lead };
}

function letterArticleBlock(stream, post) {
  const shortTitle = post.slug ? blogSeoTitle(post.slug, post.title) : post.title;
  const teaser = post.excerpt ? truncateAtSentence(post.excerpt, 90) : "";
  return {
    text: [
      stream === "wake" ? "## New on the site" : "## On the site",
      `# ${post.title}`,
      teaser,
      `[Read the full piece](${post.page_url})`,
    ]
      .filter(Boolean)
      .join("\n\n"),
    shortTitle,
  };
}

export function buildLetter({
  stream,
  yacht = null,        // from getYachtForLetter (single yacht, with rate_line)
  yachts = null,       // from getYachtsForFleetUpdate (3 or more new hulls)
  post = null,         // from getPostForNewsletter
  desk_note = null,    // George's approved note for this issue, plain text
  yacht_is_new = false,
}) {
  const hasFleet = Array.isArray(yachts) && yachts.length > 0;
  if (!hasFleet && !yacht && !post) throw new Error("letter needs a yacht or an article");

  const opener = OPENERS[stream] ?? OPENERS.bridge;
  const parts = [opener];
  const note = String(desk_note ?? "").trim();
  if (note) parts.push(note);

  let subject;
  let preheader = firstSentence(note);
  let hero = null;

  if (hasFleet) {
    const fleet = letterFleetBlock(stream, yachts);
    parts.push(fleet.text);
    subject = fleet.subject;
    if (!preheader) preheader = firstSentence(fleet.lead);
    hero = yachts[0]?.hero_image_url ?? null;
    // The fleet list is the letter. The article waits for the next one.
  } else {
    if (yacht) {
      parts.push(letterYachtBlock(stream, yacht, yacht_is_new));
      hero = yacht.hero_image_url ?? null;
    }
    let article = null;
    if (post) {
      article = letterArticleBlock(stream, post);
      parts.push(article.text);
      if (!hero) hero = post.hero_image_url ?? null;
    }
    const name = yacht ? letterName(yacht.name) : null;
    if (yacht && yacht_is_new) {
      subject = stream === "wake" ? `For your file: ${name}` : `New in the fleet: ${name}`;
    } else if (article) {
      subject = stream === "wake" ? `New on the site: ${article.shortTitle}` : article.shortTitle;
    } else {
      subject = stream === "wake" ? `For your file: ${name}` : `From the fleet: ${name}`;
    }
    if (!preheader) {
      const excerptLead = article ? firstSentence(post.excerpt) : "";
      preheader = yacht
        ? `${name}, ${buildSpecLine(yacht) || regionOf(yacht)}.`
        : excerptLead && excerptLead.length <= 140
          ? excerptLead
          : article.shortTitle;
    }
  }
  if (!preheader) preheader = subject;

  const cta =
    stream === "wake"
      ? hasFleet
        ? "If any of them fits a brief you are working on, reply with the dates and party size."
        : "If she fits a brief you are working on, reply with the dates and party size."
      : hasFleet
        ? "If one of them catches your eye for next summer, reply and I will tell you what her weeks look like."
        : yacht
          ? "If she is on your mind for next summer, reply and I will tell you what her weeks look like."
          : "If a Greek week is on your mind for next summer, reply and I will tell you what is open.";
  parts.push(cta);

  return {
    subject,
    preheader,
    body_text: withSignoff(stream, parts.join("\n\n")),
    content_type: "letter",
    hero_image_url: hero,
    audience_suggested: routeAudience("letter").suggested,
  };
}

// ─── Ask George, a new episode (19/12/2026) ────────────────────────
//
// George: "every full episode goes to our clients as a newsletter, saying
// we have a new one and here it is". One short letter, built only from the
// episode's own entry in lib/askGeorgeEpisodes.js: the title on the card,
// the promise, the questions as they are asked in the film. No yacht, no
// price. The link opens the episode on our own site; the four platforms
// follow as plain links. George, 19/12/2026: "it is a podcast, not a
// vidcast", so the letter says podcast and listen, never film or watch.
const PODCAST_PLACES = {
  spotify: "https://open.spotify.com/show/69L98ZNmAGZ1dLoK5lpM07",
  apple: "https://podcasts.apple.com/us/podcast/ask-george/id6848794488",
  amazon: "https://music.amazon.com/podcasts/e54a5756-bcb4-4a7f-a88e-48b216bc2b2e",
};

export function buildPodcast({ stream, episode }) {
  if (!episode?.slug || !episode?.videoId || !episode?.cardTitle) {
    throw new Error("podcast letter needs a live episode");
  }
  const n = Number(episode.number) || null;
  const minutes = episode.durationSeconds ? Math.max(1, Math.round(episode.durationSeconds / 60)) : null;
  const page = `https://georgeyachts.com/blog/${episode.slug}`;
  const questions = (episode.questions ?? []).map(([, q]) => String(q).trim()).filter(Boolean);

  const intro =
    n === 1
      ? "The first episode of Ask George, our podcast, is out. In it I answer, in my own voice, the questions clients ask me before a crewed week in Greece."
      : "A new episode of Ask George, our podcast, is out. In it I answer, in my own voice, the questions clients ask me before a crewed week in Greece.";

  const parts = [OPENERS[stream] ?? OPENERS.bridge, intro];
  parts.push(n ? `## Ask George, episode ${n}` : "## Ask George");
  parts.push(`# ${episode.cardTitle}`);
  if (episode.promise) parts.push(String(episode.promise).trim());
  if (questions.length) {
    parts.push(minutes ? `In about ${minutes} minutes I answer:` : "In this episode I answer:");
    parts.push(questions.map((q) => `- ${q}`).join("\n"));
  }
  parts.push(`[Listen to the episode](${page})`);
  parts.push(
    `You can also find it on [Spotify](${PODCAST_PLACES.spotify}), [Apple Podcasts](${PODCAST_PLACES.apple}), [Amazon Music](${PODCAST_PLACES.amazon}) and [YouTube](https://www.youtube.com/watch?v=${episode.videoId}). The questions are read by an AI voice. Every answer is mine.`,
  );
  parts.push(
    stream === "wake"
      ? "If a client of yours asks something you would like me to answer in an episode, reply with the question."
      : "If you have a question of your own, reply to this letter. I may answer it in a coming episode.",
  );

  const subject = n ? `Ask George, episode ${n}: ${episode.cardTitle}` : `Ask George: ${episode.cardTitle}`;
  return {
    subject,
    preheader: String(episode.promise ?? "").trim() || subject,
    body_text: withSignoff(stream, parts.join("\n\n")),
    content_type: "podcast",
    hero_image_url: episode.poster ? `https://georgeyachts.com${episode.poster}` : null,
    audience_suggested: routeAudience("podcast").suggested,
  };
}

// ─── Dispatcher ─────────────────────────────────────────────────────

// ─── Fleet update (several new yachts in one letter) ───────────────
//
// 2026-09-03, George's call. The fleet grew by 23 hulls in three
// weeks and the one-yacht announcement at a monthly cadence would
// have taken two years to introduce them. One letter, grouped by
// type, one line of facts per yacht from Sanity, the documented
// awards from lib/yachtAwards.js where they exist, no prices.
//   bridge → story voice, wake → inventory voice.

const CATEGORY_LABEL = {
  "motor-yachts": "Motor yachts",
  "power-catamarans": "Power catamarans",
  "sailing-catamarans": "Sailing catamarans",
  "sailing-monohulls": "Sailing yachts",
};
const CATEGORY_ORDER = [
  "motor-yachts",
  "power-catamarans",
  "sailing-catamarans",
  "sailing-monohulls",
];

function fleetUpdateLine(y, stream) {
  const cls = cleanClassFragment(y.subtitle);
  const specs = buildSpecLine(y);
  const head = [y.name, cls].filter(Boolean).join(", ");
  const parts = [`${head}${specs ? `. ${specs}` : ""}.`];
  // Wake gets the "who she suits" beat too; bridge keeps it lighter.
  const ideal = y.idealFor?.trim().replace(/[.!?,;:]+$/, "");
  if (stream === "wake" && ideal && !failsVoiceGate(ideal)) {
    parts.push(`Suits ${ideal.charAt(0).toLowerCase()}${ideal.slice(1)}.`);
  }
  const awards = awardsFor(y.slug).slice(0, 1);
  for (const a of awards) {
    const who = a.kind === "crew" ? " (crew award)" : "";
    parts.push(`${a.organiser} ${a.year}: ${a.award}${who}.`);
  }
  parts.push(`${y.page_url}`);
  return parts.join(" ");
}

export function buildFleetUpdate({ stream, yachts, george_angle }) {
  if (!Array.isArray(yachts) || yachts.length === 0) {
    throw new Error("yachts required for fleet_update");
  }
  const opener = OPENERS[stream] ?? OPENERS.bridge;
  const n = yachts.length;
  const groups = new Map();
  for (const y of yachts) {
    const key = y.category ?? "motor-yachts";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(y);
  }
  const orderedKeys = [
    ...CATEGORY_ORDER.filter((k) => groups.has(k)),
    ...[...groups.keys()].filter((k) => !CATEGORY_ORDER.includes(k)),
  ];
  const counts = orderedKeys
    .map((k) => `${groups.get(k).length} ${CATEGORY_LABEL[k]?.toLowerCase() ?? "yachts"}`)
    .join(", ");

  const lead =
    stream === "wake"
      ? `${n} yachts joined the Greek-waters fleet for 2027: ${counts}. Specs below, every page linked, rates and availability by reply.`
      : `The fleet has grown for 2027: ${counts}, each with her own page and photographs on the site. A short introduction to each, in the order I would show them to you.`;

  const sections = orderedKeys.map((k) => {
    const label = CATEGORY_LABEL[k] ?? "Yachts";
    const lines = groups.get(k).map((y) => fleetUpdateLine(y, stream));
    return `${label}\n${lines.join("\n\n")}`;
  });

  const angle = george_angle?.trim() ? `\n\n${george_angle.trim()}` : "";
  const cta =
    stream === "wake"
      ? "If any of them fits a brief you are working on, reply with the dates and party size."
      : "If one of them catches your eye for next summer, reply and I will tell you what her weeks look like.";

  const body = `${opener}\n\n${lead}${angle}\n\n${sections.join("\n\n")}\n\n${cta}`;
  const subject =
    stream === "wake"
      ? `For your file: ${n} new yachts in Greek waters for 2027`
      : `New for 2027: ${counts}`;

  return {
    subject,
    preheader: preheaderFrom(body, subject),
    body_text: withSignoff(stream, body),
    content_type: "fleet_update",
    hero_image_url: yachts[0]?.hero_image_url ?? null,
    audience_suggested: routeAudience("fleet_update").suggested,
  };
}

export function assembleBody(args) {
  switch (args.content_type) {
    case "letter":
      return buildLetter(args);
    case "fleet_update":
      return buildFleetUpdate(args);
    case "announcement":
      return buildAnnouncement(args);
    case "spotlight":
      return buildSpotlight(args);
    case "offer":
      return buildOffer(args);
    case "story":
      return buildStory(args);
    case "intel":
      return buildIntel(args);
    case "blog":
      return buildBlogRecap(args);
    case "podcast":
      return buildPodcast(args);
    default:
      throw new Error(`unknown content_type: ${args.content_type}`);
  }
}
