"use client";

// CookieConsent - free, self-hosted, brand-matched consent banner.
// Replaces the paid Cookiebot dependency (George: "no subscriptions").
//
// Compliance posture (HDPA Recommendation 1/2020 / ePrivacy):
//   • Non-essential trackers (GA4, Microsoft Clarity) load ONLY after
//     opt-in - enforced by Google Consent Mode defaults (layout.jsx,
//     analytics_storage:'denied') + the consent-gated MicrosoftClarity.
//   • "Accept" and "Decline" have EQUAL prominence (same size/weight),
//     no pre-ticked boxes, no cookie wall, no "scrolling = consent".
//   • Granular: a Preferences panel, one switch per purpose, all off.
//   • 2026-12-03: our own visit memory is asked for by name. The sentence
//     follows lib/visitMode.js: where the answer must come first it says
//     "with your consent", elsewhere it says what happens and how to stop it.
//   • Re-openable anytime via the footer "Cookie settings" link
//     (window.gyOpenCookieSettings).
// Restrained luxury styling to fit the brand - not a loud nag.

import { useEffect, useRef, useState } from "react";
import { getConsent, setConsent } from "@/lib/consent";
import { onVisitMode, resolveVisitMode, visitMode } from "@/lib/visitMode";

const GOLD = "#DAA110";
const NAVY = "#0D1B2A";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false); // nothing is ticked in advance
  const [memory, setMemory] = useState(false);
  // Remembered already, because no answer is needed first where they are.
  const [remembering, setRemembering] = useState(false);

  useEffect(() => {
    const read = () => setRemembering(visitMode() === "full");
    resolveVisitMode().then(read);
    return onVisitMode(read);
  }, []);

  useEffect(() => {
    // Show only if no decision for the current consent version.
    if (!getConsent()) setOpen(true);
    // Expose a re-opener for the footer "Cookie settings" link.
    window.gyOpenCookieSettings = () => {
      // Opened again from the footer, the switches show what is true now.
      const c = getConsent();
      setAnalytics(!!c?.analytics);
      setMemory(c ? !!c.memory : visitMode() === "full");
      setShowPrefs(true);
      setOpen(true);
    };
    return () => {
      try {
        delete window.gyOpenCookieSettings;
      } catch {
        /* ignore */
      }
    };
  }, []);

  // 2026-08-26, the bug that cost George two days of WhatsApp enquiries.
  //
  // On 22/8 the floating buttons moved onto the shared dock line, from a
  // hard-coded bottom of 88px down to var(--gy-dock), which is 24px. This
  // banner is fixed to bottom 0, stands 117px tall on desktop and more on
  // a phone, and carries z-60 against the FAB's z-50. From that deploy on,
  // the WhatsApp button sat UNDERNEATH this banner and every click landed
  // on the cookie notice instead. GA4 recorded 7 WhatsApp clicks on 20/8,
  // 2 on 21/8, then zero for five days straight.
  //
  // It hit precisely the visitors who matter most: the banner only shows
  // before a decision is stored, so it was new arrivals, the ones who
  // message rather than fill in a form, who found a dead button.
  //
  // StickyFleetCTA already solved this shape of problem by raising the
  // dock while its bar is out. The banner now does the same, so the rule
  // stays one rule: nothing parks on the dock line underneath something
  // fixed to the bottom of the screen.
  // The lift is MEASURED, never guessed. This banner is 117px on a desktop
  // and 249px on a 375px phone, and it grows again when the preferences
  // panel opens, so any fixed number would be wrong on some screen. The
  // observer keeps the dock exactly one banner plus a thumb's width above
  // the bottom, on every viewport and through every reflow.
  const barRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add("gy-cookiebar-open");
    // 2026-09-19 - the banner also publishes its own height. On a phone the
    // yacht page's "Inquire" bar is fixed to bottom 0 at the same z-index,
    // so until a visitor answered the cookie question the one button that
    // earns a request was buried under it. The bar now rides on top of the
    // banner (globals.css reads --gy-cookiebar-h), and the dock line counts
    // the bar in, so the WhatsApp button never parks on the Inquire bar.
    const apply = () => {
      const h = barRef.current?.offsetHeight || 0;
      if (!h) return;
      document.body.style.setProperty("--gy-cookiebar-h", `${h}px`);
      const bar = document.querySelector(".gy-yacht-mobile-cta");
      const barOut =
        bar &&
        getComputedStyle(bar).display !== "none" &&
        !bar.classList.contains("gy-yacht-mobile-cta--hidden");
      const barH = barOut ? bar.offsetHeight : 0;
      document.body.style.setProperty("--gy-dock", `${h + barH + 24}px`);
    };
    apply();
    // The Inquire bar mounts with the page, after this effect on some
    // routes; measure again once it is there.
    const t1 = setTimeout(apply, 600);
    const t2 = setTimeout(apply, 2000);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(apply) : null;
    if (ro && barRef.current) ro.observe(barRef.current);
    window.addEventListener("resize", apply);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      ro?.disconnect();
      window.removeEventListener("resize", apply);
      document.body.classList.remove("gy-cookiebar-open");
      document.body.style.removeProperty("--gy-dock");
      document.body.style.removeProperty("--gy-cookiebar-h");
    };
  }, [open, showPrefs]);

  const decide = (choice) => {
    setConsent(choice);
    setOpen(false);
    setShowPrefs(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      ref={barRef}
      className="fixed inset-x-0 bottom-0 z-[60] animate-gy-greet-in"
      style={{
        background: "rgba(13,27,42,0.98)",
        borderTop: `1px solid ${GOLD}40`,
        backdropFilter: "blur(10px)",
        boxShadow: "0 -12px 40px rgba(0,0,0,0.45)",
      }}
    >
      <div
        className="gy-cookie-inner mx-auto flex flex-col gap-5 px-6 py-6 md:flex-row md:items-center md:justify-between md:gap-8"
        style={{ maxWidth: "1100px" }}
      >
        <div style={{ flex: 1 }}>
          <p
            className="gy-cookie-eyebrow"
            style={{
              fontFamily: "var(--gy-font-ui)",
              fontSize: "9px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: GOLD,
              marginBottom: "8px",
            }}
          >
            Privacy
          </p>
          <p
            className="gy-cookie-text"
            style={{
              fontFamily: "var(--gy-font-body, Georgia, serif)",
              fontSize: "14px",
              lineHeight: 1.6,
              color: "rgba(248,245,240,0.88)",
              margin: 0,
            }}
          >
            {remembering
              ? "We remember the yachts you view, so George can answer you better, and use analytics only if you accept. Decline turns both off."
              : "Essential storage runs this site. With your consent, we also measure visits and remember the yachts you view, so George can answer you better."}{" "}
            <a
              href="/cookie-policy"
              style={{ color: GOLD, textDecoration: "underline" }}
            >
              Cookie Policy
            </a>
            .
          </p>

          {showPrefs && (
            <div style={{ marginTop: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "12px", opacity: 0.6 }}>
                <input type="checkbox" checked disabled readOnly />
                <span style={{ fontFamily: "var(--gy-font-ui)", fontSize: "12px", color: "rgba(248,245,240,0.78)" }}>
                  Strictly necessary - always on (security, site function)
                </span>
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                />
                <span style={{ fontFamily: "var(--gy-font-ui)", fontSize: "12px", color: "rgba(248,245,240,0.78)" }}>
                  Site statistics - Google Analytics, Microsoft Clarity
                </span>
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={memory}
                  onChange={(e) => setMemory(e.target.checked)}
                />
                <span style={{ fontFamily: "var(--gy-font-ui)", fontSize: "12px", color: "rgba(248,245,240,0.78)" }}>
                  Visit memory - the pages and yachts you view, shown to George if you write to him
                </span>
              </label>
            </div>
          )}
        </div>

        <div className="gy-cookie-actions flex flex-wrap items-center gap-3 md:flex-nowrap md:shrink-0">
          {/* Accept and Decline carry EQUAL visual weight (HDPA Rec. 1/2020). */}
          <button
            className="gy-cookie-btn"
            onClick={() => decide({ analytics: true, memory: true })}
            style={{
              fontFamily: "var(--gy-font-ui)", fontSize: "10px", letterSpacing: "0.16em",
              textTransform: "uppercase", fontWeight: 600,
              color: NAVY, background: GOLD, border: `1px solid ${GOLD}`,
              padding: "12px 26px", cursor: "pointer",
            }}
          >
            Accept
          </button>
          <button
            className="gy-cookie-btn"
            onClick={() => decide({ analytics: false, memory: false })}
            style={{
              fontFamily: "var(--gy-font-ui)", fontSize: "10px", letterSpacing: "0.16em",
              textTransform: "uppercase", fontWeight: 600,
              color: "#F8F5F0", background: "transparent", border: "1px solid rgba(248,245,240,0.4)",
              padding: "12px 26px", cursor: "pointer",
            }}
          >
            Decline
          </button>
          {showPrefs ? (
            <button
              onClick={() => decide({ analytics, memory })}
              style={{
                fontFamily: "var(--gy-font-ui)", fontSize: "10px", letterSpacing: "0.14em",
                textTransform: "uppercase", color: "rgba(248,245,240,0.6)",
                background: "none", border: "none", cursor: "pointer", padding: "12px 4px",
              }}
            >
              Save choices
            </button>
          ) : (
            <button
              onClick={() => {
                setMemory(visitMode() === "full");
                setShowPrefs(true);
              }}
              style={{
                fontFamily: "var(--gy-font-ui)", fontSize: "10px", letterSpacing: "0.14em",
                textTransform: "uppercase", color: "rgba(248,245,240,0.45)",
                background: "none", border: "none", cursor: "pointer", padding: "12px 4px",
              }}
            >
              Preferences
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
