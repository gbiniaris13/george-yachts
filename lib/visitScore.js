// lib/visitScore.js
// How seriously a visit reads, out of 100 (2026-12-03, George). For his own
// cards and his daily email only. Pure, no network: the same session row always
// gives the same score.
//
// The points come from what visitors who wrote to us did more often than the
// rest, measured on the visits of September to December 2026. Reading time,
// pages, yachts and above all a step towards writing separate the two. The
// device does not count: it gave points to everyone for nothing. A return
// counts only when the visit itself was read, because most bare returns were
// tabs that refresh.
//
// The stored sessions.hot_score (lib/hot-score.js) stays as it was: the Command
// Center compares it across months.

const list = (x) => (Array.isArray(x) ? x : []);
const num = (x) => (Number.isFinite(Number(x)) ? Math.max(0, Number(x)) : 0);

/** Straight lines between the points. */
function along(x, points) {
  let [x0, y0] = points[0];
  if (x <= x0) return y0;
  for (const [x1, y1] of points.slice(1)) {
    if (x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    [x0, y0] = [x1, y1];
  }
  return y0;
}

const FORM = /^\/(inquiry|contact|proposal-generator)(\/|$)/i;
const COST = /^\/(cost-calculator|tools\/charter-cost-calculator|pricing-calendar|yacht-finder|itinerary-builder|compare|.*(pricing|charter-cost|price|cost).*)/i;
const AFTER_BOOKING = /^\/cabin(\/|$)/i;
const TAP = { whatsapp: "πάτησε WhatsApp", phone_call: "πάτησε το τηλέφωνο", email_click: "πάτησε το email" };
const STEP = { calendly: "πήγε να κλείσει κλήση", brief_george: "άνοιξε τη φόρμα" };

/** What the visit did, from a sessions row or from a live event. */
export function visitFacts(s = {}) {
  const pages = list(s.pages_visited).filter((p) => typeof p === "string").map((p) => p.split(/[?#]/)[0]);
  const site = [...new Set(pages)].filter((p) => !AFTER_BOOKING.test(p));
  const slugs = new Set(site.map((p) => p.match(/^\/yachts\/([a-z0-9-]+)/i)?.[1]).filter(Boolean));
  // Time is the time in front of the screen. An old row has only the total.
  const total = num(s.time_on_site);
  const active = typeof s.active_seconds === "number" ? num(s.active_seconds) : total;
  const seconds = total > 0 ? Math.min(active, total) : active;
  return {
    seconds: Math.min(seconds, 90 * 60),
    pages: site.length,
    yachts: Math.max(slugs.size, new Set(list(s.yachts_viewed).map(String)).size),
    tap: TAP[s.last_cta] ? s.last_cta : null,
    step: STEP[s.last_cta] ? s.last_cta : null,
    clicks: num(s.cta_clicks),
    form: site.some((p) => FORM.test(p)),
    cost: !!(s.cost_calc_used || s.yacht_finder_used || s.compare_used || s.pricing_calendar_used) || site.some((p) => COST.test(p) && !FORM.test(p) && !/^\/yachts\//i.test(p)),
    scrolled: s.scroll_deep === true,
    copied: num(s.copy_events) > 0,
    printed: num(s.print_events) > 0,
    returning: s.is_return_visitor === true,
    again: num(s.yachts_again),
  };
}

const minutes = (sec) => (sec < 60 ? `${Math.round(sec)} δευτ.` : `${Math.round(sec / 60)} λ.`);

/**
 * { score: 0..100, word, parts: [{ points, text }] }, biggest part first.
 * `yachts_again` on the row: yachts they had also opened in an earlier visit.
 */
export function visitScore(row = {}) {
  const f = visitFacts(row);
  const parts = [];
  const add = (points, text) => { const p = Math.round(points); if (p > 0) parts.push({ points: p, text }); };

  add(along(f.seconds, [[5, 0], [30, 5], [60, 9], [120, 16], [300, 26], [600, 32]]), `διάβασε ${minutes(f.seconds)}`);
  add(along(f.pages, [[1, 0], [2, 6], [4, 13], [7, 20]]), `${f.pages} σελίδες`);
  add(along(f.yachts, [[0, 0], [1, 6], [2, 12], [3, 16]]), f.yachts === 1 ? "1 σκάφος" : `${f.yachts} σκάφη`);
  if (f.tap) add(30, TAP[f.tap]);
  else if (f.step) add(28, STEP[f.step]);
  else if (f.form) add(22, "άνοιξε σελίδα επικοινωνίας");
  else if (f.clicks) add(12, "πάτησε κουμπί");
  if ((f.tap || f.step || f.form) && f.clicks > 1) add(6, "πάνω από μία φορά");
  if (f.cost) add(6, "κοίταξε κόστος ή εργαλείο");
  if (f.scrolled) add(5, "διάβασε σελίδα ως το τέλος");
  if (f.printed) add(5, "τύπωσε σελίδα");
  if (f.copied) add(3, "αντέγραψε κείμενο");
  if (f.again) add(8, f.again === 1 ? "ξαναείδε το ίδιο σκάφος" : `ξαναείδε ${f.again} σκάφη`);
  else if (f.returning && (f.seconds >= 30 || f.pages >= 2)) add(5, "ξαναγύρισε και διάβασε");

  const score = Math.min(100, parts.reduce((n, p) => n + p.points, 0));
  parts.sort((a, b) => b.points - a.points);
  return { score, word: scoreWord(score), parts };
}

// From this score up the visit is worth a "hot" card.
export const HOT_FROM = 45;

export function scoreWord(score) {
  if (score >= 75) return "πολύ ζεστός";
  if (score >= HOT_FROM) return "ζεστός";
  if (score >= 25) return "ενδιαφέρεται";
  if (score >= 10) return "ρίχνει ματιά";
  return "πέρασε";
}

/** "72/100 · ζεστός" */
export const scoreLabel = (r) => `${r.score}/100 · ${r.word}`;
/** The reasons with their points, so the sum can be followed. */
export const scoreReasons = (r, n = 6) => r.parts.slice(0, n).map((p) => `${p.text} (${p.points})`);

/** How many yachts of this visit were opened in an earlier one. */
export function yachtsSeenBefore(row, prior) {
  const slugs = (s) => list(s?.pages_visited).map((p) => String(p).match(/^\/yachts\/([a-z0-9-]+)/i)?.[1]?.toLowerCase()).filter(Boolean);
  const before = new Set(list(prior).filter((s) => s && s.session_id !== row?.session_id).flatMap(slugs));
  return new Set(slugs(row).filter((x) => before.has(x))).size;
}

/** The strongest earlier visit: the score, and when. */
export function bestVisit(prior) {
  let best = null;
  for (const s of list(prior)) {
    const r = visitScore(s);
    if (r.score >= 10 && (!best || r.score > best.score)) best = { ...r, at: Date.parse(s.started_at) || null };
  }
  return best;
}
