"use client";

// HotLeadConcierge — 2026-07-09 (George's hot-lead directive).
//
// When the tracker flags the visitor as a hot lead, we do NOT throw a
// modal in their face (the 2026-05 "Unlock Exclusive Pricing" popup was
// removed for exactly that reason: interrupting a UHNW mid-decision
// kills the mood). Instead: a quiet concierge card slides into the
// bottom-right corner, personalised to the yacht they are reading,
// dismissible with one tap, shown at most ONCE per session.
//
// Two honest paths, no fake urgency (iron rule: nothing invented):
//   1. WhatsApp George with a prefilled message about THIS yacht
//   2. Leave one field (email) and George reaches out personally
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { collectVisitorContext } from "@/lib/visitorContext";
import FormVisitNote from "@/app/components/FormVisitNote";
import { REQUIRED_NOTE, SEND_FAILED_MESSAGE, firstContactError } from "@/lib/requiredContact";

const GOLD = "#DAA110";
const NAVY = "#0D1B2A";
const SEEN_KEY = "gy-concierge-shown";

function currentYachtName() {
  try {
    const m = window.location.pathname.match(/^\/yachts\/([^/]+)/);
    if (!m) return null;
    // The yacht page H1 carries the display name; fall back to the slug.
    const h1 = document.querySelector("h1");
    const text = (h1?.textContent || "").trim();
    if (text && text.length < 60) return text;
    return m[1].replace(/-/g, " ").toUpperCase();
  } catch {
    return null;
  }
}

export default function HotLeadConcierge({ signal }) {
  const [open, setOpen] = useState(false);
  const [yacht, setYacht] = useState(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const shownRef = useRef(false);
  const [listening, setListening] = useState(false);

  // 2026-12-29, George: the card never opens over an episode. The players say
  // so on the press ("gy:film-open"); if the card is already out it steps
  // aside, with whatever was typed in it kept, and it stays away until the
  // next page.
  useEffect(() => {
    const onFilm = () => setListening(true);
    window.addEventListener("gy:film-open", onFilm);
    return () => window.removeEventListener("gy:film-open", onFilm);
  }, []);
  const pathname = usePathname();
  useEffect(() => setListening(false), [pathname]);

  useEffect(() => {
    if (!signal || listening) return;
    if (shownRef.current) return;
    // 2026-08-30, George from his phone: the card slid in mid-scroll and
    // sat on top of the close button of whatever he was reading. Mobile
    // is OFF entirely - same rule as the ExitIntentModal and the same
    // Google intrusive-interstitial logic. Desktop keeps the card.
    try {
      if (window.matchMedia?.("(pointer: coarse)")?.matches) return;
    } catch {}
    try {
      if (sessionStorage.getItem(SEEN_KEY) === "1") return;
    } catch {}
    shownRef.current = true;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    setYacht(currentYachtName());
    // A breath after the signal, never mid-scroll jank.
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, [signal, listening]);

  if (!open || listening) return null;

  const waMsg = yacht
    ? `Hi George, I am looking at ${yacht} on your site. Could you tell me about availability and the week it does best?`
    : "Hi George, I am browsing your fleet. Could you help me find the right yacht for my week?";
  const waHref = `https://api.whatsapp.com/send/?phone=17867988798&text=${encodeURIComponent(waMsg)}`;

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    // 2026-11-02 (George): name, email and phone are required.
    const problem = firstContactError({ name, email, phone });
    if (problem) {
      setError(problem.message);
      return;
    }
    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: `Visitor asked George to reach out${yacht ? ` while viewing ${yacht}` : ""}. (Hot-lead concierge card)`,
          source: "hot_lead_concierge",
          yachtName: yacht || undefined,
          visitor_context: collectVisitorContext(),
        }),
      });
      // 2026-11-05 (form sweep): "Received" showed even when the note
      // reached no one. A failed send now keeps the card filled and says
      // so, with WhatsApp (the gold button above) and email as the way on.
      if (!res.ok) {
        setError(SEND_FAILED_MESSAGE);
        return;
      }
      setSent(true);
    } catch {
      setError(SEND_FAILED_MESSAGE);
    } finally {
      setSending(false);
    }
  };

  return (
    <aside
      aria-label="Concierge"
      style={{
        position: "fixed",
        right: 20,
        bottom: 84,
        zIndex: 70,
        width: "min(340px, calc(100vw - 40px))",
        background: NAVY,
        border: `1px solid rgba(218, 161, 16,0.45)`,
        boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
        padding: "22px 22px 20px",
        animation: "gy-concierge-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both",
      }}
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close"
        style={{
          position: "absolute",
          top: 8,
          right: 10,
          background: "transparent",
          border: "none",
          color: "rgba(248,245,240,0.5)",
          fontSize: 16,
          cursor: "pointer",
          padding: 6,
        }}
      >
        ×
      </button>

      <p
        style={{
          fontFamily: "var(--gy-font-ui)",
          fontSize: 9,
          letterSpacing: "0.4em",
          textTransform: "uppercase",
          color: GOLD,
          fontWeight: 600,
          margin: "0 0 10px",
        }}
      >
        A note from George
      </p>

      {/* 2026-08-19 (design pass) - the italic came off both branches below.
          In a 340px card, italic body in the editorial face reads as a
          footnote, and this is meant to read as George writing to you. */}
      {sent ? (
        <p style={{ fontFamily: "var(--gy-font-editorial)", fontSize: 15, color: "rgba(248,245,240,0.94)", margin: 0, lineHeight: 1.65 }}>
          Received. I will be in touch personally, usually within hours. Thank you for the trust.
        </p>
      ) : (
        <>
          <p style={{ fontFamily: "var(--gy-font-editorial)", fontSize: 15, color: "rgba(248,245,240,0.94)", margin: "0 0 18px", lineHeight: 1.65 }}>
            {yacht
              ? `Questions about ${yacht}? I answer personally, usually within hours.`
              : "Planning a week on the water? I answer personally, usually within hours."}
          </p>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="WhatsApp"
            style={{
              display: "block",
              textAlign: "center",
              fontFamily: "var(--gy-font-ui)",
              fontSize: 11,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              fontWeight: 700,
              /* 2026-08-19 (design pass) - tried as a gold outline and put
                 back to the solid slab, on the reasoning George asked for:
                 what closes customers.
                 The outline was the right instinct for a banner everybody
                 sees. This is not that. This card only ever opens for a
                 visitor the tracker has already scored as hot, once in a
                 session, on the yacht they are reading. That person is not
                 being interrupted, they are being answered, and the primary
                 action for them should be impossible to miss.
                 Gold is also OUR colour here, which is what made the WhatsApp
                 green wrong in job 9 and makes this right. */
              color: NAVY,
              background: GOLD,
              padding: "12px 16px",
              textDecoration: "none",
              marginBottom: 10,
            }}
          >
            WhatsApp George
          </a>

          <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { key: "name", label: "Full name", type: "text", auto: "name", mode: undefined, value: name, set: setName },
              { key: "email", label: "Email", type: "email", auto: "email", mode: "email", value: email, set: setEmail },
              { key: "phone", label: "Phone / WhatsApp", type: "tel", auto: "tel", mode: "tel", value: phone, set: setPhone },
            ].map((f) => (
              <label key={f.key} style={{ display: "contents" }}>
                <span className="sr-only">{f.label} (required)</span>
                <input
                  type={f.type}
                  required
                  aria-required="true"
                  autoComplete={f.auto}
                  inputMode={f.mode}
                  value={f.value}
                  onChange={(e) => {
                    f.set(e.target.value);
                    setError("");
                  }}
                  placeholder={`${f.label} *`}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    fontFamily: "var(--gy-font-ui)",
                    fontSize: 12,
                    color: "#F8F5F0",
                    background: "rgba(248,245,240,0.06)",
                    border: "1px solid rgba(218, 161, 16,0.3)",
                    padding: "10px 12px",
                  }}
                />
              </label>
            ))}
            <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 10.5, lineHeight: 1.5, color: "rgba(248,245,240,0.6)", margin: 0 }}>
              {REQUIRED_NOTE}
            </p>
            {error && (
              <p role="alert" style={{ fontFamily: "var(--gy-font-ui)", fontSize: 11.5, lineHeight: 1.5, color: GOLD, margin: 0 }}>
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={sending}
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontWeight: 700,
                color: GOLD,
                background: "transparent",
                border: `1px solid ${GOLD}`,
                padding: "10px 14px",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {sending ? "…" : "Send"}
            </button>
            <FormVisitNote style={{ fontSize: 10.5 }} />
          </form>
        </>
      )}

      <style jsx global>{`
        @keyframes gy-concierge-in {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          aside[aria-label="Concierge"] { animation: none !important; }
        }
      `}</style>
    </aside>
  );
}
