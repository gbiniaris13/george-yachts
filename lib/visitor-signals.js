// Browser-side signal collectors used by VisitorTracker.
//
// Every helper is null-safe (SSR-tolerant) and gracefully degrades on
// browsers that don't support a given API. The shape of the returned
// objects matches the Supabase `sessions` columns introduced in the
// 2026-05-14 visitor-intelligence migration (see
// `lib/migrations/2026-05-14-visitor-intelligence.sql`).

import { visitGet, visitMode, visitSet } from './visitMode';

const ATTRIBUTION_PARAM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'fbclid',
  'msclkid',
  'li_fat_id',
  'ttclid', // TikTok
  'igshid', // Instagram share
  'twclid', // Twitter / X
];

const ATTRIBUTION_STORAGE_KEY = 'gy-attribution-v1';

// Pull attribution off the URL on first hit, persist to sessionStorage
// so later beacons in the same session still carry it (sessionStorage
// because attribution is per-session not per-visitor).
export function captureAttribution() {
  if (typeof window === 'undefined') return null;
  try {
    // Already captured this session? Reuse.
    const cached = visitGet(ATTRIBUTION_STORAGE_KEY, 'sessionStorage');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // fallthrough — re-derive
      }
    }
    const params = new URLSearchParams(window.location.search);
    const out = {};
    let any = false;
    for (const k of ATTRIBUTION_PARAM_KEYS) {
      // Click ids name one click of one person; they are kept only when the
      // visit is remembered. Campaign tags name a campaign.
      if (visitMode() !== 'full' && !k.startsWith('utm_')) continue;
      const v = params.get(k);
      if (v) {
        out[k] = v.slice(0, 500); // cap to avoid abuse
        any = true;
      }
    }
    if (any || !cached) {
      visitSet(ATTRIBUTION_STORAGE_KEY, JSON.stringify(out), 'sessionStorage');
    }
    return out;
  } catch {
    return null;
  }
}

// Pull every client-side environmental signal in one call so the
// VisitorTracker only has to ship one payload upstream.
export function collectClientSignals() {
  if (typeof window === 'undefined') return {};
  // Not remembered: only whether a script is driving the browser.
  if (visitMode() !== 'full') {
    try { return { webdriver: typeof navigator.webdriver === 'boolean' ? navigator.webdriver : null }; } catch { return {}; }
  }

  const nav = typeof navigator !== 'undefined' ? navigator : {};
  const scr = typeof screen !== 'undefined' ? screen : {};

  // Device pixel ratio — Retina/HiDPI detection. UHNW devices are
  // almost always 2x+ (Retina Mac, iPhone, premium Android).
  const dpr =
    typeof window.devicePixelRatio === 'number'
      ? Math.round(window.devicePixelRatio * 100) / 100
      : null;

  // CPU concurrency — premium laptops report 8-16, mid-range 4-8,
  // budget Android 2-4. Composite signal for device tier.
  const cores =
    typeof nav.hardwareConcurrency === 'number'
      ? nav.hardwareConcurrency
      : null;

  // RAM hint — only Chromium exposes this. 4+ GB = premium device.
  const memoryGb =
    typeof nav.deviceMemory === 'number' ? nav.deviceMemory : null;

  // Connection — 4g/wifi vs slow-2g signals presence in low-bandwidth
  // markets; saveData toggles when user is roaming/metered.
  let connection = null;
  let saveData = null;
  try {
    const c = nav.connection || nav.mozConnection || nav.webkitConnection;
    if (c) {
      connection = c.effectiveType || null;
      saveData = typeof c.saveData === 'boolean' ? c.saveData : null;
    }
  } catch {
    // ignore
  }

  // Screen size + viewport — together with DPR these compose the
  // device-tier score on the server side.
  const screenW = scr.width || null;
  const screenH = scr.height || null;
  const viewportW = window.innerWidth || null;
  const viewportH = window.innerHeight || null;

  // Locale — browser's PREFERRED display language. Different from
  // the Accept-Language header which can include weighted alternates.
  const language = nav.language || null;
  const languages =
    Array.isArray(nav.languages) && nav.languages.length
      ? nav.languages.slice(0, 5)
      : language
        ? [language]
        : [];

  // Visitor's own clock timezone. Far more precise than Vercel's
  // IP-derived timezone (works through VPN, mobile carrier hopping,
  // travelling executives).
  let timezone = null;
  try {
    timezone =
      Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    timezone = null;
  }

  // Touch capability — disambiguates desktop-class iPad from a Mac.
  const touchPoints =
    typeof nav.maxTouchPoints === 'number' ? nav.maxTouchPoints : null;

  // Preferences — small but real signals.
  let prefersDark = null;
  let prefersReducedMotion = null;
  try {
    if (typeof window.matchMedia === 'function') {
      prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
    }
  } catch {
    // ignore
  }

  // Full referrer URL — kept verbatim so the server can extract
  // ?article=… or #anchor without losing it. The current pipeline
  // only kept `hostname`, which lost most of the value.
  const referrer = (typeof document !== 'undefined' && document.referrer) || '';

  // 2026-12-03: the canvas, audio and plugin signatures are gone. Nothing
  // read them and this house does not fingerprint devices. What stays below
  // is what the person-or-machine rule needs.

  // WebGL renderer: a software renderer is a headless browser.
  let webglVendor = null;
  let webglRenderer = null;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    if (gl) {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      webglVendor = dbg
        ? gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL)
        : gl.getParameter(gl.VENDOR);
      webglRenderer = dbg
        ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)
        : gl.getParameter(gl.RENDERER);
    }
  } catch {
    // ignore
  }

  // PDF viewer present — distinguishes Brave / privacy-config Firefox
  // (often pdfViewerEnabled=true) from headless scrapers (false).
  let pdfViewer = null;
  try {
    if (typeof nav.pdfViewerEnabled === 'boolean') {
      pdfViewer = nav.pdfViewerEnabled;
    }
  } catch {
    // ignore
  }

  // Webdriver flag — Selenium / Puppeteer / Playwright set this true.
  // Free, zero-noise bot tell. Modern stealth scripts patch it out
  // but a surprising number still leak it.
  let webdriver = null;
  try {
    webdriver =
      typeof nav.webdriver === 'boolean' ? nav.webdriver : null;
  } catch {
    // ignore
  }

  // Color depth + pixel depth — most modern monitors report 24/30.
  // Some headless setups still report 24 but with wrong screen.width
  // ratios.
  const colorDepth =
    typeof scr.colorDepth === 'number' ? scr.colorDepth : null;

  // Timezone offset in minutes (negative for east of UTC). Combined
  // with `timezone` above it lets the server flag spoofed timezones:
  // if the IANA tz says Europe/Athens (+180) but the offset says -420,
  // the visitor is masking with a VPN that didn't sync the JS clock.
  let tzOffsetMin = null;
  try {
    tzOffsetMin = new Date().getTimezoneOffset();
  } catch {
    // ignore
  }

  return {
    dpr,
    cores,
    memory_gb: memoryGb,
    connection,
    save_data: saveData,
    screen_w: screenW,
    screen_h: screenH,
    viewport_w: viewportW,
    viewport_h: viewportH,
    language,
    languages,
    timezone,
    touch_points: touchPoints,
    prefers_dark: prefersDark,
    prefers_reduced_motion: prefersReducedMotion,
    referrer_url: referrer.slice(0, 1000),
    webgl_vendor: webglVendor ? String(webglVendor).slice(0, 100) : null,
    webgl_renderer: webglRenderer ? String(webglRenderer).slice(0, 150) : null,
    pdf_viewer: pdfViewer,
    webdriver,
    color_depth: colorDepth,
    tz_offset_min: tzOffsetMin,
  };
}

// Compose a per-event payload. Used by VisitorTracker so every beacon
// carries the same shape; the server decides what to persist.
export function buildBeaconExtras() {
  return {
    attribution: captureAttribution() || undefined,
    client: collectClientSignals(),
  };
}
