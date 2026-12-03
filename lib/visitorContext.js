// What the visitor looked at before writing (first-party only, 2026-10-03).
// The tracker keeps a short trail of the last pages; every form reads it and
// sends it along, so George opens the request already knowing which yachts
// and which pages the person lingered on. The trail reaches a form only when
// the person presses Send.
//
// 2026-12-03 (George): the request and the visit are now the same story. When
// the visit is remembered (lib/visitMode.js, "full") the form also carries the
// random id of the browser, so the Helm can show the earlier visits and the
// later ones. When it is not, the form carries this visit's pages, which lived
// only in the page's own memory, and no id. After Decline it carries neither.
// Everything here is optional: a form never waits for it and never fails on it.

import { visitDeclined, visitGet, visitMode, visitSet, visitorId } from "./visitMode";

export const PAGE_TRAIL_KEY = "gy-page-trail";
const TRAIL_MAX = 12;
const DWELL_MAX_S = 30 * 60;

const readJson = (key, where, fallback) => {
  try { return JSON.parse(visitGet(key, where) || "null") ?? fallback; } catch { return fallback; }
};

/** Called by the tracker on every route change. `dwell` = seconds the page
 *  before this one was really on screen. */
export function recordPageInTrail(pathname, dwell = 0) {
  try {
    if (!pathname || pathname.startsWith("/cabin") || pathname.startsWith("/api")) return;
    const trail = readJson(PAGE_TRAIL_KEY, "localStorage", []);
    const title = (typeof document !== "undefined" ? document.title : "")
      .replace(/\s*\|\s*George Yachts.*$/i, "")
      .trim()
      .slice(0, 120);
    const last = trail[trail.length - 1];
    if (last && dwell > 0) last.s = Math.min(DWELL_MAX_S, Math.round((last.s || 0) + dwell));
    if (last && last.p === pathname) {
      last.t = title || last.t;
      last.at = new Date().toISOString();
    } else {
      trail.push({ p: pathname, t: title, at: new Date().toISOString() });
    }
    visitSet(PAGE_TRAIL_KEY, JSON.stringify(trail.slice(-TRAIL_MAX)));
  } catch {}
}

/** The yachts opened, newest first, so a later visit still knows them. */
export function recordYachtInHistory(name, slug) {
  try {
    if (!slug || !name) return;
    const history = readJson("gy-view-history", "localStorage", []);
    const rest = history.filter((h) => h && h.slug !== slug);
    rest.unshift({ name: String(name).slice(0, 80), slug: String(slug).slice(0, 80), time: Date.now() });
    visitSet("gy-view-history", JSON.stringify(rest.slice(0, 20)));
  } catch {}
}

const TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "msclkid", "li_fat_id", "ref"];
const PLAIN_TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref"];

function tagsOf(attribution, allowed) {
  if (!attribution || typeof attribution !== "object") return null;
  const tags = {};
  for (const k of allowed) {
    const v = attribution[k];
    if (typeof v === "string" && v) tags[k] = v.slice(0, 120);
  }
  return Object.keys(tags).length ? tags : null;
}

/** Read by every inquiry form at submit time. Never throws. */
export function collectVisitorContext() {
  const ctx = {};
  try {
    if (typeof window !== "undefined" && window.location && window.location.pathname) {
      ctx.submitted_on = String(window.location.pathname).slice(0, 200);
    }
    // Decline: the page it was sent from and the tag in that page's address.
    if (visitDeclined()) {
      const here = tagsOf(Object.fromEntries(new URLSearchParams(window.location.search)), PLAIN_TAGS);
      if (here) ctx.attribution = here;
      return ctx;
    }
    const full = visitMode() === "full";
    const session = readJson("gy-tracker-session", "sessionStorage", null);
    if (session) {
      if (session.startTime) {
        ctx.session_minutes = Math.max(0, Math.round((Date.now() - session.startTime) / 60000));
      }
      if (Array.isArray(session.yachtsViewed) && session.yachtsViewed.length) {
        ctx.yachts_this_visit = session.yachtsViewed.slice(0, 8);
      }
      if (session.referrer) ctx.arrived_from = String(session.referrer).slice(0, 200);
      // 2026-10-28: the source of the visit travels with the brief. Carried,
      // never derived here.
      const tags = tagsOf(session.attribution, full ? TAGS : PLAIN_TAGS);
      if (tags) ctx.attribution = tags;
      if (Array.isArray(session.pages) && typeof session.pages[0] === "string") {
        ctx.landing_page = session.pages[0].slice(0, 200);
      }
    }
    const history = readJson("gy-view-history", "localStorage", []);
    if (Array.isArray(history) && history.length) {
      ctx.yachts_history = history.slice(0, 5).map((h) => h && h.name).filter(Boolean);
    }
    const trail = readJson(PAGE_TRAIL_KEY, "localStorage", []);
    if (Array.isArray(trail) && trail.length) {
      ctx.pages = trail.slice(-10).map((x) => ({ path: x.p, title: x.t, at: x.at, ...(x.s ? { s: x.s } : {}) }));
    }
    if (full) {
      const id = visitorId();
      if (id) ctx.visitor_id = id;
      if (session && typeof session.id === "string") ctx.session_id = session.id.slice(0, 40);
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (tz) ctx.timezone = String(tz).slice(0, 60);
      } catch {}
    }
  } catch {}
  return ctx;
}
