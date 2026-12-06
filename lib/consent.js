// lib/consent.js
// ============================================================
// Free, self-hosted consent state. One small source of truth shared by the
// banner (app/components/CookieConsent.jsx), the analytics gates
// (MicrosoftClarity, Google Consent Mode in layout.jsx), the visit memory
// (lib/visitMode.js) and the footer "Cookie settings" re-opener.
//
// Storage: localStorage key `gy_cookie_consent` =
//   { analytics: boolean, memory: boolean, version: number, ts: ISO-string }
// Versioned: bump CONSENT_VERSION to re-ask everyone when what we use
// materially changes.
//
// Three categories:
//   - necessary  always on, never gated (consent storage, reCAPTCHA, saved
//                yachts, language)
//   - analytics  Google Analytics 4 + Microsoft Clarity, opt-in everywhere
//   - memory     our own record of the visit (2026-12-03), see lib/visitMode.js.
//                Since 2026-12-06 it is on for everyone; `memory: false` (a
//                Decline) now only keeps a request form down to its own page.
//
// Version 2 (2026-12-03): the visit memory is asked for by name, and the
// Google advertising permissions are never granted. They used to follow the
// analytics answer although the banner only ever spoke of statistics.
// Version 3 (2026-12-06): the visit memory is on for every visitor and the
// banner says so. Everyone who answered version 2, which told them Decline
// turned it off, sees the new sentence once.
// ============================================================

export const CONSENT_KEY = "gy_cookie_consent";
export const CONSENT_VERSION = 3;
export const CONSENT_EVENT = "gy-consent-change";

function stored() {
  if (typeof window === "undefined") return null;
  try {
    const parsed = JSON.parse(window.localStorage.getItem(CONSENT_KEY) || "null");
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

// The answer given this page load, for browsers that refuse storage.
let live = null;

// The decision for the CURRENT version, or null if the visitor has not
// answered yet (or answered an older version, so is asked again).
export function getConsent() {
  const c = live || stored();
  return c && c.version === CONSENT_VERSION ? c : null;
}

// Declined today's banner, or declined the one before it and has not yet
// answered this one. An old "no" is never read as a "yes".
export function hasDeclined() {
  const c = live || stored();
  if (!c) return false;
  return c.version === CONSENT_VERSION ? !c.memory : c.analytics === false;
}

// What analytics means did not change between the versions, so a yes given to
// the earlier banner still stands for analytics until the new one is answered.
export function analyticsAllowed() {
  const c = live || stored();
  return !!(c && c.analytics === true);
}

// Persist a decision, mirror it into Google Consent Mode, and notify
// listeners (Clarity, the tracker, the banner) in the same tick.
export function setConsent({ analytics, memory }) {
  if (typeof window === "undefined") return;
  const record = {
    analytics: !!analytics,
    memory: !!memory,
    version: CONSENT_VERSION,
    ts: new Date().toISOString(),
  };
  live = record;
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
  } catch {
    /* private mode: the answer still applies for this page load */
  }
  // Google Consent Mode v2 update. Advertising stays denied, always.
  try {
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: analytics ? "granted" : "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    }
  } catch {
    /* ignore */
  }
  try {
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: record }));
  } catch {
    /* ignore */
  }
}
