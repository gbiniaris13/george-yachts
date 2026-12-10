"use client";

// PricingGuidePdfGate - Phase 7 Round 25 (2026-05-12).
// Technical brief Priority 1D.
//
// Email-capture form rendered above the pricing tables on the
// pricing guide page. On submit:
//   - POST to /api/pricing-guide-pdf with firstName, email, timing
//   - Trigger PDF download via blob URL
//   - Show success state with re-download link
//   - Lead is captured server-side and forwarded to lead-gate flow
//     (Telegram + Gmail + CRM sync)

import { useState } from "react";
import { REQUIRED_NOTE, firstContactError } from "@/lib/requiredContact";

const GOLD = "#DAA110";
const NAVY = "#0D1B2A";

const TIMING_OPTIONS = [
  { value: "summer-2027", label: "Summer 2027" },
  { value: "autumn-2027", label: "Fall 2027" },
  { value: "2028", label: "2028 or later" },
  { value: "researching", label: "Just researching" },
];

export default function PricingGuidePdfGate() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [timing, setTiming] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | success-no-pdf | error
  const [errorMsg, setErrorMsg] = useState("");
  const [downloadUrl, setDownloadUrl] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    // 2026-11-02 (George): name, email and phone are required.
    const problem = firstContactError({ name: firstName, email, phone });
    if (problem || !timing) {
      setErrorMsg(problem ? problem.message : "Please choose when you are planning to charter.");
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/pricing-guide-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: firstName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          timing,
          sourcePage: typeof window !== "undefined" ? window.location.pathname : null,
        }),
      });

      // 503 with leadCaptured: lead was saved, PDF temporarily failed.
      // Show a "guide is below this form" success state instead of
      // a hard error - the visitor still gets the content.
      if (res.status === 503) {
        const data = await res.json().catch(() => ({}));
        if (data.leadCaptured) {
          setStatus("success-no-pdf");
          try {
            if (typeof window !== "undefined" && typeof window.gtag === "function") {
              window.gtag("event", "pricing_guide_lead_captured_no_pdf", { timing });
            }
          } catch {}
          return;
        }
        throw new Error(data.error || "Service temporarily unavailable");
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Server returned ${res.status}`);
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      // Trigger download
      const a = document.createElement("a");
      a.href = url;
      a.download = "George-Yachts-2026-Greek-Charter-Pricing-Guide.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setDownloadUrl(url);
      setStatus("success");

      // GA4 tracking
      try {
        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          window.gtag("event", "pricing_guide_pdf_downloaded", {
            timing,
          });
        }
      } catch {}
    } catch (err) {
      console.error("PDF download error:", err);
      setErrorMsg(err.message || "Something went wrong. Try again.");
      setStatus("error");
    }
  }

  return (
    <section
      style={{
        background: "rgba(13, 27, 42, 0.04)",
        borderTop: `1px solid ${GOLD}`,
        borderBottom: `1px solid ${GOLD}`,
        padding: "120px 24px 56px",
      }}
    >
      {/* 2026-11-05 (form sweep): the block was written for a light page
          (navy text on a 4% navy tint), and this page is navy, so the
          heading, the labels and the required note were navy on navy,
          invisible. They now sit on an ivory card, below the header. */}
      <div style={{ maxWidth: 640, margin: "0 auto", background: "#F8F5F0", padding: "40px 28px" }}>
        <p
          style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: 9,
            letterSpacing: "0.42em",
            textTransform: "uppercase",
            color: GOLD,
            fontWeight: 700,
            margin: "0 0 14px",
            textAlign: "center",
          }}
        >
          Free download
        </p>
        <h2
          style={{
            fontFamily: "var(--gy-font-editorial)",
            fontSize: "clamp(24px, 3.4vw, 32px)",
            fontWeight: 400,
            color: NAVY,
            margin: "0 0 12px",
            textAlign: "center",
            lineHeight: 1.25,
          }}
        >
          The 2026 Greek Charter Pricing Guide (PDF)
        </h2>
        <p
          style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: 15,
            lineHeight: 1.6,
            color: NAVY,
            opacity: 0.78,
            margin: "0 0 28px",
            textAlign: "center",
          }}
        >
          5-page printable reference with the 4 cost buckets, yacht-type
          weekly rates, season multipliers, and international comparisons.
          No spam, no autoresponders. George reviews every download personally.
        </p>

        {status === "success" ? (
          <div
            style={{
              background: "rgba(218, 161, 16,0.08)",
              border: `1px solid ${GOLD}`,
              padding: "20px 24px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--gy-font-editorial)",
                fontSize: 18,
                color: NAVY,
                margin: "0 0 8px",
              }}
            >
              Download started.
            </p>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 13,
                color: NAVY,
                opacity: 0.7,
                margin: 0,
                lineHeight: 1.5,
              }}
            >
              Check your downloads folder. If the file did not appear,{" "}
              <a
                href={downloadUrl}
                download="George-Yachts-2026-Greek-Charter-Pricing-Guide.pdf"
                style={{
                  color: GOLD,
                  textDecoration: "none",
                  borderBottom: `1px solid ${GOLD}`,
                }}
              >
                click here to re-download
              </a>
              . George will be in touch shortly.
            </p>
          </div>
        ) : status === "success-no-pdf" ? (
          <div
            style={{
              background: "rgba(218, 161, 16,0.08)",
              border: `1px solid ${GOLD}`,
              padding: "20px 24px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--gy-font-editorial)",
                fontSize: 18,
                color: NAVY,
                margin: "0 0 8px",
              }}
            >
              Thanks - George has your details.
            </p>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 13,
                color: NAVY,
                opacity: 0.75,
                margin: 0,
                lineHeight: 1.55,
              }}
            >
              The full pricing guide is below this form. George will email
              the printable PDF version to{" "}
              <span style={{ fontWeight: 600 }}>{email}</span> within 24
              hours, along with a personal note. Scroll down to read now.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 12,
                marginBottom: 14,
              }}
            >
              <label style={{ display: "block" }}>
                <span
                  style={{
                    display: "block",
                    fontFamily: "var(--gy-font-ui)",
                    fontSize: 9,
                    letterSpacing: "0.32em",
                    textTransform: "uppercase",
                    color: NAVY,
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  Full name *
                </span>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  maxLength={80}
                  autoComplete="name"
                  style={{
                    width: "100%",
                    fontFamily: "var(--gy-font-ui)",
                    fontSize: 15,
                    padding: "12px 14px",
                    background: "#FFFFFF",
                    border: `1px solid rgba(13, 27, 42, 0.2)`,
                    color: NAVY,
                    boxSizing: "border-box",
                  }}
                  placeholder="e.g. Maria Smith"
                />
              </label>
              <label style={{ display: "block" }}>
                <span
                  style={{
                    display: "block",
                    fontFamily: "var(--gy-font-ui)",
                    fontSize: 9,
                    letterSpacing: "0.32em",
                    textTransform: "uppercase",
                    color: NAVY,
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  Email *
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  style={{
                    width: "100%",
                    fontFamily: "var(--gy-font-ui)",
                    fontSize: 15,
                    padding: "12px 14px",
                    background: "#FFFFFF",
                    border: `1px solid rgba(13, 27, 42, 0.2)`,
                    color: NAVY,
                    boxSizing: "border-box",
                  }}
                  placeholder="your@email.com"
                />
              </label>
            </div>
            <label style={{ display: "block", marginBottom: 10 }}>
              <span
                style={{
                  display: "block",
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 9,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: NAVY,
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                Phone / WhatsApp *
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                aria-required="true"
                autoComplete="tel"
                inputMode="tel"
                style={{
                  width: "100%",
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 15,
                  padding: "12px 14px",
                  background: "#FFFFFF",
                  border: `1px solid rgba(13, 27, 42, 0.2)`,
                  color: NAVY,
                  boxSizing: "border-box",
                }}
                placeholder="+1 212 555 0100"
              />
            </label>
            <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 11.5, color: NAVY, opacity: 0.7, margin: "0 0 18px", lineHeight: 1.5 }}>
              {REQUIRED_NOTE}
            </p>
            <label style={{ display: "block", marginBottom: 18 }}>
              <span
                style={{
                  display: "block",
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 9,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: NAVY,
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                When are you planning to charter?
              </span>
              <select
                value={timing}
                onChange={(e) => setTiming(e.target.value)}
                required
                style={{
                  width: "100%",
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 15,
                  padding: "12px 14px",
                  background: "#FFFFFF",
                  border: `1px solid rgba(13, 27, 42, 0.2)`,
                  color: NAVY,
                  boxSizing: "border-box",
                }}
              >
                <option value="">Select timing</option>
                {TIMING_OPTIONS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>

            {errorMsg && status === "error" && (
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 13,
                  color: "#c0392b",
                  margin: "0 0 14px",
                }}
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              style={{
                width: "100%",
                fontFamily: "var(--gy-font-ui)",
                fontSize: 11,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                fontWeight: 700,
                padding: "15px 22px",
                background: status === "submitting" ? "rgba(218, 161, 16,0.5)" : GOLD,
                color: NAVY,
                border: "none",
                cursor: status === "submitting" ? "default" : "pointer",
              }}
            >
              {status === "submitting"
                ? "Generating PDF…"
                : "Download the pricing guide PDF"}
            </button>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 11,
                color: NAVY,
                opacity: 0.55,
                margin: "12px 0 0",
                textAlign: "center",
                lineHeight: 1.5,
              }}
            >
              Your details stay private. We never share or sell. Used only so
              George can answer your charter question if you have one.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
