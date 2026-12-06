// lib/visitMode.js
// ============================================================
// How much of a visit this browser remembers.
//
// 2026-12-06 (George, after speaking with his lawyer): every visitor is
// remembered again, as before 2026-12-03 (d8264016), so that the Logbook
// counts each column the same way month after month. A random id on the
// device, the pages and yachts, where they came from. Accept and Decline in
// the banner no longer change this: they decide Google Analytics and
// Microsoft Clarity only. A Decline still keeps a request form down to the
// page it was sent from (lib/visitorContext.js, visitDeclined).
//
// The two modes stay in the code so the server and the forms read as they
// did; "anon" is only ever used where there is no window (server rendering).
// ============================================================

import { hasDeclined } from "./consent";

/** Pure, so it can be tested. Since 2026-12-06 every visitor is remembered,
 *  whatever the answer, the signal or the country (George). */
export function modeFor() {
  return "full";
}

// Everything the visit memory ever writes on a device, so that "no" can take
// all of it away. gy-visit-count, gy-audio-sig, gy_pinged, gy_yachts_viewed
// and gy_hot_lead_sent are from earlier trackers and are only ever removed.
export const VISIT_KEYS = {
  localStorage: ["gy-visitor-id", "gy-visitor-since", "gy-page-trail", "gy-view-history", "gy-visit-count"],
  sessionStorage: ["gy-tracker-session", "gy-attribution-v1", "gy-hot-lead-shown", "gy-audio-sig", "gy_pinged", "gy_yachts_viewed", "gy_hot_lead_sent"],
};

let mode = null; // null until known
const mem = new Map(); // key -> { value, area }
const listeners = new Set();

export const visitMode = () => mode;
export const visitDeclined = () => hasDeclined();

function area(name) {
  try { return window[name] || null; } catch { return null; }
}

export function visitGet(key, where = "localStorage") {
  if (mode === "full") {
    try {
      const v = area(where)?.getItem(key);
      if (v !== null && v !== undefined) return v;
    } catch {}
  }
  return mem.has(key) ? mem.get(key).value : null;
}

export function visitSet(key, value, where = "localStorage") {
  if (mode === "full") {
    try { area(where).setItem(key, value); return; } catch {}
  }
  mem.set(key, { value, area: where });
}

/** Takes the visit memory off the device. The page goes on working. */
export function clearVisitMemory() {
  for (const [where, keys] of Object.entries(VISIT_KEYS)) {
    for (const k of keys) { try { area(where)?.removeItem(k); } catch {} }
  }
}

function set(next) {
  if (next === mode) return;
  const before = mode;
  mode = next;
  if (next === "full") {
    // What this page already knew moves to the device, now that it may.
    for (const [k, { value, area: where }] of [...mem]) {
      try { area(where).setItem(k, value); mem.delete(k); } catch {}
    }
  } else {
    const session = before === "full" ? readSession() : null;
    if (before === "full" || hasDeclined()) {
      mem.clear();
      if (session) mem.set("gy-tracker-session", { value: session, area: "sessionStorage" });
    }
    clearVisitMemory();
  }
  for (const fn of [...listeners]) { try { fn(next, before); } catch {} }
}

function readSession() {
  try { return area("sessionStorage")?.getItem("gy-tracker-session") || null; } catch { return null; }
}

/** Settles the mode once per page load, at once: no question to the edge and
 *  no wait, as before 2026-12-03. Never throws. */
export function resolveVisitMode() {
  if (typeof window === "undefined") return Promise.resolve("anon");
  if (!mode) set(modeFor());
  return Promise.resolve(mode);
}

/** fn(next, before) on every change. Returns the way to stop listening. */
export function onVisitMode(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

const ID_MAX_AGE_MS = 425 * 24 * 60 * 60 * 1000; // 14 months

/** The random id of this browser, or null when it may not have one. */
export function visitorId() {
  if (mode !== "full") return null;
  try {
    const ls = window.localStorage;
    let id = ls.getItem("gy-visitor-id");
    const since = Date.parse(ls.getItem("gy-visitor-since") || "");
    if (id && Number.isFinite(since) && Date.now() - since > ID_MAX_AGE_MS) id = null;
    if (!id) {
      id = typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2) + Date.now().toString(36);
      ls.setItem("gy-visitor-id", id);
      ls.setItem("gy-visitor-since", new Date().toISOString());
    } else if (!Number.isFinite(since)) {
      ls.setItem("gy-visitor-since", new Date().toISOString());
    }
    return id;
  } catch {
    return null;
  }
}
