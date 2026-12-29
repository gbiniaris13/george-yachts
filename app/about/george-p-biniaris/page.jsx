// Canonical author / E-E-A-T page for George P. Biniaris.
// Phase 7 Round 17 (2026-05-12).
//
// Why: Google's E-E-A-T (Experience, Expertise, Authoritativeness,
// Trustworthiness) framework is the deciding ranking factor for YMYL
// queries — and yacht chartering at €100k+/week is YMYL. AI engines
// (ChatGPT, Perplexity, Claude, Gemini) increasingly cite content
// with attributed authorship over anonymous content.
//
// This page is the canonical Person surface for George P. Biniaris:
// — Rich biographical narrative (800+ words)
// — Visible credentials (IYBA, Forbes feature, languages, years)
// — Full bibliography of articles/comparisons/glossary entries he
//   has authored (pulled programmatically from /lib data files)
// — Person JSON-LD with `author` array — every article points back
//   to this Person record as the byline
//
// Differs from /team/george-biniaris which exists for team browsing.
// This page is the byline source for every editorial piece on the
// site.

import Link from "next/link";
import BreadcrumbSchema from "@/app/components/BreadcrumbSchema";
import { ARTICLES, articleLinkPath } from "@/lib/articleSeo";
import { DESTINATION_COMPARISONS } from "@/lib/destinationComparisonSeo";
import { GLOSSARY_TERMS } from "@/lib/glossarySeo";
import { SITE_UPDATED } from "@/lib/contentFreshness";
import Footer from "@/app/components/Footer";
import { IYBA_ORG, IYBA_PROGRAM_MEMBERSHIP, IYBA_CERTIFICATE_CREDENTIAL } from "@/lib/iybaMembership";

const GOLD = "#DAA110";
const NAVY = "#0D1B2A";
const CREAM = "#F8F5F0";

export const revalidate = 86400;

export const metadata = {
  title: "George P. Biniaris, Yacht Broker in Greece",
  description:
    "Full bio, credentials and complete bibliography of George P. Biniaris, Founder and Managing Broker of George Yachts. IYBA member, Forbes-featured 2026.",
  alternates: {
    canonical: "https://georgeyachts.com/about/george-p-biniaris",
  },
  openGraph: {
    title: "George P. Biniaris - Founder and Managing Broker, George Yachts",
    description:
      "Bio and authored works of George P. Biniaris, Founder and Managing Broker at George Yachts. IYBA Charter Active Member, Forbes-featured, charters on the MYBA standard contract.",
    url: "https://georgeyachts.com/about/george-p-biniaris",
    type: "profile",
    images: [
      `/api/og?title=${encodeURIComponent("George P. Biniaris")}&eyebrow=${encodeURIComponent("Founder and Managing Broker")}`,
    ],
    siteName: "George Yachts Brokerage House",
    locale: "en_US",
  },
};

// ── The full bio. Written in the third person, factual, no
// invented credentials. Built from the data already present in
// /lib/teamSchema.js plus expansion of context already on the
// public site.
const BIO_PARAGRAPHS = [
  "George P. Biniaris is the Founder and Managing Broker of George Yachts Brokerage House LLC, a luxury yacht charter brokerage headquartered in the United States (Wyoming) and operated personally by George from Athens, Greece. The structure is deliberate: American corporate governance and a U.S. company for the client to deal with, and the founder himself on the dock in Greece - boots on the ground where the charters actually happen. He is an IYBA Charter Active Member, the worldwide standards body for yacht brokerage.",
  "His connection to these waters is not professional first - it is ancestral. His mother is from Syros, the administrative heart of the Cyclades, and he grew up crossing the Aegean on his uncle's Ferretti - Athens to Syros, to Mykonos, to wherever the islands called. The formal foundation followed: a BSc (Hons) in Shipping (Operations and Management), awarded with Upper Second Class Honours by London Metropolitan University in 2012 and taught through its Athens affiliate, the Business College of Athens, with Shipping Law, Sale and Purchase, and Risk Management at its core, then licensed skipper seasons out of Corfu and charter operations across the Ionian, Cyclades, and Saronic. When he recommends an anchorage, it is because he has held a wheel there.",
  "Before yachting, George spent a decade in luxury hospitality: F&B and Group Operations Manager in Mykonos for the Interni Group - The Wild Hotel (5*), Ftelia Beach Club - leading teams of over 200 across multiple venues for an international, high-profile clientele, and founder-owner of two premium venues in Kifisia, his hometown. Yacht chartering is hospitality at its most demanding, and that is precisely his training.",
  "Between his degree and the hospitality years came the Hellenic Army. In 2012 George volunteered for officer training, open only to university graduates and decided by psychological, aptitude, fitness and marksmanship tests. He did his basic training with the 2/39 Evzone Regiment in Messolonghi, then attended the Infantry Reserve Officers School in Heraklion, Crete, from October 2012 to February 2013, where a grade average above 17.5 out of 20 placed him in the school's special training wing and made him a mortar specialist, on the 81 mm and the 4.2-inch. Named a probationary reserve officer of infantry in February 2013 and the most senior of the new officers sent to Rhodes, he served nine months there as acting company commander: patrols, training, live firing and exercises, the upkeep of every weapon and vehicle, and responsibility for every soldier in the company. He left in 2013 as a Reserve Second Lieutenant and remains on the reserve list. The habits his clients rely on were set there: punctuality, responsibility for people, and calm, working judgement when a plan falls apart.",
  "The craft is hands-on. George personally runs the full MYBA charter cycle - proposals and comparative decks, rate and terms negotiation, APA and VAT budgeting, contract coordination, captain briefings, and post-charter follow-up. That is the discipline behind the George Yachts promise: every request answered by the Managing Broker himself, every yacht personally vetted, every itinerary drawn from routes actually sailed.",
  "Every charter contracted through George Yachts uses the MYBA Charter Agreement - the Mediterranean Yacht Brokers Association's standard form, in use across approximately 90% of luxury Mediterranean charters and the document recognised by London arbitration tribunals as the industry benchmark. APA (Advance Provisioning Allowance) is held in escrow under MYBA's standard custody framework. George's stated practice is to brief clients on the four cost buckets - base fee, APA, Greek VAT at the yacht's certified rate, and gratuity - at the first conversation, before any contract.",
  "His practice covers crewed motor yacht, sailing yacht, and catamaran chartering across the four principal Greek charter regions - the Cyclades (Mykonos, Santorini, Paros, Milos, Folegandros, and the lesser Cyclades), the Ionian (Corfu, Lefkada, Kefalonia, Ithaca, Paxos, Zakynthos), the Saronic Gulf (Hydra, Spetses, Poros), and the Dodecanese (Rhodes, Symi, Patmos, Kos). His client base is predominantly UHNW: international families and family offices from the United States, United Kingdom, Middle East, and Western Europe.",
  "In May 2026, George was featured in Forbes Magazine in Jacques Ledbetter's piece on UHNW asset diversification, \"How The Wealthy Are Hedging For Instability,\" in which yacht chartering was positioned alongside private equity and physical-asset hedging as a discretionary-spend category that families increasingly favour over fixed-asset purchases. The Forbes feature reflects George Yachts' positioning at the intersection of luxury brokerage and family-office advisory.",
  "George is the author of the editorial content published under his byline at georgeyachts.com - including the 2026 Greek Charter Market Report, the complete Greek yacht charter pricing guide for 2026, the destination comparison pieces benchmarking Greek charter against Croatia, the French Riviera, Italy, Turkey, and the Caribbean, and the 30-term UHNW Yacht Charter Glossary. Every editorial piece on the site carries his author byline and Person schema linking back to this canonical biography.",
  "He works in English and Greek. His office is in Kifisia, Attica, with charter operations dispatched primarily from Alimos Marina and Olympic Marine for Cyclades and Saronic-bound charters, and from Corfu for Ionian charters. He is reachable directly via the inquiry channel on georgeyachts.com, and conducts initial discovery conversations personally on every charter request.",
];

const CREDENTIALS = [
  {
    label: "Founder and Managing Broker",
    detail: "George Yachts Brokerage House LLC - headquartered in the U.S. (Wyoming), operating from Athens",
  },
  {
    label: "Education",
    detail: "BSc (Hons) Shipping (Operations and Management), Upper Second Class Honours, London Metropolitan University (2012), taught with the Business College of Athens - Shipping Law, Sale & Purchase, Risk Management",
  },
  {
    label: "Sea background",
    detail: "Licensed sailing skipper (Olympiacos SFP Sailing Academy) with a powerboat licence valid to 25 metres - charter seasons in Corfu, operations across Ionian, Cyclades & Saronic",
  },
  {
    label: "Hospitality pedigree",
    detail: "A decade in luxury hospitality - Group Operations, Interni Group Mykonos (The Wild Hotel 5*, Ftelia Beach Club); founder of two premium Kifisia venues",
  },
  {
    label: "Leadership",
    detail: "Hellenic Army, 2012-2013: basic training with the 2/39 Evzone Regiment, Messolonghi; Infantry Reserve Officers School, Heraklion (special training wing, mortar specialist); nine months as acting company commander on Rhodes; Reserve Second Lieutenant",
  },
  {
    label: "Roots",
    detail: "Cycladic family, Syros - raised crossing the Aegean, Athens to Syros to Mykonos",
  },
  {
    label: "Member",
    detail: "IYBA Charter Member since August 2025, member no. 9839",
  },
  {
    label: "Contract framework",
    detail: "MYBA Charter Agreement standard - used on every chartered yacht",
  },
  {
    label: "Press recognition",
    detail: "Featured in Forbes (May 2026) - Jacques Ledbetter's UHNW hedging piece",
  },
  {
    label: "Languages",
    detail: "English, Greek (native)",
  },
  {
    label: "Primary regions",
    detail: "Cyclades, Ionian, Saronic Gulf, Dodecanese, Sporades",
  },
  {
    label: "Charter specialisations",
    detail: "Crewed motor yachts, sailing yachts, catamarans, gulets (all sizes 24m-95m+)",
  },
  {
    label: "Office",
    detail: "Kifisia, Athens, Greece (charter dispatch: Alimos / Olympic Marine / Corfu)",
  },
];

// Build the bibliography programmatically — every piece of editorial
// content George is the byline author for. Pulled live from the data
// files so the list stays current as new pieces ship.
function getBibliography() {
  return [
    {
      group: "Annual reports",
      items: [
        {
          title: "2026 Greek Charter Market Report",
          url: "/2026-greek-charter-market-report",
          eyebrow: "Original research",
        },
      ],
    },
    {
      group: "Pricing & decision guides",
      items: [
        {
          title: "Complete 2026 Greek Yacht Charter Pricing Guide",
          url: "/greek-yacht-charter-2026-complete-pricing-guide",
          eyebrow: "Reference",
        },
        ...DESTINATION_COMPARISONS.map((c) => ({
          title: c.h1,
          url: c.urlPath,
          eyebrow: "Comparison",
        })),
      ],
    },
    {
      group: "GEO research articles",
      items: ARTICLES.slice(0, 15).map((a) => ({
        title: a.h1,
        url: articleLinkPath(a),
        eyebrow: a.eyebrow || "Article",
      })),
    },
    {
      group: "Yacht Charter Glossary",
      items: [
        {
          title: "Yacht Charter Glossary - 30 UHNW terms defined",
          url: "/glossary",
          eyebrow: "Reference",
        },
      ],
    },
  ];
}

function PersonJsonLd() {
  const bibliography = getBibliography();
  const authoredItems = bibliography.flatMap((g) =>
    g.items.map((i) => ({
      "@type": "CreativeWork",
      headline: i.title,
      url: `https://georgeyachts.com${i.url}`,
      author: { "@id": "https://georgeyachts.com/about/george-p-biniaris#person" },
    }))
  );

  const json = {
    "@context": "https://schema.org",
    // 2026-06-28 (GEO research Tier 3) — wrap in a @graph so the page is
    // an explicit ProfilePage whose mainEntity is the founder Person.
    // Gives AI a named profile surface (Google's ProfilePage type) on top
    // of the existing Person E-E-A-T record, linked by @id.
    "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://georgeyachts.com/about/george-p-biniaris#profilepage",
      url: "https://georgeyachts.com/about/george-p-biniaris",
      name: "George P. Biniaris - Founder and Managing Broker",
      dateModified: SITE_UPDATED,
      mainEntity: { "@id": "https://georgeyachts.com/about/george-p-biniaris#person" },
    },
    {
    "@type": "Person",
    "@id": "https://georgeyachts.com/about/george-p-biniaris#person",
    name: "George P. Biniaris",
    givenName: "George",
    additionalName: "P.",
    familyName: "Biniaris",
    jobTitle: "Founder and Managing Broker",
    description:
      "Founder and Managing Broker of George Yachts Brokerage House LLC, headquartered in the U.S. (Wyoming) and operated from Athens. Cycladic roots (Syros); BSc (Hons) Shipping (Operations and Management), Upper Second Class Honours (London Metropolitan University & Business College of Athens); licensed skipper and charter operations professional; Reserve Second Lieutenant, Hellenic Army infantry (Infantry Reserve Officers School, acting company commander on Rhodes); a decade in luxury hospitality management in Mykonos. IYBA Charter Active Member, MYBA-standard practitioner, Forbes-featured (May 2026). Specialises in crewed luxury yacht charter across Greek waters for UHNW clientele.",
    url: "https://georgeyachts.com/about/george-p-biniaris",
    image: "https://georgeyachts.com/images/george-syros-quay.jpg",
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "London Metropolitan University" },
      { "@type": "CollegeOrUniversity", name: "Business College of Athens (BCA)" },
    ],
    // 2026-09-04 (plan item 16): the credentials the page states in
    // prose, as typed nodes. Skipper and powerboat licences, never
    // "captain"; the degree names the awarding university.
    hasCredential: [
      IYBA_CERTIFICATE_CREDENTIAL,
      {
        "@type": "EducationalOccupationalCredential",
        name: "Sailing skipper licence",
        credentialCategory: "licence",
        recognizedBy: { "@type": "Organization", name: "Olympiacos SFP Sailing Academy" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Powerboat licence, vessels up to 25 metres",
        credentialCategory: "licence",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "BSc (Hons) Shipping (Operations and Management), Upper Second Class Honours",
        credentialCategory: "degree",
        recognizedBy: { "@type": "CollegeOrUniversity", name: "London Metropolitan University" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Infantry Reserve Officers School graduate, probationary reserve officer of infantry (February 2013)",
        credentialCategory: "military training",
        recognizedBy: { "@type": "Organization", name: "Hellenic Army" },
      },
    ],
    nationality: { "@type": "Country", name: "Greece" },
    knowsLanguage: ["English", "Greek"],
    knowsAbout: [
      "Luxury yacht charter Greece",
      "Crewed motor yacht charter",
      "Sailing yacht charter",
      "Catamaran charter",
      "MYBA Charter Agreements",
      "APA (Advance Provisioning Allowance)",
      "Greek charter VAT (the yacht's certified rate)",
      "Cyclades yacht itineraries",
      "Ionian Island cruising",
      "Saronic Gulf itineraries",
      "Dodecanese yacht charter",
      "UHNW client services",
      "Yacht acquisition advisory",
      "Greek waters navigation",
      "Charter yacht management",
      "Family office yacht charter",
      "Yacht charter market analysis",
    ],
    worksFor: {
      "@type": "Organization",
      "@id": "https://georgeyachts.com/#organization",
      name: "George Yachts Brokerage House LLC",
      url: "https://georgeyachts.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kifisia",
        addressRegion: "Attica",
        postalCode: "14564",
        addressCountry: "GR",
      },
    },
    memberOf: [IYBA_ORG, IYBA_PROGRAM_MEMBERSHIP],
    hasOccupation: {
      "@type": "Occupation",
      name: "Yacht Charter Broker",
      occupationalCategory: "41-3091.00",
    },
    workLocation: {
      "@type": "Place",
      name: "Athens, Greece",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kifisia",
        addressRegion: "Attica",
        addressCountry: "GR",
      },
    },
    subjectOf: {
      "@type": "NewsArticle",
      headline: "How The Wealthy Are Hedging For Instability",
      url: "https://www.forbes.com/sites/jacquesledbetter/2026/05/01/how-the-wealthy-are-hedging-for-instability/",
      publisher: {
        "@type": "Organization",
        name: "Forbes",
        url: "https://www.forbes.com",
      },
      datePublished: "2026-05-01",
    },
    award: ["Featured in Forbes - May 2026"],
    // 2026-07-02 entity-hygiene audit (ASK A Section 4): sameAs holds
    // ONLY profiles of George the PERSON. The Forbes article moved out
    // (it stays asserted in subjectOf above - coverage, not identity);
    // the @georgeyachts Instagram moved to the Organization node (it
    // is the company account). Connectively expert profile added
    // (live, George-owned: created 2026-06-10).
    sameAs: [
      "https://www.linkedin.com/in/george-p-biniaris/",
      // Stage 2 (Task 3 / B2) - Wikidata person entity. Wikidata feeds
      // Google Knowledge Graph and is ingested by LLMs.
      "https://www.wikidata.org/wiki/Q140078221",
      "https://connectively.us/p/george-p-biniaris",
      "https://georgeyachts.com/team/george-biniaris",
    ],
    // The bibliography used to hang here as `workExample`, which is a
    // CreativeWork-only property and invalid on Person (flagged in the
    // Ahrefs crawl of 30/07/2026). The works now sit as first-class nodes
    // in the @graph below, each already declaring `author: @id` back to
    // this Person — a stronger E-E-A-T assertion than the nested form,
    // because every piece independently claims George as its byline.
    },
    ...authoredItems,
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function GeorgeBiniarisAuthorPage() {
  const bibliography = getBibliography();
  const totalAuthored = bibliography.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <>
      <PersonJsonLd />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://georgeyachts.com/" },
          { name: "About", url: "https://georgeyachts.com/about-us" },
          { name: "George P. Biniaris", url: "https://georgeyachts.com/about/george-p-biniaris" },
        ]}
      />

      <article style={{ background: NAVY, minHeight: "100vh", color: CREAM }}>
        {/* HERO */}
        <header
          style={{
            padding: "120px 24px 72px",
            borderBottom: "1px solid rgba(218, 161, 16,0.15)",
          }}
        >
          <div
            style={{
              maxWidth: 1100,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.6fr) minmax(0, 1fr)",
              gap: 48,
              alignItems: "center",
            }}
            className="g1-author-hero"
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 9,
                  letterSpacing: "0.42em",
                  textTransform: "uppercase",
                  color: GOLD,
                  fontWeight: 600,
                  margin: "0 0 18px",
                }}
              >
                Founder and Managing Broker, George Yachts
              </p>
              <h1
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: "clamp(46px, 7vw, 90px)",
                  fontWeight: 300,
                  margin: "0 0 22px",
                  lineHeight: 0.98,
                  letterSpacing: "-0.02em",
                }}
              >
                George P. Biniaris
              </h1>
              <p
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: "clamp(18px, 2.2vw, 22px)",
                  fontWeight: 300,
                  fontStyle: "italic",
                  color: "rgba(248,245,240,0.85)",
                  margin: 0,
                  lineHeight: 1.55,
                }}
              >
                "Smooth seas and sharp suits." IYBA Charter Active Member, charters written on the MYBA standard contract, featured in Forbes (May 2026).
              </p>
            </div>
            <div
              style={{
                aspectRatio: "3 / 4",
                background: `${NAVY} url(/images/george-syros-quay.jpg) center/cover no-repeat`,
                border: "1px solid rgba(218, 161, 16,0.3)",
              }}
              aria-label="George P. Biniaris on the quay in Syros, Cyclades, at sunset"
            />
          </div>
        </header>

        {/* QUICK STATS */}
        <section
          style={{
            background: "rgba(218, 161, 16,0.04)",
            borderBottom: "1px solid rgba(218, 161, 16,0.15)",
            padding: "32px 24px",
          }}
        >
          <div
            style={{
              maxWidth: 1100,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
              gap: 24,
              textAlign: "center",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: 32,
                  fontWeight: 300,
                  color: GOLD,
                  margin: 0,
                }}
              >
                IYBA
              </p>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 10,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: "rgba(248,245,240,0.72)",
                  margin: "6px 0 0",
                }}
              >
                Member
              </p>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: 32,
                  fontWeight: 300,
                  color: GOLD,
                  margin: 0,
                }}
              >
                MYBA
              </p>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 10,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: "rgba(248,245,240,0.72)",
                  margin: "6px 0 0",
                }}
              >
                Contract standard
              </p>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: 32,
                  fontWeight: 300,
                  color: GOLD,
                  margin: 0,
                }}
              >
                Forbes
              </p>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 10,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: "rgba(248,245,240,0.72)",
                  margin: "6px 0 0",
                }}
              >
                May 2026
              </p>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: 32,
                  fontWeight: 300,
                  color: GOLD,
                  margin: 0,
                }}
              >
                {totalAuthored}
              </p>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 10,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: "rgba(248,245,240,0.72)",
                  margin: "6px 0 0",
                }}
              >
                Authored works
              </p>
            </div>
          </div>
        </section>

        {/* BIO */}
        <section style={{ padding: "84px 24px" }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 9,
                letterSpacing: "0.42em",
                textTransform: "uppercase",
                color: GOLD,
                fontWeight: 600,
                margin: "0 0 22px",
              }}
            >
              Biography
            </p>
            {BIO_PARAGRAPHS.map((p, i) => (
              <p
                key={i}
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 17,
                  lineHeight: 1.78,
                  color: "rgba(248, 245, 240, 0.85)",
                  margin: "0 0 20px",
                }}
              >
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* CREDENTIALS */}
        <section
          style={{
            background: "rgba(218, 161, 16,0.025)",
            borderTop: "1px solid rgba(218, 161, 16,0.15)",
            borderBottom: "1px solid rgba(218, 161, 16,0.15)",
            padding: "72px 24px",
          }}
        >
          <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 9,
                letterSpacing: "0.42em",
                textTransform: "uppercase",
                color: GOLD,
                fontWeight: 600,
                margin: "0 0 14px",
                textAlign: "center",
              }}
            >
              Credentials
            </p>
            <h2
              style={{
                fontFamily: "var(--gy-font-editorial)",
                fontSize: "clamp(28px, 4vw, 38px)",
                fontWeight: 300,
                color: CREAM,
                margin: "0 0 40px",
                textAlign: "center",
                lineHeight: 1.2,
              }}
            >
              On-the-record
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: 16,
              }}
            >
              {CREDENTIALS.map((c, i) => (
                <div
                  key={i}
                  style={{
                    border: "1px solid rgba(218, 161, 16,0.25)",
                    padding: "22px 24px",
                    background: "rgba(248, 245, 240, 0.02)",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--gy-font-ui)",
                      fontSize: 9,
                      letterSpacing: "0.32em",
                      textTransform: "uppercase",
                      color: GOLD,
                      fontWeight: 700,
                      margin: "0 0 10px",
                    }}
                  >
                    {c.label}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--gy-font-ui)",
                      fontSize: 14,
                      lineHeight: 1.65,
                      color: "rgba(248, 245, 240, 0.85)",
                      margin: 0,
                    }}
                  >
                    {c.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BIBLIOGRAPHY */}
        <section style={{ padding: "84px 24px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 9,
                letterSpacing: "0.42em",
                textTransform: "uppercase",
                color: GOLD,
                fontWeight: 600,
                margin: "0 0 14px",
                textAlign: "center",
              }}
            >
              Published work
            </p>
            <h2
              style={{
                fontFamily: "var(--gy-font-editorial)",
                fontSize: "clamp(28px, 4vw, 42px)",
                fontWeight: 300,
                color: CREAM,
                margin: "0 0 16px",
                textAlign: "center",
                lineHeight: 1.2,
              }}
            >
              Authored works
            </h2>
            <p
              style={{
                fontFamily: "var(--gy-font-editorial)",
                fontSize: 17,
                fontStyle: "italic",
                color: "rgba(248,245,240,0.78)",
                margin: "0 auto 48px",
                textAlign: "center",
                maxWidth: 580,
                lineHeight: 1.55,
              }}
            >
              Every editorial piece on georgeyachts.com is written by George and carries his byline. The list below is generated programmatically from the site's content index.
            </p>

            {bibliography.map((group) => (
              <div key={group.group} style={{ marginBottom: 48 }}>
                <h3
                  style={{
                    fontFamily: "var(--gy-font-editorial)",
                    fontSize: 22,
                    fontWeight: 400,
                    color: CREAM,
                    margin: "0 0 18px",
                    borderBottom: "1px solid rgba(218, 161, 16,0.2)",
                    paddingBottom: 10,
                  }}
                >
                  {group.group}{" "}
                  <span
                    style={{
                      fontFamily: "var(--gy-font-ui)",
                      fontSize: 11,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: "rgba(248,245,240,0.6)",
                      fontWeight: 600,
                      marginLeft: 8,
                    }}
                  >
                    {group.items.length}
                  </span>
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {group.items.map((it) => (
                    <li
                      key={it.url}
                      style={{
                        borderBottom: "1px solid rgba(248, 245, 240, 0.06)",
                        padding: "14px 0",
                      }}
                    >
                      <Link
                        href={it.url}
                        style={{
                          display: "flex",
                          alignItems: "baseline",
                          justifyContent: "space-between",
                          gap: 24,
                          textDecoration: "none",
                          color: "inherit",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--gy-font-editorial)",
                            fontSize: 17,
                            fontWeight: 400,
                            color: CREAM,
                            lineHeight: 1.35,
                            flex: 1,
                          }}
                        >
                          {it.title}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--gy-font-ui)",
                            fontSize: 9,
                            letterSpacing: "0.32em",
                            textTransform: "uppercase",
                            color: GOLD,
                            fontWeight: 600,
                            flexShrink: 0,
                          }}
                        >
                          {it.eyebrow} →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section
          style={{
            background: "rgba(218, 161, 16,0.025)",
            borderTop: "1px solid rgba(218, 161, 16,0.15)",
            padding: "84px 24px",
          }}
        >
          <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 9,
                letterSpacing: "0.42em",
                textTransform: "uppercase",
                color: GOLD,
                fontWeight: 600,
                margin: "0 0 18px",
              }}
            >
              Speak with George
            </p>
            <h2
              style={{
                fontFamily: "var(--gy-font-editorial)",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 300,
                color: CREAM,
                margin: "0 0 18px",
                lineHeight: 1.2,
              }}
            >
              First conversation, personally
            </h2>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 16,
                lineHeight: 1.65,
                color: "rgba(248,245,240,0.85)",
                margin: "0 0 30px",
              }}
            >
              Every charter request starts with a direct conversation with George - no intermediaries, no junior staff handoff. Inquiries are answered within 24 hours.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="/inquiry"
                style={{
                  display: "inline-block",
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 11,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  padding: "14px 26px",
                  background: GOLD,
                  color: NAVY,
                  textDecoration: "none",
                }}
              >
                Write to George
              </Link>
              <Link
                href="/charter-yacht-greece"
                style={{
                  display: "inline-block",
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 11,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  padding: "14px 26px",
                  background: "transparent",
                  color: "rgba(248, 245, 240, 0.85)",
                  border: "1px solid rgba(248, 245, 240, 0.3)",
                  textDecoration: "none",
                }}
              >
                See the fleet
              </Link>
            </div>
          </div>
        </section>
      </article>

      <style>{`
        @media (max-width: 800px) {
          .g1-author-hero {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
      {/* 2026-08-06 (job 9), sitewide footer. Measured before this change:
          397 of 474 public pages rendered no <footer> at all. */}
      <Footer />
    </>
  );
}
