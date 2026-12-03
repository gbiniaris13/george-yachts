// lib/visitMode.js
// ============================================================
// How much of a visit this browser may remember (2026-12-03, George).
//
//   full  the visitor accepted, or has not answered and is outside the places
//         where the answer has to come first. The visit is remembered: a random
//         id on the device, the pages and yachts, where they came from.
//   anon  everyone else: no answer yet in the EU, EEA, UK or Switzerland, a
//         browser that sends the Global Privacy Control signal, or Decline
//         anywhere. Nothing is written to or read from the device and no id
//         survives the page. The visit is counted, not remembered.
//
// The country comes from the edge (/api/geo, no IP leaves the server). When it
// cannot be learnt, the stricter of the two applies.
// ============================================================

import { CONSENT_EVENT, getConsent, hasDeclined } from "./consent";

// Asked first: EU 27, EEA, United Kingdom and its islands, Switzerland, and
// the French territories where EU law applies.
export const ASK_FIRST = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT",
  "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "GG", "JE", "IM", "GI", "CH",
  "GP", "MQ", "GF", "RE", "YT", "MF", "AX",
]);

/** Pure, so it can be tested: what an answer, a signal and a country add up to. */
export function modeFor({ consent = null, declined = false, gpc = false, country = "" } = {}) {
  if (consent) return consent.memory ? "full" : "anon";
  if (declined || gpc) return "anon";
  const c = String(country || "").toUpperCase();
  if (!/^[A-Z]{2}$/.test(c) || ASK_FIRST.has(c)) return "anon";
  return "full";
}

// Everything the visit memory ever writes on a device, so that "no" can take
// all of it away. gy-visit-count, gy-audio-sig, gy_pinged, gy_yachts_viewed
// and gy_hot_lead_sent are from earlier trackers and are only ever removed.
export const VISIT_KEYS = {
  localStorage: ["gy-visitor-id", "gy-visitor-since", "gy-page-trail", "gy-view-history", "gy-visit-count"],
  sessionStorage: ["gy-tracker-session", "gy-attribution-v1", "gy-hot-lead-shown", "gy-audio-sig", "gy_pinged", "gy_yachts_viewed", "gy_hot_lead_sent"],
};

const GEO_TIMEOUT_MS = 2500;
let mode = null; // null until known
let asking = null;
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

async function countryOf() {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), GEO_TIMEOUT_MS);
    const r = await fetch("/api/geo", { cache: "no-store", signal: ctrl.signal });
    clearTimeout(t);
    return r.ok ? String((await r.json())?.country || "") : "";
  } catch {
    return "";
  }
}

const gpcOn = () => { try { return navigator.globalPrivacyControl === true; } catch { return false; } };

/** Settles the mode once per page load. Asks the edge only when the answer
 *  depends on the country. Never throws. */
export function resolveVisitMode() {
  if (typeof window === "undefined") return Promise.resolve("anon");
  if (mode) return Promise.resolve(mode);
  if (asking) return asking;
  window.addEventListener(CONSENT_EVENT, () => {
    set(modeFor({ consent: getConsent(), declined: hasDeclined(), gpc: gpcOn() }));
  });
  asking = (async () => {
    const base = { consent: getConsent(), declined: hasDeclined(), gpc: gpcOn() };
    const settled = base.consent || base.declined || base.gpc;
    const country = settled ? "" : await countryOf();
    // The visitor may have answered while we were asking.
    if (!mode) set(modeFor({ consent: getConsent(), declined: hasDeclined(), gpc: base.gpc, country }));
    return mode;
  })();
  return asking;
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
