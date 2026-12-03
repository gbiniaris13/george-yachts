// lib/visitHistory.js
// The visits of one browser, read the way a person would tell them
// (2026-12-03, George). Tabs opened within half an hour of each other are one
// visit: in the base they are one row each. Pure, no network.

const GAP_MS = 30 * 60 * 1000;
const list = (x) => (Array.isArray(x) ? x : []);

/** rows = sessions of one visitor id, any order. `now` closes the last visit. */
export function tellVisits(rows) {
  const sorted = list(rows)
    .filter((r) => r && Number.isFinite(Date.parse(r.started_at)))
    .sort((a, b) => Date.parse(a.started_at) - Date.parse(b.started_at));
  const visits = [];
  for (const r of sorted) {
    const t = Date.parse(r.started_at);
    const last = visits[visits.length - 1];
    const end = Math.max(t, Date.parse(r.ended_at || "") || 0);
    if (last && t - last.end <= GAP_MS) { last.rows.push(r); last.end = Math.max(last.end, end); }
    else visits.push({ start: t, end, rows: [r] });
  }
  return visits;
}

/** How many separate visits opened each yacht, most first. */
export function yachtCounts(visits) {
  const n = new Map();
  for (const v of visits) {
    const here = new Set();
    for (const r of v.rows) {
      for (const p of list(r.pages_visited)) {
        const m = typeof p === "string" ? p.match(/^\/yachts\/([a-z0-9-]+)/i) : null;
        if (m) here.add(m[1].toLowerCase());
      }
    }
    for (const s of here) n.set(s, (n.get(s) || 0) + 1);
  }
  return [...n.entries()].sort((a, b) => b[1] - a[1]).map(([slug, times]) => ({ slug, times }));
}

export const yachtLabel = (slugOrName) => String(slugOrName || "").replace(/-/g, " ").trim().toUpperCase();

/** The client these visits were linked to when they sent a request, if any. */
export function linkedContact(rows) {
  const r = list(rows)
    .filter((x) => x && x.contact_id)
    .sort((a, b) => Date.parse(b.started_at) - Date.parse(a.started_at))[0];
  return r ? r.contact_id : null;
}
