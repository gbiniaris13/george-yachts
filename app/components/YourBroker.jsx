"use client";

import React, { useEffect, useRef, useState } from "react";
import { FLEET_COUNT } from "@/lib/fleetCount";
import Image from "next/image";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { IYBA_DIRECTORY_URL } from "@/lib/iybaMembership";

// The same quiet underline the Forbes credential has always used.
const credLink = {
  color: "rgba(248,245,240,0.85)",
  textDecoration: "none",
  borderBottom: "1px solid rgba(218,161,16,0.4)",
};

function useReveal(threshold = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

export default function YourBroker() {
  const { t } = useI18n();
  const [ref, visible] = useReveal(0.15);

  return (
    <section
      ref={ref}
      style={{
        padding: "clamp(40px, 5vw, 56px) 24px",
        background: "#0D1B2A",
        borderTop: "1px solid rgba(218, 161, 16,0.08)",
        borderBottom: "1px solid rgba(218, 161, 16,0.08)",
      }}
    >
      {/* 2026-12-01, George: the portrait was a narrow 280px column
          beside a long text. It is now a large figure at the top left
          that the paragraphs wrap around, and it fades in while easing
          up from slightly smaller, so it arrives instead of sitting
          there. The image is 1600 x 1600; next/image serves the width. */}
      <div
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
        className="your-broker-flow"
      >
        {/* Photo */}
        <figure
          className="your-broker-photo"
          style={{
            float: "left",
            width: "clamp(300px, 46%, 440px)",
            aspectRatio: "4/5",
            margin: "6px 56px 28px 0",
            position: "relative",
            overflow: "hidden",
            opacity: visible ? 1 : 0,
            transform: visible ? "scale(1)" : "scale(0.92)",
            transformOrigin: "top left",
            transition: "opacity 1.6s ease 0.15s, transform 1.8s cubic-bezier(0.2, 0.7, 0.2, 1) 0.15s",
          }}
        >
          {/* 2026-08-21 — priority removed, deliberately: this section
              sits several screens down, and a preload here competed with
              the hero image for LCP on slow phones. Default lazy loading. */}
          <Image
            src="/images/george-syros-quay.jpg"
            alt="George P. Biniaris on the quay in Syros at sunset - Managing Broker, George Yachts"
            fill
            className="object-cover your-broker-photo-img"
            style={{
              objectPosition: "38% 50%",
              transform: visible ? "scale(1)" : "scale(1.12)",
              transition: "transform 2.6s cubic-bezier(0.2, 0.7, 0.2, 1) 0.15s",
            }}
            sizes="(max-width: 768px) 92vw, 440px"
          />
          {/* the edges melt into the navy, so the text reads as one piece with the picture */}
          <div aria-hidden="true" className="your-broker-photo-fade" style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "linear-gradient(to top, #0D1B2A 0%, rgba(13,27,42,0.55) 18%, transparent 42%), linear-gradient(to left, rgba(13,27,42,0.85) 0%, transparent 22%)",
          }} />
          <figcaption style={{
            position: "absolute", bottom: 12, left: 14, right: 14, margin: 0,
            fontFamily: "var(--gy-font-ui)", fontSize: 9, letterSpacing: "0.26em",
            textTransform: "uppercase", color: "rgba(248,245,240,0.6)",
          }}>
            {t('broker.caption')}
          </figcaption>
        </figure>

        {/* Text, flowing around the portrait */}
          <p style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: "10px",
            letterSpacing: "0.4em",
            color: "#F8F5F0",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}>
            {t('broker.label')}
          </p>

          <h2 style={{
            fontFamily: "var(--gy-font-editorial)",
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            fontWeight: 300,
            color: "#F8F5F0",
            lineHeight: 1.2,
            marginBottom: "24px",
          }}>
            {t('broker.name')}
          </h2>

          <p style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: "11px",
            letterSpacing: "0.15em",
            color: "rgba(248, 245, 240,0.35)",
            textTransform: "uppercase",
            marginBottom: "22px",
          }}>
            {/* each part stays whole; a line may break only between them */}
            {t('broker.title').split(' · ').map((part, i) => (
              // the separator sits outside the unbreakable part, so the
              // line can break at its spaces; with it inside, the whole
              // title became one unbreakable run that could not fit beside
              // the portrait and dropped below it, leaving a gap
              <React.Fragment key={i}>{i ? " · " : ""}<span style={{ whiteSpace: "nowrap" }}>{part}</span></React.Fragment>
            ))}
          </p>

          {/* 2026-12-01, George: the credentials moved up from the foot of
              the section into the space under his name, beside the
              portrait, so the opening reads as a full card. */}
          {/* 2026-08-30, George: the homepage bio is now the SAME text as
              The Edition's broker page - ancestral first, the wheel second,
              the Mykonos decade third, then the credentials with the gold
              diamonds. One change only, forced by
              scripts/checkCredentialClaims.mjs: the Edition's "A former
              captain" opener is a claim this site never makes - he holds a
              skipper's licence - so here it reads "Years with a wheel in
              hand". */}
          <div className="your-broker-creds" style={{ marginBottom: "26px" }}>
            {[
              <>
                {t('broker.credDegree')},{" "}
                <a href="https://www.londonmet.ac.uk/" target="_blank" rel="noopener noreferrer" style={credLink}>London Metropolitan University</a>
                {" & "}
                <a href="https://www.bca.edu.gr/" target="_blank" rel="noopener noreferrer" style={credLink}>Business College of Athens</a>
              </>,
              <>
                <a href={IYBA_DIRECTORY_URL} target="_blank" rel="noopener noreferrer" style={credLink}>{t('broker.credIyba')}</a>
                {" · International Yacht Brokers Association"}
              </>,
              <>
                {t('broker.credMyba')}{" · Mediterranean Yacht Brokers Association"}
              </>,
              <>
                <a href="https://seap.army.gr/" target="_blank" rel="noopener noreferrer" style={credLink}>{t('broker.credArmy')}</a>
                {" · "}{t('broker.credRank')}
              </>,
            ].map((c, k) => (
              <p key={k} style={{ fontFamily: "var(--gy-font-ui)", fontSize: "12.5px", lineHeight: 1.6, color: "rgba(248,245,240,0.55)", margin: "0 0 8px" }}>
                <span style={{ color: "#DAA110", marginRight: 10 }}>◆</span>{c}
              </p>
            ))}
            <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: "12.5px", lineHeight: 1.6, margin: 0 }}>
              <span style={{ color: "#DAA110", marginRight: 10 }}>◆</span>
              <a
                href="https://www.forbes.com/sites/jacquesledbetter/2026/05/01/how-the-wealthy-are-hedging-for-instability/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "rgba(248,245,240,0.85)", textDecoration: "none", borderBottom: "1px solid rgba(218,161,16,0.4)" }}
              >
                {t('broker.cred3')}
              </a>
            </p>
          </div>

          <div className="your-broker-divider" style={{
            width: "40px", height: "1px", marginBottom: "32px",
            background: "linear-gradient(90deg, #DAA110, transparent)",
          }} />

          <p style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: "15px",
            lineHeight: 2,
            color: "rgba(248,245,240,0.6)",
            marginBottom: "16px",
          }}>
            {t('broker.text1')}
          </p>

          <p style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: "15px",
            lineHeight: 2,
            color: "rgba(248,245,240,0.6)",
            marginBottom: "16px",
          }}>
            {t('broker.text2')}
          </p>

          <p style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: "15px",
            lineHeight: 2,
            color: "rgba(248,245,240,0.6)",
            marginBottom: "16px",
          }}>
            {t('broker.text3')}
          </p>

          {/* 2026-12-01, George: the Hellenic Army, from his own account
              and his ΣΕΑΠ graduation certificate (15-10-2012 to 8-2-2013,
              Heraklion). Always the acting title, as served (χρέη
              διοικητή λόχου); basic training with the 2/39 Evzone
              Regiment, which is a different unit from the Presidential
              Guard. Rules in scripts/checkCredentialClaims.mjs. */}
          <p style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: "15px",
            lineHeight: 2,
            color: "rgba(248,245,240,0.6)",
            marginBottom: "28px",
          }}>
            {t('broker.text4')}
          </p>

          {/* 2026-12-01, George: the homepage keeps the composed
              third-person bio above and gains the warmth of the
              "A note from George" letter on /about-us, in his own
              first person, so the reader meets the man as well as
              the record. Words are his, from the About page. */}
          <div style={{ margin: "8px 0 32px" }}>
            <p style={{
              fontFamily: "var(--gy-font-ui)",
              fontSize: "10px",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "#DAA110",
              margin: "0 0 16px",
            }}>
              {t('broker.noteLabel')}
            </p>
            {[t('broker.note1'), t('broker.note2'), t('broker.note3')].map((n, k) => (
              <p key={k} style={{
                fontFamily: "var(--gy-font-editorial)",
                fontStyle: "italic",
                fontSize: "clamp(1.05rem, 1.6vw, 1.2rem)",
                fontWeight: 300,
                lineHeight: 1.7,
                color: "rgba(248,245,240,0.85)",
                margin: "0 0 14px",
              }}>
                {n}
              </p>
            ))}
            <p style={{
              fontFamily: "var(--gy-font-editorial)",
              fontSize: "1.05rem",
              color: "#DAA110",
              margin: "4px 0 0",
            }}>
              {t('broker.noteSign')}
            </p>
          </div>


          <a
            href="https://calendly.com/george-georgeyachts/30min"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (typeof window !== "undefined" && typeof window.gtag === "function") {
                try {
                  window.gtag("event", "calendly_click", { click_location: "your_broker_section" });
                } catch {}
              }
            }}
            style={{
              display: "inline-block",
              fontFamily: "var(--gy-font-ui)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#0D1B2A",
              background: "linear-gradient(90deg, #B58A0A 0%, #F0C756 38%, #DAA110 62%, #B58A0A 100%)",
              padding: "16px 40px",
              textDecoration: "none",
              transition: "all 0.4s ease",
            }}
          >
            {t('broker.cta')}
          </a>

          <a
            href="/about-us"
            style={{
              display: "inline-block",
              fontFamily: "var(--gy-font-ui)",
              fontSize: "11px",
              letterSpacing: "0.15em",
              color: "rgba(248, 245, 240,0.4)",
              textDecoration: "none",
              marginLeft: "24px",
              transition: "color 0.3s ease",
            }}
            onMouseEnter={(e) => e.target.style.color = "#DAA110"}
            onMouseLeave={(e) => e.target.style.color = "rgba(248, 245, 240,0.4)"}
          >
            {t('broker.learnMore')}
          </a>
        <div style={{ clear: "both" }} />
      </div>

      {/* Process, merged from the standalone HowItWorks section
          (2026-04-21, Proposal B). Three editorial steps sit under
          the bio so the "Meet George + how he works" story reads on
          ONE scroll instead of two stacked sections. Copy kept
          generic so i18n/string edits stay in one place. */}
      <div
        style={{
          maxWidth: "1000px",
          margin: "80px auto 0",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <p
            style={{
              fontFamily: "var(--gy-font-ui)",
              fontSize: 10,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "#F8F5F0",
              opacity: 0.85,
              fontWeight: 600,
              marginBottom: 10,
            }}
          >
            How we work together
          </p>
          <div
            aria-hidden="true"
            style={{
              width: 40,
              height: 1,
              margin: "0 auto",
              background: "linear-gradient(90deg, transparent, #DAA110, transparent)",
              opacity: 0.7,
            }}
          />
        </div>

        <div
          className="your-broker-process"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 32,
          }}
        >
          {[
            {
              num: "01",
              title: "You share the dream",
              desc: "A quick call - dates, group, islands you love, islands you'd skip.",
            },
            {
              num: "02",
              title: "I curate the fleet",
              desc: `A short, honest shortlist from our ${FLEET_COUNT} yachts, with real availability and my notes.`,
            },
            {
              num: "03",
              title: "We sail",
              desc: "MYBA contract, full crew brief, and a broker on call through every day at sea.",
            },
          ].map((step) => (
            <div key={step.num} style={{ textAlign: "center" }}>
              <p
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: 40,
                  fontWeight: 300,
                  color: "#F8F5F0",
                  opacity: 0.45,
                  margin: "0 0 8px",
                  lineHeight: 1,
                }}
              >
                {step.num}
              </p>
              <h3
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: 20,
                  fontWeight: 400,
                  color: "#F8F5F0",
                  margin: "0 0 8px",
                  letterSpacing: "0.01em",
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 12,
                  color: "rgba(248, 245, 240,0.48)",
                  lineHeight: 1.7,
                  fontWeight: 300,
                  maxWidth: 260,
                  margin: "0 auto",
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        /* The site centres every paragraph at 720px. Around a floated
           portrait that would push the text into a narrow strip, so
           inside this section the text runs the full measure. */
        .your-broker-flow p,
        .your-broker-flow h2 {
          max-width: none;
          margin-left: 0;
          margin-right: 0;
        }
        @media (prefers-reduced-motion: reduce) {
          .your-broker-photo, .your-broker-photo-img {
            transition: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
        @media (max-width: 768px) {
          .your-broker-flow {
            text-align: center;
          }
          .your-broker-photo {
            float: none !important;
            width: 100% !important;
            max-width: 460px;
            margin: 0 auto 36px !important;
          }
          .your-broker-photo-fade {
            background: linear-gradient(to top, #0D1B2A 0%, rgba(13,27,42,0.55) 18%, transparent 42%) !important;
          }
          .your-broker-divider {
            margin-left: auto !important;
            margin-right: auto !important;
          }
          .your-broker-process {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
        }
      `}</style>
    </section>
  );
}
