// Phase 4 / D1 (Boss luxury rebuild brief, 2026-05-05) —
// /credentials — the dedicated trust surface.
//
// One editorial page that consolidates the four credentials a UHNW
// guest checks before placing a deposit:
//
//   1. Forbes feature — independent journalism, May 2026
//   2. IYBA Charter Active Member — broker accreditation
//   3. MYBA-standard charter contracts — contract framework (we are
//      NOT a MYBA member; we use their standard form, which is the
//      legally-compliant phrasing per the Roberto legal directive §2)
//   4. Wyoming-registered LLC, Athens operations — US legal entity
//      with on-the-water Greek presence
//
// All text is server-rendered so AI crawlers + Googlebot read the
// credential evidence in the initial HTML. All Forbes / MYBA / IYBA
// usage follows the Roberto legal directive of 4 May 2026 to the
// letter.
//
// Mandatory disclaimer per directive §1 sits at the page footer in
// Lato Light 9px gray — exact wording, never paraphrased.

import Link from "next/link";
import Image from "next/image";
import Footer from "@/app/components/Footer";
import { titleField } from "@/lib/seoTitle";

import PageBreadcrumb from "@/app/components/PageBreadcrumb";
import RelatedPages from "@/app/components/seo/RelatedPages";
import { IYBA_MEMBERSHIP, IYBA_DIRECTORY_URL, LLC_FILING } from "@/lib/iybaMembership";
export const metadata = {
  // 2026-08-06 (job 7) — the old title, "Credentials: Forbes, IYBA, MYBA",
  // answered "who are you" for a page whose incoming query is "how do I check
  // whether a broker is real". 331 impressions at positions 19.9 and 21.6 with
  // no clicks. The title now carries the question and the description leads
  // with the method, then the proof.
  //
  // 2026-08-22, and the August move has to be walked back, because the data
  // says it cost more than it earned. Chasing the "how to verify" question
  // put this 850-word page in a fight with
  // /blog/how-to-verify-yacht-charter-broker-credentials-2026, which is 3.046
  // words on exactly that subject and sits at position 1. GSC, 30 days:
  //
  //   "how to verify a yacht charter broker's credentials"
  //       the article   position  1,0   15 impressions
  //       this page     position 35,6   65 impressions
  //   "how to verify superyacht charter broker credentials"
  //       the article   position  1,9   17 impressions
  //       this page     position 25,9   84 impressions
  //
  // Google serves the weaker page four times as often. The winner is being
  // held down by its own sibling. So the question goes back to the article,
  // and this page returns to the job only it can do: proving THIS house.
  // That is also the better GEO position. When an engine is asked whether
  // George Yachts can be trusted, this is the page that answers, and it now
  // says so in its title.
  title: titleField("George Yachts Credentials: Forbes, IYBA, MYBA Contracts"),
  description:
    "The documentary trail behind this house: the Forbes feature nobody paid for, IYBA Charter Active membership, MYBA-standard contracts, the Wyoming entity.",
  alternates: { canonical: "https://georgeyachts.com/credentials" },
  openGraph: {
    title: "Credentials | George Yachts",
    description:
      "Independent journalism, professional broker membership, MYBA-standard contracts, US/Greek dual residency - the four trust surfaces that matter.",
    url: "https://georgeyachts.com/credentials",
    type: "article",
    images: [{ url: "https://georgeyachts.com/opengraph-image", width: 1200, height: 630 }],
    siteName: "George Yachts Brokerage House",
    locale: "en_US",
  },
};

const FORBES_URL =
  "https://www.forbes.com/sites/jacquesledbetter/2026/05/01/how-the-wealthy-are-hedging-for-instability/";

// 2026-08-06 (job 7) — FAQPage for the verification section below.
//
// This page already carries the Organization node (memberOf IYBA, subjectOf
// the Forbes piece) from the root layout, so the entity facts are machine
// readable. What was not machine readable is the ANSWER to the question that
// brings traffic here. Search Console shows this page at 7.3 for machine-shaped
// research queries about broker membership status, and at 19.9 and 21.6 for the
// human version, "how to verify a yacht charter broker's credentials".
//
// The question names below are written as the queries are actually typed, not
// as the headings read, because that is what gets matched. Answers are trimmed
// versions of the visible copy: schema that says something the page does not is
// a manual action waiting to happen.
const VERIFY_FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do you verify a yacht charter broker's credentials?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "There is no single licence that makes a charter broker legitimate. There are four independent checks: search the broker association's own member directory rather than trusting a logo, ask which contract the charter will be written on, ask for the registered legal entity and look it up in its jurisdiction's public register, and look for coverage the broker did not commission themselves.",
      },
    },
    {
      "@type": "Question",
      name: "How do I check if a yacht charter broker is MYBA certified?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Search the association's published member directory directly. Note the distinction that is often blurred: using the MYBA standard charter agreement, which is the Mediterranean contract framework, is not the same as holding MYBA membership. George Yachts uses MYBA-standard contracts and is an IYBA Charter Active Member; we are not MYBA members and do not claim to be.",
      },
    },
    {
      "@type": "Question",
      name: "Why does the charter contract framework matter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The MYBA Charter Agreement fixes who holds the deposit, what the Advance Provisioning Allowance covers, how cancellation is treated, and what happens if a yacht becomes unavailable. A broker who cannot name the contract, or who wants to write on their own paper, is asking you to give up the protections the standard exists to provide.",
      },
    },
    {
      "@type": "Question",
      name: "What legal entity signs a Greek yacht charter agreement?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Ask for the registered entity, its jurisdiction and its registration number, then check that jurisdiction's public register. A trading name is not a company, and you want to know who you would be suing and in which country. George Yachts Brokerage House LLC is registered in Wyoming, in the United States (filing ID ${LLC_FILING.filingId}, formed ${LLC_FILING.formedLabel}), and operates from Kifisia, Athens.`,
      },
    },
    // 2026-09-04 (US first): the registers by name, for the AI assistants
    // that arrive here checking a broker's membership status.
    {
      "@type": "Question",
      name: "Where are the IYBA directory and the MYBA register, and is George Yachts listed?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `The IYBA member directory is public at iyba.org/member-directory and lists every current member of the International Yacht Brokers Association. George Yachts is listed there as George P. Biniaris, George Yachts Brokerage House LLC, Charter Member - Active, member number ${IYBA_MEMBERSHIP.memberNumber}, a member since ${IYBA_MEMBERSHIP.sinceLabel}; the search ${IYBA_DIRECTORY_URL} shows the listing with no login, and the IYBA Certificate of Membership is published at ${IYBA_MEMBERSHIP.certificatePdfUrl}. The MYBA members register at myba-association.com/en/myba-members.cfm can be searched by keyword and shows each member company's representative and individual members; George Yachts writes its charters on the MYBA Charter Agreement and is not a MYBA member company. The Wyoming Secretary of State business filing search shows the status of George Yachts Brokerage House LLC, filing ID ${LLC_FILING.filingId}.`,
      },
    },
  ],
};

export default function CredentialsPage() {
  return (
    <>
      <PageBreadcrumb path="/credentials" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(VERIFY_FAQ) }}
      />
      <main
        style={{
          background: "#0D1B2A",
          color: "#F8F5F0",
          paddingTop: "clamp(64px, 8vw, 120px)",
        }}
      >
        {/* HERO */}
        <section
          style={{
            padding:
              "clamp(48px, 6vw, 96px) clamp(24px, 6vw, 96px) clamp(72px, 9vw, 140px)",
            maxWidth: 1280,
            marginInline: "auto",
          }}
        >
          <p className="gy-eyebrow" style={{ color: "#DAA110" }}>
            Credentials
          </p>
          {/* 2026-08-06 (job 7), the h1 was "What stands behind every charter
              we write.", which says nothing about what the page is. Search
              Console has this page at position 19.9 and 21.6 for "how to
              verify a yacht charter broker's credentials" and its variants,
              331 impressions and no clicks. Same defect and same fix as the
              destination heroes: the big line names the subject, the sentence
              with the character in it moves directly underneath and is kept
              word for word. */}
          <h1
            className="gy-display-xl"
            style={{
              maxWidth: "18ch",
              margin: "10px 0 18px",
              letterSpacing: "-0.035em",
            }}
          >
            Yacht Charter Broker Credentials
          </h1>
          <p
            style={{
              fontFamily: "var(--gy-font-editorial)",
              fontSize: "clamp(19px, 2.1vw, 26px)",
              fontWeight: 300,
              color: "#DAA110",
              margin: "0 0 26px",
              maxWidth: "34ch",
              lineHeight: 1.3,
            }}
          >
            What stands behind every charter we write.
          </p>
          <p
            className="gy-lede"
            style={{ color: "rgba(248,245,240,0.85)", maxWidth: "62ch" }}
          >
            UHNW guests verify before they deposit. So do their family offices,
            their lawyers, and their advisers. Here is the documentary trail -
            independent journalism, professional broker membership, contract
            framework, and the legal entity behind this house.
          </p>
        </section>

        <span aria-hidden="true" className="gy-divider-star">
          <span />
        </span>

        {/* FORBES */}
        <section
          aria-label="Forbes feature credential"
          data-gy-reveal="up"
          style={{
            padding: "clamp(56px, 8vw, 120px) clamp(24px, 6vw, 96px)",
            maxWidth: 1280,
            marginInline: "auto",
          }}
        >
          <div className="gy-grid-editorial" style={{ padding: 0 }}>
            <div className="gy-col-text-wide" style={{ gridColumn: undefined }}>
              <p className="gy-eyebrow-sm" style={{ color: "#DAA110" }}>
                01 · Independent journalism
              </p>
              <h2
                className="gy-display-md"
                style={{
                  margin: "10px 0 24px",
                  maxWidth: "20ch",
                }}
              >
                Featured in{" "}
                <span
                  aria-label="Forbes"
                  style={{
                    fontFamily: "'Times New Roman', Times, serif",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Forbes
                </span>
                , May 2026.
              </h2>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: "rgba(248,245,240,0.88)",
                  fontWeight: 300,
                  maxWidth: "60ch",
                }}
              >
                George P. Biniaris is quoted in Jacques Ledbetter's Forbes
                feature on how UHNW families are hedging against instability -
                the geopolitical pressures shifting yacht charter demand from
                volatile regions toward Greek waters. Editorial mention,
                independent journalism, no paid placement.
              </p>

              {/* Pull quote */}
              <blockquote
                cite={FORBES_URL}
                style={{
                  margin: "32px 0 0",
                  padding: "24px 0 0",
                  borderTop: "1px solid rgba(218, 161, 16,0.4)",
                  fontFamily: "var(--gy-font-editorial)",
                  fontStyle: "italic",
                  fontSize: "clamp(22px, 2.6vw, 32px)",
                  fontWeight: 300,
                  lineHeight: 1.4,
                  color: "#F8F5F0",
                  maxWidth: "44ch",
                }}
              >
                &ldquo;That&rsquo;s the geopolitical shift playing out in real
                time on my desk.&rdquo;
                <footer
                  style={{
                    fontFamily: "var(--gy-font-ui)",
                    fontStyle: "normal",
                    fontSize: 13,
                    fontWeight: 300,
                    color: "rgba(248,245,240,0.66)",
                    marginTop: 18,
                    letterSpacing: "0.04em",
                  }}
                >
                  - George P. Biniaris, in{" "}
                  <span
                    style={{
                      fontFamily: "'Times New Roman', Times, serif",
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      color: "#F8F5F0",
                    }}
                  >
                    Forbes
                  </span>
                  , 1 May 2026
                </footer>
              </blockquote>

              <Link
                href={FORBES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gy-link-editorial"
                style={{ marginTop: 32, display: "inline-block" }}
                data-cursor="Read"
              >
                Read the full feature on{" "}
                <span
                  style={{
                    fontFamily: "'Times New Roman', Times, serif",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: "inherit",
                  }}
                >
                  Forbes
                </span>{" "}
                →
              </Link>
            </div>
          </div>
        </section>

        <span aria-hidden="true" className="gy-divider-star">
          <span />
        </span>

        {/* IYBA */}
        <section
          aria-label="IYBA Charter Active Member credential"
          data-gy-reveal="up"
          style={{
            padding: "clamp(56px, 8vw, 120px) clamp(24px, 6vw, 96px)",
            maxWidth: 1280,
            marginInline: "auto",
          }}
        >
          <div className="gy-grid-editorial" style={{ padding: 0 }}>
            <div className="gy-col-text" style={{ gridColumn: undefined }}>
              <p className="gy-eyebrow-sm" style={{ color: "#DAA110" }}>
                02 · Broker accreditation
              </p>
              <h2
                className="gy-display-md"
                style={{ margin: "10px 0 24px", maxWidth: "20ch" }}
              >
                IYBA Charter Member since August&nbsp;2025.
              </h2>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: "rgba(248,245,240,0.88)",
                  fontWeight: 300,
                  maxWidth: "60ch",
                }}
              >
                George P. Biniaris and George Yachts Brokerage House LLC are
                listed by the International Yacht Brokers Association as{" "}
                {IYBA_MEMBERSHIP.className}, member number{" "}
                {IYBA_MEMBERSHIP.memberNumber}. The membership began on{" "}
                {IYBA_MEMBERSHIP.sinceLabel}, was renewed on{" "}
                {IYBA_MEMBERSHIP.renewedLabel} and runs to{" "}
                {IYBA_MEMBERSHIP.validToLabel}.
              </p>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: "rgba(248,245,240,0.88)",
                  fontWeight: 300,
                  maxWidth: "60ch",
                  margin: "16px 0 0",
                }}
              >
                The IYBA was established in 1987, as the Florida Yacht Brokers
                Association, and holds its members to a published code of
                ethics. Its member directory is public: no login is needed to
                see our listing.
              </p>
              <dl
                style={{
                  display: "grid",
                  gridTemplateColumns: "max-content 1fr",
                  gap: "8px 20px",
                  margin: "24px 0 0",
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: "rgba(248,245,240,0.82)",
                  maxWidth: "56ch",
                }}
              >
                <dt style={{ color: "#DAA110" }}>August 2025</dt>
                <dd style={{ margin: 0 }}>George P. Biniaris joins the IYBA as a Charter Member</dd>
                <dt style={{ color: "#DAA110" }}>February 2026</dt>
                <dd style={{ margin: 0 }}>George Yachts Brokerage House LLC is formed in Wyoming</dd>
                <dt style={{ color: "#DAA110" }}>August 2026</dt>
                <dd style={{ margin: 0 }}>IYBA membership renewed, current to August 2027</dd>
              </dl>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: "rgba(248,245,240,0.66)",
                  fontStyle: "italic",
                  fontWeight: 300,
                  margin: "20px 0 0",
                  maxWidth: "56ch",
                }}
              >
                Why it matters: before a deposit is wired, you can check this
                yourself in a minute, on the association's own site.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 32px", marginTop: 32 }}>
                <a
                  href={IYBA_DIRECTORY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gy-link-editorial"
                  style={{ display: "inline-block" }}
                  data-cursor="Verify"
                >
                  See our listing on iyba.org →
                </a>
                <a
                  href={IYBA_MEMBERSHIP.certificatePdfPath}
                  target="_blank"
                  rel="noopener"
                  className="gy-link-editorial"
                  style={{ display: "inline-block" }}
                >
                  Certificate of Membership (PDF) →
                </a>
              </div>
            </div>
            <div
              className="gy-col-image"
              style={{
                gridColumn: undefined,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "clamp(16px, 2.5vw, 32px)",
                background:
                  "linear-gradient(135deg, rgba(218, 161, 16,0.05) 0%, rgba(13,27,42,0.6) 100%)",
                border: "1px solid rgba(218, 161, 16,0.18)",
              }}
            >
              <a
                href={IYBA_MEMBERSHIP.certificatePdfPath}
                target="_blank"
                rel="noopener"
                title="IYBA Certificate of Membership, George P. Biniaris, George Yachts Brokerage House LLC"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 18,
                  textDecoration: "none",
                  width: "100%",
                }}
              >
                <figure style={{ margin: 0, width: "100%" }}>
                  <Image
                    src={IYBA_MEMBERSHIP.certificateImagePath}
                    alt="IYBA Certificate of Membership presented to George P. Biniaris, George Yachts Brokerage House LLC, Charter Member - Active, start date 1 August 2025, signed by the IYBA President"
                    width={1600}
                    height={1131}
                    sizes="(max-width: 900px) 92vw, 640px"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                  <figcaption
                    className="gy-eyebrow-sm"
                    style={{
                      color: "rgba(248,245,240,0.66)",
                      letterSpacing: "0.2em",
                      marginTop: 14,
                      textAlign: "center",
                    }}
                  >
                    Certificate of Membership · No. {IYBA_MEMBERSHIP.memberNumber}
                  </figcaption>
                </figure>
              </a>
            </div>
          </div>
        </section>

        <span aria-hidden="true" className="gy-divider-star">
          <span />
        </span>

        {/* MYBA, text only per legal directive */}
        <section
          aria-label="MYBA-standard charter contracts"
          data-gy-reveal="up"
          style={{
            padding: "clamp(56px, 8vw, 120px) clamp(24px, 6vw, 96px)",
            maxWidth: 1280,
            marginInline: "auto",
          }}
        >
          <div className="gy-grid-editorial" style={{ padding: 0 }}>
            <div className="gy-col-text-wide" style={{ gridColumn: undefined }}>
              <p className="gy-eyebrow-sm" style={{ color: "#DAA110" }}>
                03 · Contract framework
              </p>
              <h2
                className="gy-display-md"
                style={{ margin: "10px 0 24px", maxWidth: "22ch" }}
              >
                Charter contracts based on the MYBA&nbsp;standard.
              </h2>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: "rgba(248,245,240,0.88)",
                  fontWeight: 300,
                  maxWidth: "60ch",
                }}
              >
                Every charter we write uses the MYBA Charter Agreement - the
                Mediterranean industry's standard contract framework.
                Definitions, deposit handling, advance provisioning allowance
                (APA), force-majeure language, and dispute resolution all
                inherit from the MYBA template that's been refined over four
                decades of professional charter practice.
              </p>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: "rgba(248,245,240,0.66)",
                  fontStyle: "italic",
                  fontWeight: 300,
                  margin: "20px 0 0",
                  maxWidth: "56ch",
                }}
              >
                Why it matters: when something unexpected happens at sea, you
                want a contract that's already been tested by every senior
                Mediterranean broker, captain, and lawyer who came before us.
              </p>
            </div>
          </div>
        </section>

        <span aria-hidden="true" className="gy-divider-star">
          <span />
        </span>

        {/* US / GREEK DUAL RESIDENCY */}
        <section
          aria-label="US legal entity, Greek operations"
          data-gy-reveal="up"
          style={{
            padding: "clamp(56px, 8vw, 120px) clamp(24px, 6vw, 96px)",
            maxWidth: 1280,
            marginInline: "auto",
          }}
        >
          <div className="gy-grid-editorial" style={{ padding: 0 }}>
            <div className="gy-col-full" style={{ gridColumn: undefined }}>
              <p className="gy-eyebrow-sm" style={{ color: "#DAA110" }}>
                04 · Dual residency
              </p>
              <h2
                className="gy-display-lg"
                style={{
                  margin: "10px 0 32px",
                  maxWidth: "22ch",
                  letterSpacing: "-0.025em",
                }}
              >
                Registered in Wyoming. Berthed in&nbsp;Athens.
              </h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: "clamp(32px, 5vw, 64px)",
                  marginTop: 24,
                }}
              >
                <div>
                  <p
                    className="gy-eyebrow-sm"
                    style={{ color: "rgba(248,245,240,0.6)", marginBottom: 14 }}
                  >
                    The legal entity
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--gy-font-editorial)",
                      fontSize: 26,
                      fontWeight: 400,
                      color: "#F8F5F0",
                      margin: "0 0 12px",
                      lineHeight: 1.2,
                    }}
                  >
                    George Yachts Brokerage House LLC
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--gy-font-ui)",
                      fontSize: 14,
                      lineHeight: 1.7,
                      color: "rgba(248,245,240,0.72)",
                      fontWeight: 300,
                    }}
                  >
                    A U.S. company (Wyoming LLC), formed on{" "}
                    {LLC_FILING.formedLabel}. George P. Biniaris had been an
                    IYBA Charter Member since {IYBA_MEMBERSHIP.sinceMonth}.
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--gy-font-ui)",
                      fontSize: 13,
                      lineHeight: 1.6,
                      color: "rgba(248,245,240,0.85)",
                      letterSpacing: "0.02em",
                      margin: "18px 0 0",
                      paddingTop: 16,
                      borderTop: "1px solid rgba(218, 161, 16,0.25)",
                      maxWidth: "36ch",
                    }}
                  >
                    Wyoming Secretary of State<br />
                    Filing ID {LLC_FILING.filingId}
                  </p>
                </div>

                <div>
                  <p
                    className="gy-eyebrow-sm"
                    style={{ color: "rgba(248,245,240,0.6)", marginBottom: 14 }}
                  >
                    The brokerage operation
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--gy-font-editorial)",
                      fontSize: 26,
                      fontWeight: 400,
                      color: "#F8F5F0",
                      margin: "0 0 12px",
                      lineHeight: 1.2,
                    }}
                  >
                    Athens, Greece
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--gy-font-ui)",
                      fontSize: 14,
                      lineHeight: 1.7,
                      color: "rgba(248,245,240,0.72)",
                      fontWeight: 300,
                    }}
                  >
                    Boots on the ground in Athens, close to the yachts. George
                    walks the docks at Flisvos and Vouliagmeni through the
                    season and places every charter himself. Local fluency, not
                    a referral chain.
                  </p>
                  <address
                    style={{
                      fontStyle: "normal",
                      fontFamily: "var(--gy-font-ui)",
                      fontSize: 13,
                      lineHeight: 1.6,
                      color: "rgba(248,245,240,0.85)",
                      letterSpacing: "0.02em",
                      marginTop: 18,
                      paddingTop: 16,
                      borderTop: "1px solid rgba(218, 161, 16,0.25)",
                      maxWidth: "32ch",
                    }}
                  >
                    Charilaou Trikoupi 190A<br />
                    Kifisia 14564, Athens<br />
                    Greece
                  </address>
                </div>
              </div>

            </div>
          </div>
        </section>

        <span aria-hidden="true" className="gy-divider-star">
          <span />
        </span>

        {/* CTA */}
        <section
          style={{
            padding:
              "clamp(72px, 10vw, 140px) clamp(24px, 6vw, 96px) clamp(96px, 12vw, 160px)",
            textAlign: "center",
            background: "linear-gradient(180deg, #0D1B2A 0%, #0D1B2A 100%)",
            borderTop: "1px solid rgba(248,245,240,0.06)",
          }}
        >
          <p className="gy-eyebrow" style={{ color: "#DAA110" }}>
            Verified. Now brief us.
          </p>
          <h2
            className="gy-display-md"
            style={{ margin: "16px auto 0", maxWidth: "22ch" }}
          >
            The credentials are documentary. The relationship is&nbsp;personal.
          </h2>
          <p
            className="gy-lede"
            style={{
              margin: "24px auto 36px",
              maxWidth: "52ch",
              color: "rgba(248,245,240,0.78)",
            }}
          >
            Six quick questions, one personal reply from George within
            twenty-four hours.
          </p>
          <Link
            href="/inquiry"
            className="gy-shimmer-cta"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "20px 40px",
              fontFamily: "var(--gy-font-ui)",
              fontSize: 12,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              fontWeight: 700,
              color: "#0D1B2A",
              textDecoration: "none",
              background: "linear-gradient(135deg, #B58A0A 0%, #F0C756 38%, #DAA110 62%, #B58A0A 100%)",
              border: "1px solid #DAA110",
              boxShadow: "0 12px 32px rgba(218, 161, 16,0.22)",
            }}
          >
            Brief George →
          </Link>
        </section>

        {/* 2026-08-06 (job 7), "how to verify a yacht charter broker's
            credentials" and its variants bring 331 impressions to this page at
            positions 19.9 and 21.6, and the page never answered the question.
            It listed our own credentials and left the reader to infer the
            method. The four checks below are written to be useful whoever the
            reader ends up chartering with, which is the only version of this
            section a machine will quote. Every claim about us restates what is
            already documented above; nothing new is asserted here. */}
        <section
          aria-label="How to verify a yacht charter broker"
          style={{
            padding: "clamp(56px, 7vw, 96px) clamp(24px, 6vw, 96px)",
            maxWidth: 1000,
            marginInline: "auto",
            borderTop: "1px solid rgba(218, 161, 16,0.18)",
          }}
        >
          <p className="gy-eyebrow" style={{ color: "#DAA110" }}>
            The method
          </p>
          {/* 2026-08-22: το h2 έλεγε «How to verify a yacht charter broker's
              credentials», λέξη προς λέξη το ερώτημα που κατέχει το άρθρο
              /blog/how-to-verify-yacht-charter-broker-credentials-2026 στη
              θέση 1. Δύο σελίδες του ίδιου site έλεγαν στη Google «εγώ είμαι
              η απάντηση» και κέρδιζε η μικρότερη σε συχνότητα εμφάνισης, στη
              θέση 26 με 35. Το h2 εδώ κρατά τη μέθοδο σε περίληψη, ο πλήρης
              οδηγός έχει το δικό του σπίτι, και ο σύνδεσμος από κάτω το λέει
              και στον αναγνώστη και στον crawler. */}
          <h2
            className="gy-display-m"
            style={{ margin: "10px 0 20px", letterSpacing: "-0.02em" }}
          >
            The four checks, in short
          </h2>
          <p
            style={{
              fontFamily: "var(--gy-font-ui)",
              fontSize: 16,
              lineHeight: 1.75,
              fontWeight: 300,
              color: "rgba(248,245,240,0.82)",
              maxWidth: "64ch",
              margin: "0 0 40px",
            }}
          >
            There is no single licence that makes a charter broker legitimate,
            which is exactly why the question is asked so often. What exists is
            four independent checks, each of which can be done in a few minutes
            and none of which relies on taking the broker&apos;s word for it.
            The long version, with the directories, the contract clauses and
            what each one does and does not prove, is set out in{" "}
            <Link
              href="/blog/how-to-verify-yacht-charter-broker-credentials-2026"
              className="gy-goldtext"
              style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              how to verify a yacht charter broker
            </Link>
            .
          </p>
          {[
            {
              q: "1. Check the broker association membership directly, at the source",
              a: "Do not accept a logo on a website. IYBA and MYBA both publish searchable member directories, so open the association's own site and search the company name. A membership claim that cannot be found in the association's directory is not a membership. George Yachts is listed as an IYBA Charter Active Member. We are not MYBA members, and we say so plainly: what we use is the MYBA standard charter agreement, which is the contract framework the market runs on, and using the form is not the same thing as holding the membership.",
            },
            {
              q: "2. Read the contract framework before you read the itinerary",
              a: "Ask which contract the charter will be written on. The MYBA Charter Agreement is the Mediterranean standard, and it matters because of what it fixes: who holds the deposit, what the Advance Provisioning Allowance covers, how cancellation is treated, and what happens when a yacht becomes unavailable. A broker who cannot name the contract, or who wants to write on their own paper, is asking you to give up every protection the standard exists to give you.",
            },
            {
              q: "3. Find the legal entity that will actually sign",
              a: "A trading name is not a company. Ask for the registered entity, its jurisdiction and its registration number, then look it up in that jurisdiction's public register. You want to know who you would be suing, and in which country, on the day something goes wrong. George Yachts Brokerage House LLC is registered in Wyoming, in the United States, and operates from Athens.",
            },
            {
              q: "4. Look for coverage the broker did not commission",
              a: "Testimonials on a broker's own website are marketing. Independent journalism, an association listing, a court record, a public register: these are things the broker cannot write themselves. George P. Biniaris is quoted in Jacques Ledbetter's May 2026 Forbes article on how the wealthy hedge for instability. Editorial coverage is not an endorsement and should not be read as one, but it is verifiable by someone other than us, which is the whole point of this list.",
            },
          ].map((item) => (
            <div key={item.q} style={{ marginBottom: 34, maxWidth: "72ch" }}>
              <h3
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: "clamp(18px, 2.1vw, 23px)",
                  fontWeight: 400,
                  color: "#F8F5F0",
                  margin: "0 0 10px",
                  lineHeight: 1.25,
                }}
              >
                {item.q}
              </h3>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 15,
                  lineHeight: 1.75,
                  fontWeight: 300,
                  color: "rgba(248,245,240,0.72)",
                  margin: 0,
                }}
              >
                {item.a}
              </p>
            </div>
          ))}

          {/* 2026-09-04 (US first): Search Console shows AI assistants
              arriving here with queries like "burgess yachts current myba
              membership status" and "camper and nicholsons current myba
              membership status", 500+ US impressions at positions 5 to 7.
              They want the registers by name. Every URL below was opened
              and read on 2026-09-04; George Yachts' own status is stated
              exactly: IYBA member, MYBA-standard contracts, not a MYBA
              member company. */}
          <div
            className="gy-registers"
            style={{
              marginTop: 48,
              padding: "28px 32px",
              background: "rgba(218, 161, 16, 0.06)",
              borderLeft: "3px solid #DAA110",
            }}
          >
            <p className="gy-eyebrow" style={{ color: "#DAA110", margin: "0 0 14px" }}>
              The registers, by name
            </p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 14 }}>
              {[
                {
                  name: "IYBA member directory",
                  href: IYBA_DIRECTORY_URL,
                  how: `An open list of every current member of the International Yacht Brokers Association, no login needed. Search the company name; if it is not there, it is not a member. This link opens the search for George Yachts: George P. Biniaris, George Yachts Brokerage House LLC, Charter.`,
                },
                {
                  name: "MYBA members register",
                  href: "https://www.myba-association.com/en/myba-members.cfm",
                  how: "Search by keyword or browse alphabetically; each entry shows the commercial name, the corporate representative and the individual members. George Yachts writes its charters on the MYBA Charter Agreement and is not a MYBA member company; the two are different things, and any broker who blurs them has told you something.",
                },
                {
                  name: "Wyoming Secretary of State, business filings",
                  href: "https://wyobiz.wyo.gov/Business/FilingSearch.aspx",
                  how: `The public register for George Yachts Brokerage House LLC, the Wyoming company behind this house. Search the name, or the filing ID ${LLC_FILING.filingId}, to see the filing status.`,
                },
              ].map((r) => (
                <li key={r.href} style={{ fontFamily: "var(--gy-font-ui)", fontSize: 15, lineHeight: 1.7, color: "rgba(248,245,240,0.82)" }}>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#DAA110", textDecoration: "none", borderBottom: "1px solid rgba(218, 161, 16,0.5)" }}
                  >
                    {r.name}
                  </a>
                  {": "}
                  {r.how}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 2026-09-04 (George: American guests): the credentials page had
            no related block, so it sent readers nowhere but the footer.
            The american-crewed cohort in lib/seoInternalLinks.js now
            surfaces the fixed-price week, the American-clients page and
            the private and luxury tiers here. */}
        <RelatedPages path="/credentials" />

        {/* Mandatory legal disclaimer per Roberto legal directive §1
            (4 May 2026). Lato Light 9px, gray, italic, exact text. */}
        <section
          aria-label="Editorial citation disclaimer"
          style={{
            padding: "0 24px 36px",
            textAlign: "center",
            background: "#0D1B2A",
          }}
        >
          <p
            style={{
              fontFamily: "var(--gy-font-ui)",
              fontWeight: 300,
              fontSize: 9,
              color: "#9CA3AF",
              margin: 0,
              lineHeight: 1.6,
              maxWidth: 880,
              marginInline: "auto",
              fontStyle: "italic",
            }}
          >
            Forbes, MYBA, and IYBA references on this page are made under
            nominative fair use principles for factual identification of
            editorial coverage, contract standards, and membership status.
            Editorial mentions do not constitute endorsement.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
