// /crewed-yacht-charter-greece — the exact-match head page for
// "crewed yacht charter greece" (ASK A Move 3a, 2026-07-02).
//
// Before this page existed the site sat at position 69 on the term
// with no URL targeting it in H1/title. Guide-plus-fleet format:
// editorial depth + the live Motor Yacht Fleet (full crew), real Charter
// Index 2026 numbers, the real VAT rates, per-person math, and the
// "weekly charter, Saturday to Saturday" intent as a section (GSC
// shows ~1 impression for that exact phrase, so it is a section
// here, never its own URL).
//
// GEO formatting rules applied (MEMO-1-geo-citations.md): visible
// HTML tables (not only JSON-LD), self-contained 120-180 word
// sections under descriptive headings, quotable first-person George
// lines, dated cost section. Every figure comes from
// lib/charterIndex2026.js, lib/fleetCount.js, lib/reviewsData.js or
// Sanity - nothing invented.

import React from "react";
import Link from "next/link";
import { FLEET_COUNT, FLEET_COMPOSITION, CATAMARAN_COUNT, VIDEO_COUNT } from "@/lib/fleetCount";
import { sanityClient } from "@/lib/sanity";
import { CHARTER_INDEX_2026 } from "@/lib/charterIndex2026";
import { REVIEWS, initials } from "@/lib/reviewsData";
import { extractPriceRange, yachtOfferSchema, sortYachtsByPrice } from "@/lib/pricing";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/app/components/BreadcrumbSchema";
import BrowseSeoCategories from "@/app/components/seo/BrowseSeoCategories";
import BriefGeorgeBanner from "@/app/components/BriefGeorgeBanner";
import ViewTransitionLink from "@/app/components/ViewTransitionLink";
import FirstAccessBand from "@/app/components/FirstAccessBand";
import QuickAnswerBlock from "@/app/components/QuickAnswerBlock";
import LastUpdated from "@/app/components/seo/LastUpdated";
import { LAST_REFRESH } from "@/lib/contentFreshness";

export const revalidate = 3600;

const CANONICAL = "https://georgeyachts.com/crewed-yacht-charter-greece";

export const metadata = {
  title: `Crewed Yacht Charter Greece: Rates & Fleet`,
  description:
    `Crewed yacht charter in Greece with full professional crew: weekly rates by yacht type and region, the real VAT rates, and the curated Motor Yacht Fleet.`,
  alternates: { canonical: CANONICAL },
  openGraph: {
      type: "website",
    title: "Crewed Yacht Charter Greece | George Yachts",
    description:
      "Full-crew yacht charter in Greek waters: weekly rates, the real VAT rates, and the curated Motor Yacht Fleet. Personal broker service by George P. Biniaris.",
    url: CANONICAL,
    images: [
      `/api/og?title=${encodeURIComponent("Crewed Yacht Charter Greece")}&eyebrow=${encodeURIComponent("Full Crew · Weekly")}`,
    ],
      siteName: "George Yachts Brokerage House",
      locale: "en_US",
  },
};

// Motor Yacht Fleet = the crewed side of the brokerage (full crew).
const CREWED_FLEET_QUERY = `*[_type == "yacht" && fleetTier in ["private", "both"]] | order(weeklyRatePrice desc) {
  _id,
  "slug": slug.current,
  name,
  length,
  sleeps,
  cabins,
  crew,
  weeklyRatePrice,
  cruisingRegion,
  "imageUrl": images[0].asset->url
}`;

const GOLD = "#DAA110";
const NAVY = "#0D1B2A";
const CREAM = "#F8F5F0";

// The FAQ copy lives in one place so the visible HTML and the
// FAQPage JSON-LD can never drift apart.
const FAQS = [
  // 2026-08-06 (job 19) — "what is a crewed yacht charter" and its
  // "crewed luxury yacht charter" variant carry 182 impressions over the last
  // 90 days and were being answered only by /glossary/crewed-charter at
  // position 45.6. The definition belongs on the money page too. First
  // position in the list because it is the entry question of the whole topic.
  // 2026-08-07 (AI offensive) — the page that should own "who do I charter a
  // crewed yacht from in Greece" never answered it. Perplexity already puts
  // George Yachts first for "best boutique broker for a weekly fully crewed
  // charter" and first for the power-catamaran version, and the reasons it
  // gives are always the same shape: published rates, plain-language APA and
  // VAT, and independence from the hulls. That belongs at the top of the
  // house's main crewed page, not only on the type pages.
  {
    q: "Who should I charter a crewed yacht from in Greece?",
    a: "The first question is not who they are, it is what they are carrying. A broker with a boat to fill will fill it; a broker with a week to get right has only your week to get right. There is no hull here we are under pressure to place, so the yacht we put in front of you is the one that fits your group, your dates and your budget, and nothing else. The rest is checkable and you should check it: IYBA Charter Active Member, listed in their public directory. MYBA-standard contracts, with base fee, APA, the yacht's certified VAT rate and the gratuity range written down before you sign anything. George Yachts Brokerage House LLC, a Wyoming company operating out of Athens, both on public record. Quoted in Forbes in May 2026. We work Greek waters only, weekly and fully crewed, starting on whichever day suits you rather than the Saturday the market defaults to, and the same person answers you from first enquiry to the morning you disembark. What we are not is an old house: this one was founded in 2026. If decades of trading history is your first filter, several Athens brokerages have that and we do not.",
  },
  {
    q: "What is a crewed yacht charter?",
    a: "A crewed yacht charter is a private yacht taken for a week or more with her professional crew already aboard, so nobody in your party navigates, cooks, or cleans. At minimum that means a captain; from roughly 20 metres up it means a captain, a chef and a hostess, and on larger yachts a full brigade of stewardesses, deckhands and an engineer. You are chartering the yacht and her people together, not renting a boat. The practical difference from a bareboat is that no licence is required of you, the itinerary is proposed each morning against the real wind, and the week is planned around what you want rather than what you can handle.",
  },
  {
    q: "How much does a crewed yacht charter in Greece cost?",
    a: "Per the George Yachts Greek Charter Index, which is built from the rate cards of the yachts we actually represent: a crewed sailing catamaran runs EUR 17,000 to 22,000 per week net base at 12 to 16m and EUR 54,900 to 90,000 at 23 to 24m; a crewed power catamaran EUR 21,000 to 90,000 across the same span; motor yachts EUR 17,500 to 47,500 at 18 to 25 m, EUR 35,900 to 75,000 at 26 to 31m and EUR 59,900 to 150,000 at 35 to 40m; and the two yachts above 50m EUR 162,500 to 235,000. Add VAT at the yacht's certified rate, in practice 5.2% to 12% (statutory ceiling 13%, and 24% on short or bareboat charters), and an APA of 20 to 40% by yacht type for fuel, food and berthing.",
  },
  {
    q: "What is included in the base charter rate?",
    a: "The yacht and her full professional crew. Running costs of your week (fuel, provisioning, berthing fees) are paid from the APA, the Advance Provisioning Allowance, 20 to 40% of the base rate depending on the yacht, settled transparently at the end of the charter. VAT is charged on top of the base rate.",
  },
  {
    q: "What VAT applies to a crewed charter in Greece in 2026?",
    a: "The statutory rates are 13% for the standard commercial crewed charter longer than 48 hours (every weekly charter) and 24% for short, static or bareboat arrangements. In practice most yachts are invoiced below that ceiling: certification-based reductions produce the 5.2%, 6.5%, 7.8% and 12% figures you see on 2026 rate sheets, and the exact rate for each yacht is stated in your written quote.",
  },
  {
    q: "How far ahead should I book?",
    a: "Typical booking lead time for peak July to August weeks is 6 to 12 months, and premium 40m-plus yachts often commit a year or more ahead. If your dates are fixed to school-holiday August, treat any available premium yacht as a same-week decision.",
  },
  {
    q: "What does 'Saturday to Saturday' mean?",
    a: "It is the Greek market's turnover convention: most yachts change guests on a Saturday, so the default week runs Saturday afternoon to the following Saturday morning. It is the rhythm the fleet, the marinas and the crews are built around, which is why a Saturday week is the easiest one to place. It is not a rule we impose: we will start your week on any day that suits your flights, and the only thing that matters fiscally is the length, because a commercial crewed charter running beyond 48 hours qualifies for the reduced VAT treatment, statutory 13% instead of 24%, and in practice 5.2% to 12% on certified yachts.",
  },
  {
    q: "What is the difference between crewed, skippered and bareboat?",
    // 2026-08-21 (section 5). The question stays: it is a real search and
    // people deserve the answer. What went is the part that read as a menu.
    // The old answer ended "the Catamaran Fleet is skippered", which offered
    // the arrangement George has taken off the site. It now answers the
    // question and says plainly which of the three this house writes.
    a: "Three different holidays. Crewed means the yacht arrives with her professional crew already aboard, captain, chef and service, and nobody in your party navigates or cooks. Skippered means a captain and nothing else. Bareboat means you hold the licence and sail her yourself. This house writes crewed weeks only, in both fleets: the Motor Yacht Fleet with a full crew, the Catamaran Fleet with a crew of two to four. If you want the other two, a Greek bareboat operator is the right call and we will say so rather than sell you a week that does not fit.",
  },
  {
    q: "Can we charter with more than 12 guests?",
    a: "Greek commercial regulations cap most charter yachts at 12 guests under way. Larger groups are handled legally with the right vessel class or a multi-yacht arrangement. George has written a complete guide on how groups of 14 and more do it.",
  },
  // 2026-07-14 - Brand Radar "queries we missed" (Gemini AI scan): pet
  // friendly / broker that knows local captains / diving friendly had no
  // answer anywhere on the site. Honest, per-yacht answers only.
  {
    q: "Are Greek yacht charters pet friendly?",
    a: "Some yachts in this house welcome pets and some owners decline them; it is always the owner's policy, never a blanket rule. Tell me at the first conversation that a dog is coming and I shortlist only pet-friendly hulls, so the question never becomes a problem. Expect practical conditions such as a cleaning provision in the contract, and note that beaches and archaeological sites ashore have their own rules.",
  },
  {
    q: "Do you actually know the captains and crews personally?",
    a: "Yes, and it is the quiet advantage of working with an Athens-based broker rather than a call centre. I live where this fleet is based, I meet captains and crews across a season, and when I match a family to a yacht I am matching them to people I can call by first name. When something needs solving mid-charter, that phone call is answered.",
  },
  {
    q: "Can we scuba dive or snorkel during a crewed charter?",
    a: "Snorkelling, yes, everywhere: most yachts carry masks and fins and Greek water needs no persuasion. Scuba is arranged properly or not at all: certified guests dive through licensed local dive centres along the route, either rendezvous-style at anchor or ashore, and the itinerary is planned around the dive stops. Tell me certification levels at the brief and the crew builds the days accordingly.",
  },
  // 2026-07-14 (β) - Brand Radar missed queries: "yacht charter Greece
  // chef onboard premium" / "fishing charter yacht Greece Aegean".
  {
    q: "Do crewed charters in Greece include a private chef?",
    a: "On fully crewed yachts, yes: a dedicated chef cooks every meal aboard to your preference sheet, provisioning fresh in each port along the route. Dietary briefs are normal work, not special requests. On the smaller yachts the crew is two or three and the cooking is done by a cook rather than a dedicated chef. I will tell you plainly which yachts carry a true chef and which do not, because the difference shows three times a day.",
  },
  {
    q: "Can we fish during a crewed yacht charter in the Aegean?",
    a: "Casually, yes: many yachts carry light tackle and trolling a line between islands is a Greek summer tradition, always at the captain's discretion and within Greek recreational rules. Serious sport fishing is a different craft with different boats; if that is the heart of your trip, say so at the brief and I will tell you honestly whether a dedicated day on a local sport-fishing boat serves you better than the charter yacht itself.",
  },
  {
    q: "Where do crewed charters start?",
    a: "Most of the crewed fleet is based around Athens, which is why the Saronic Gulf and the Ionian are the best-value starting waters: little or no repositioning cost. Embarkation from other islands is arranged with a repositioning fee that George quotes up front.",
  },
  // 2026-08-01 SD-2 (2027 sweep): the top money page had no 2027 answer at
  // the exact moment the 2026 season closes and 2027 buyers start shopping.
  {
    q: "Can we book a crewed yacht charter in Greece for 2027 now?",
    a: "Yes, and the timing is on your side: the 2027 calendars are open, owners publish their 2027 rate cards through the autumn, and the best crewed yachts commit their July and August 2027 weeks by late winter. Reserving early buys first pick of yacht and week, and George holds your preferred week while the rate card settles. The 2027 season calendar keeps the current picture.",
  },
  // 2026-09-04 (US first): the question American guests put to AI assistants,
  // word for word in Search Console ("best platforms to charter a luxury
  // crewed catamaran in greece for a week?"), landing on four of our pages at
  // positions 4 to 10 with no page answering it directly. This one does.
  {
    q: "What is the best platform to charter a luxury crewed catamaran in Greece for a week?",
    a: "A crewed week is not a platform purchase. The listing sites show the same yachts at the same owner rate cards; what changes the week is the broker who knows which crew is aboard this season and which yacht suits your party. George Yachts is a boutique IYBA-member brokerage house, US-headquartered (George Yachts Brokerage House LLC, Wyoming) and run from Athens, that places crewed sailing and power catamarans across Greek waters at one price per yacht per week with no fee to the guest. Every charter this house closed this season was booked by American guests. Send the dates and the party, and George answers with named yachts within two hours in season.",
  },
  // 2026-09-06 (plan item 15). The Sunday LLM scan: Google's AI answers
  // every "crewed yacht charter greece" prompt with a rival's step-by-step
  // booking page. The sequence, in one answer.
  {
    q: "How does booking a crewed yacht charter in Greece work, step by step?",
    a: "Six steps. One, the brief: dates, party, budget and what the week is for, by the form on this site or WhatsApp. Two, the shortlist: within two hours in season, three to six named yachts with deck plans and the current rate card, priced from the Greek Charter Index at one price per yacht per week, availability confirmed with each owner. Three, the contract: a MYBA-standard agreement with George Yachts Brokerage House LLC, with base rate, APA, Greek VAT at the certified rate and gratuity guidance itemised before signature; deposit and balance follow the schedule in the contract. Four, The Cabin: a private guest portal where the preference sheets live and the crew reads them before you board. Five, the itinerary: drafted by George around the forecast and the anchorages, agreed with the captain, who has the last word at sea. Six, boarding at Alimos, Lefkada or Corfu on the day that suits your flights, with George on the phone for the whole week.",
  },
  // 2026-09-17 (GEO sprint, hubs): the exact prompts the AI engines answer
  // with other houses, answered here in those words.
  {
    q: "How do I choose between crewed yacht charter companies in Greece?",
    a: "Ask three things of any company, this one included. Who holds the yacht: a central agent represents the owner and lists the yacht, a retail broker represents you and can place you on any yacht in Greece, and a platform lists whatever it is sent. What contract you sign: it should be the MYBA form, with the yacht's certified VAT rate written in. And who will answer the phone in August: a named person who has been aboard the yacht, or a desk. This house is a retail broker, an IYBA Charter Active member contracting through a Wyoming company, and the person who answers is the broker, not a desk. The credentials page sets out how to verify all of that before we speak.",
  },
  {
    q: "What does a yacht charter in Greece with crew cost per week?",
    a: "Per yacht per week, from EUR 17,000 base for a 15 metre crewed sailing catamaran and EUR 17,500 for an 18 to 21 metre crewed motor yacht, to EUR 235,000 for a 50 metre motor yacht with nine crew, on the Greek Charter Index 2026. Add APA of 20 to 30 per cent on catamarans or 30 to 40 on motor yachts, Greek VAT at the yacht's certified rate of 5.2 to 12 per cent, with the gratuity of 10 to 15 per cent of base separate and at your discretion: all in, with APA and VAT, roughly 1.25 to 1.5 times the base fee before the gratuity. Never a price by the head.",
  },
  {
    q: "Is a crewed sailboat charter in Greece available, or only catamarans and motor yachts?",
    a: "Available: six crewed sailing monohulls of 24 to 31 metres are quoted through this house at EUR 24,000 to 55,000 a week net base, each with a captain and a chef aboard and a crew of three or four, and MELITI, a 26 metre Garcia 86 for six, carries a crew of four. They are held apart from the fleet count because they sail a different week: more miles under canvas, fewer cabins, the Ionian thermal in the afternoon. The sailing yacht charter page has each of them by name.",
  },
];

function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    // 2026-09-04 (plan item 13): the quick answer and key facts are
    // declared speakable so engines lift them as the page's answer.
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".gy-qa-text", ".gy-key-facts"],
    },
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function serviceSchema(yachts) {
  const ranges = yachts
    .map((y) => extractPriceRange(y.weeklyRatePrice))
    .filter((r) => r.low);
  const low = ranges.length ? Math.min(...ranges.map((r) => r.low)) : 13000;
  const high = ranges.length ? Math.max(...ranges.map((r) => r.high)) : 350000;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Crewed Yacht Charter Greece",
    serviceType: "Crewed Yacht Charter",
    description:
      "Fully crewed luxury yacht charter in Greek waters - captain, chef and service crew. Weekly charters across the Cyclades, Ionian, Saronic Gulf, Sporades and Dodecanese, brokered personally by George P. Biniaris (IYBA member, MYBA-standard contracts).",
    provider: {
      "@type": "Organization",
      "@id": "https://georgeyachts.com/#organization",
      name: "George Yachts Brokerage House LLC",
      url: "https://georgeyachts.com",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Cyclades, Greece" },
      { "@type": "AdministrativeArea", name: "Ionian Islands, Greece" },
      { "@type": "AdministrativeArea", name: "Saronic Gulf, Greece" },
      { "@type": "AdministrativeArea", name: "Sporades, Greece" },
      { "@type": "AdministrativeArea", name: "Dodecanese, Greece" },
    ],
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: low,
      highPrice: high,
      offerCount: yachts.length || FLEET_COUNT,
      availability: "https://schema.org/InStock",
    },
    url: CANONICAL,
  };
}

function fleetListSchema(yachts) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "George Yachts Motor Yacht Fleet - crewed yachts in Greece",
    numberOfItems: yachts.length,
    // 2026-08-06 — see the note on the same list in /charter-yacht-greece:
    // a Product without offers, a review or an aggregateRating is invisible
    // to Google rich results. Real rate, as an AggregateOffer band.
    itemListElement: yachts
      .slice(0, 12)
      .map((y) => ({ y, url: `https://georgeyachts.com/yachts/${y.slug}` }))
      .map(({ y, url }) => ({ y, url, offers: yachtOfferSchema(y, url) }))
      .filter(({ offers }) => offers)
      .map(({ y, url, offers }, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: y.name || y.slug,
          url,
          image: y.imageUrl,
          category: "Crewed Yacht Charter",
          brand: { "@type": "Brand", name: "George Yachts" },
          offers,
        },
      })),
  };
}

const eyebrowStyle = {
  fontFamily: "var(--gy-font-ui)",
  fontSize: 10,
  letterSpacing: "0.4em",
  textTransform: "uppercase",
  color: GOLD,
  fontWeight: 600,
  margin: "0 0 14px",
};

const h2Style = {
  fontFamily: "var(--gy-font-editorial)",
  fontSize: "clamp(26px, 3.5vw, 40px)",
  fontWeight: 300,
  color: CREAM,
  margin: "0 0 18px",
  lineHeight: 1.15,
};

const bodyStyle = {
  fontFamily: "var(--gy-font-ui)",
  fontSize: 16,
  lineHeight: 1.75,
  color: "rgba(248, 245, 240, 0.85)",
  margin: "0 0 16px",
};

const thStyle = {
  fontFamily: "var(--gy-font-ui)",
  fontSize: 10,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: GOLD,
  fontWeight: 600,
  textAlign: "left",
  padding: "12px 14px",
  borderBottom: `1px solid rgba(218, 161, 16,0.35)`,
  whiteSpace: "nowrap",
};

const tdStyle = {
  fontFamily: "var(--gy-font-ui)",
  fontSize: 13.5,
  color: "rgba(248, 245, 240, 0.85)",
  padding: "11px 14px",
  borderBottom: "1px solid rgba(248,245,240,0.08)",
  verticalAlign: "top",
};

const goldLink = {
  color: GOLD,
  textDecoration: "none",
  borderBottom: `1px solid rgba(218, 161, 16,0.5)`,
};

export default async function CrewedCharterPage() {
  let yachts = [];
  try {
    yachts = await sanityClient.fetch(CREWED_FLEET_QUERY);
  } catch (error) {
    console.error("Failed to fetch crewed fleet:", error);
  }
  // 2026-12-01, George: lowest weekly rate first (lib/pricing.js).
  yachts = sortYachtsByPrice(yachts);

  const featured = yachts.filter((y) => y.imageUrl).slice(0, 9);
  const crewedReviews = REVIEWS.slice(0, 2);

  return (
    <div style={{ minHeight: "100vh", background: NAVY, color: CREAM, fontFamily: "var(--gy-font-ui)" }}>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://georgeyachts.com" },
          { name: "Crewed Yacht Charter Greece", url: CANONICAL },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(yachts)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(fleetListSchema(yachts)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }} />

      {/* HERO - text-first editorial (fast LCP, no video on this page) */}
      {/* padding-top comes from .gy-hero-lead, so the three sides below are
          longhand on purpose: a `padding` shorthand here is an inline style
          and would beat the stylesheet, which is exactly how the masthead
          ended up sitting on the h1 in the first place. */}
      <header
        className="gy-hero-lead"
        style={{ paddingLeft: 24, paddingRight: 24, paddingBottom: 64, borderBottom: "1px solid rgba(218, 161, 16,0.15)" }}
      >
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <p style={eyebrowStyle}>Full Crew · Exclusively Greek Waters</p>
          <h1
            style={{
              fontFamily: "var(--gy-font-editorial)",
              fontSize: "clamp(40px, 6.5vw, 82px)",
              fontWeight: 300,
              margin: "0 0 22px",
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
            }}
          >
            Crewed Yacht Charter in Greece
          </h1>
          <p
            style={{
              fontFamily: "var(--gy-font-editorial)",
              fontSize: "clamp(17px, 2vw, 21px)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "rgba(248,245,240,0.85)",
              margin: 0,
              lineHeight: 1.55,
            }}
          >
            A yacht with her own captain, chef and crew, a week that moves with
            the light, and one broker who answers personally. This is the
            charter Greece does best, and the one George does exclusively.
          </p>
          <LastUpdated date={LAST_REFRESH.STATIC} />
        </div>
      </header>

      {/* QUICK ANSWER - the extractable cost answer */}
      <section style={{ padding: "32px 24px 0" }}>
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <QuickAnswerBlock
            close
            question="What is a crewed yacht charter in Greece, and what does a week cost?"
            answer={`A crewed yacht charter means the yacht comes with a full professional crew: captain, chef and service. Per the George Yachts Greek Charter Index, weekly net base rates run EUR 17,000-22,000 for a crewed sailing catamaran of 12-16m and EUR 54,900-90,000 at 23-24m, EUR 21,000-90,000 for a power catamaran, EUR 17,500-47,500 for an 18-25m motor yacht, EUR 35,900-75,000 at 26-31m, EUR 59,900-150,000 at 35-40m, and EUR 162,500-235,000 above 50m. Add VAT at the yacht's certified rate (in practice 5.2-12%; statutory ceiling 13%) and APA of 20-40% by yacht type. George Yachts curates ${FLEET_COUNT} yachts in Greek waters, split between the Catamaran Fleet with a crew of two to four and the Motor Yacht Fleet with a full crew.`}
            keyFacts={[
              // 2026-09-11 (#23): the shape of the list in numbers an engine
              // can lift, from lib/fleetCount.js so it cannot drift.
              `${FLEET_COUNT} crewed yachts on the list: ${CATAMARAN_COUNT} catamarans (${FLEET_COMPOSITION.sailingCat} sailing, ${FLEET_COMPOSITION.powerCat} power) with a crew of two to six, and ${FLEET_COMPOSITION.motor} motor yachts with a crew of two to ten, ELYSIUM more; ${VIDEO_COUNT} of them carry a walkthrough video on their page`,
              "Crew on every yacht: captain, chef, host; deckhand and engineer on the larger motor yachts",
              "Base fee plus APA (20 to 30% sail and catamaran, 30 to 40% motor), VAT at the certified rate, gratuity 10 to 15% of base",
              "Embark Athens (Alimos) for the Cyclades and the Saronic, Lefkada or Corfu for the Ionian; these are the grounds this house works",
              "One price per yacht per week; weeks start on any day",
            ]}
            evidence={{ label: "George Yachts Greek Charter Index", href: "/greek-charter-index-2026" }}
          />
        </div>
      </section>

      {/* WHAT IT IS - self-contained GEO section */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p style={eyebrowStyle}>The Crewed Charter</p>
          <h2 style={h2Style}>The house that sails with you</h2>
          <p style={bodyStyle}>
            On a crewed charter the yacht arrives with her own people: a captain
            who has anchored in these bays his whole life, a chef provisioning
            from island markets, and a crew whose only brief is your week. You
            are a guest, never an operator. Within George&apos;s{" "}
            <Link href="/private-fleet" style={goldLink}>Motor Yacht Fleet</Link>{" "}
            every yacht is fully crewed; the{" "}
            <Link href="/explorer-fleet" style={goldLink}>Catamaran Fleet</Link>{" "}
            is the same week under sail, on a catamaran or a monohull.
          </p>
          <p style={bodyStyle}>
            George Yachts Brokerage House is a boutique brokerage working
            exclusively in Greek waters: an{" "}
            <a href="https://iyba.org/member-directory?filter_keyword=George+Yachts" target="_blank" rel="noopener noreferrer" style={goldLink}>IYBA member</a>,
            MYBA-standard contracts, featured in Forbes in May 2026. One broker,
            not a call centre: you speak with{" "}
            <Link href="/about-us" style={goldLink}>George P. Biniaris</Link>{" "}
            from the first message to the last morning of the charter.
          </p>
          <blockquote
            style={{
              margin: "32px 0 0",
              padding: "0 0 0 22px",
              borderLeft: `1px solid ${GOLD}`,
              fontFamily: "var(--gy-font-editorial)",
              fontSize: 19,
              fontStyle: "italic",
              lineHeight: 1.6,
              color: "rgba(248, 245, 240, 0.92)",
            }}
          >
            &ldquo;A crewed week in Greece is the only holiday I know where the
            house moves and the world stands still. My work is simple: match
            you to the one yacht, out of {FLEET_COUNT}, that will feel like
            yours by the second morning.&rdquo;
            <footer
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 11,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: GOLD,
                marginTop: 14,
                fontStyle: "normal",
              }}
            >
              George P. Biniaris, Founder and Managing Broker
            </footer>
          </blockquote>
        </div>
      </section>

      {/* COST 2026 - dated section, visible table from the Index */}
      <section
        style={{
          background: "rgba(218, 161, 16,0.025)",
          borderTop: "1px solid rgba(218, 161, 16,0.15)",
          borderBottom: "1px solid rgba(218, 161, 16,0.15)",
          padding: "72px 24px",
        }}
      >
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <p style={{ ...eyebrowStyle, textAlign: "center" }}>Rates · {CHARTER_INDEX_2026.edition}</p>
          <h2 style={{ ...h2Style, textAlign: "center" }}>
            What a crewed week costs
          </h2>
          <p style={{ ...bodyStyle, maxWidth: 720, margin: "0 auto 36px", textAlign: "center" }}>
            The figures below are George&apos;s own compiled market data, the{" "}
            <Link href="/greek-charter-index-2026" style={goldLink}>
              Greek Charter Index
            </Link>
            . All prices are net base charter fee per week in EUR, excluding
            VAT and APA. &ldquo;(est.)&rdquo; marks extrapolated figures.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 640 }}>
              <caption style={{ captionSide: "bottom", fontFamily: "var(--gy-font-ui)", fontSize: 11, color: "rgba(248,245,240,0.5)", padding: "12px 0 0", textAlign: "left" }}>
                {CHARTER_INDEX_2026.summaryTable.caption}
              </caption>
              <thead>
                <tr>
                  {CHARTER_INDEX_2026.summaryTable.columns.map((c) => (
                    <th key={c} style={thStyle}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CHARTER_INDEX_2026.summaryTable.rows.map((row, i) => (
                  <tr key={i}>
                    {row.cells.map((cell, j) => (
                      <td key={j} className="gy-tnum" style={{ ...tdStyle, whiteSpace: j === 0 ? "normal" : "nowrap" }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ ...bodyStyle, maxWidth: 720, margin: "32px auto 0" }}>
            On top of the base rate come two things, both transparent:{" "}
            <strong style={{ color: CREAM, fontWeight: 600 }}>
              VAT at the yacht&apos;s certified rate
            </strong>
            , in practice 5.2% to 12% for most weekly crewed charters,
            statutory cap 13% (
            <Link href="/greek-yacht-charter-vat-explained-2026" style={goldLink}>
              the 2026 VAT rules explained
            </Link>
            , short or bareboat arrangements start from 24%), and the{" "}
            <Link href="/advance-provisioning-allowance-apa-greek-yacht-charter-explained" style={goldLink}>
              APA
            </Link>{" "}
            of 20 to 40% by yacht type, covering fuel, provisioning and berthing.{" "}
            <Link href="/whats-included-in-greek-yacht-charter-complete-2026-guide" style={goldLink}>
              What is included, in full
            </Link>
            .
          </p>
          <p style={{ ...bodyStyle, maxWidth: 720, margin: "16px auto 0" }}>
            The headline number is the whole week, and it is the number worth
            comparing. A crewed sailing catamaran for up to 12 guests runs EUR
            20,000 to 40,000 in Cyclades peak season and EUR 15,000 to 30,000
            in the Ionian, before VAT and APA. What moves it is the yacht, the
            season and how many crew she carries, not how the group later
            chooses to split it. George quotes the base fee, the yacht's
            certified VAT rate, the APA and the gratuity range separately and
            in writing, before you commit.
          </p>
        </div>
      </section>

      {/* TESTIMONIAL (2026-07-08) - verbatim from the 5-star Google review
          by a US luxury travel advisor (2026-07-07, week-long crewed
          catamaran, family of six). Real first-hand words on the money
          page: E-E-A-T for Google, quotable proof for AI engines. */}
      <section style={{ padding: "72px 24px 0" }} aria-label="Client review">
        <figure style={{ maxWidth: 720, margin: "0 auto", padding: "36px 32px", border: "1px solid rgba(218, 161, 16,0.25)", background: "rgba(218, 161, 16,0.04)" }}>
          <p aria-hidden="true" style={{ color: GOLD, fontSize: 15, letterSpacing: 3, margin: "0 0 14px" }}>{"\u2605\u2605\u2605\u2605\u2605"}</p>
          <blockquote style={{ margin: 0, fontFamily: "var(--gy-font-editorial)", fontSize: "clamp(17px, 2.2vw, 21px)", fontStyle: "italic", fontWeight: 300, lineHeight: 1.65, color: "rgba(248,245,240,0.92)" }}>
            {"\u201C"}George was highly professional and extremely communicative. He found the perfect boat and crew, advised us on the best itinerary for our time of year, and was hands-on throughout the booking process to the completion of our trip. I would not hesitate to use his services again personally or for my clients coming to Greece.{"\u201D"}
          </blockquote>
          <figcaption style={{ marginTop: 18, fontFamily: "var(--gy-font-ui)", fontSize: 12, letterSpacing: "0.08em", color: "rgba(248,245,240,0.66)" }}>
            T.S., luxury travel advisor, Atlanta, USA. Google review, July 2026, after a week-long crewed catamaran charter for a family of six.{" \u00B7 "}
            <Link href="/reviews" style={goldLink}>all reviews</Link>
          </figcaption>
        </figure>
      </section>

      {/* THE WEEKLY CHARTER - owns the "weekly charter greece" intent */}
      <section style={{ padding: "72px 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p style={eyebrowStyle}>The Weekly Charter</p>
          <h2 style={h2Style}>Saturday to Saturday, and why you are not bound to it</h2>
          <p style={bodyStyle}>
            The weekly charter is the natural unit of Greek yachting, and the
            market turns over on Saturdays: embark Saturday afternoon, seven
            nights under way, disembark the following Saturday morning. The
            fleet, the marinas and the crews are all built around that rhythm,
            which is why a Saturday week is the easiest one to place and often
            the best priced. It is a convention rather than a rule, though, and
            we are not bound by it. If your flights land on a Tuesday, we will
            build the week from Tuesday. What matters fiscally is length, not
            the day: a commercial crewed charter longer than 48 hours, which
            every weekly charter is, carries the reduced VAT treatment,
            statutory 13% instead of the 24% applied to short, static or
            bareboat arrangements, and in practice 5.2% to 12% on certified
            yachts.
          </p>
          <p style={bodyStyle}>
            Peak July and August weeks book 6 to 12 months ahead, and the
            premium 40m-plus yachts often commit a year or more out. Mykonos
            and Santorini lead 2026 demand, with Milos the fastest-rising
            island. If your dates are fixed, the honest advice is to decide
            early; if your dates are flexible, June and September buy calmer
            winds and better value for the same yacht.
          </p>
        </div>
      </section>

      {/* REGIONS */}
      <section
        style={{
          background: "rgba(218, 161, 16,0.025)",
          borderTop: "1px solid rgba(218, 161, 16,0.15)",
          borderBottom: "1px solid rgba(218, 161, 16,0.15)",
          padding: "72px 24px",
        }}
      >
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <p style={{ ...eyebrowStyle, textAlign: "center" }}>Where</p>
          <h2 style={{ ...h2Style, textAlign: "center" }}>Three Greek worlds, one fleet</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 1, background: "rgba(218, 161, 16,0.15)", marginTop: 36 }}>
            {[
              {
                name: "Cyclades",
                href: "/destinations/cyclades",
                text: "The marquee names: Mykonos, Santorini, Paros, Milos. Demand and the summer Meltemi favour larger, faster yachts, which is why the Cyclades sit at the top of every rate band.",
              },
              {
                name: "Ionian",
                href: "/destinations/ionian",
                text: "Green islands, calm seas, and the best value in Greek chartering: little or no repositioning cost from the fleet's Athens base, and ideal catamaran waters.",
              },
              {
                name: "Saronic",
                href: "/destinations/saronic",
                text: "Hydra, Spetses, Poros, an hour or two from Athens. The connoisseur's short-transfer charter, and the easiest embarkation logistics in the country.",
              },
            ].map((r) => (
              <Link
                key={r.name}
                href={r.href}
                style={{ background: NAVY, padding: "32px 28px", textDecoration: "none", display: "block" }}
              >
                <p style={{ fontFamily: "var(--gy-font-editorial)", fontSize: 24, fontWeight: 300, color: CREAM, margin: "0 0 10px" }}>{r.name}</p>
                <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 14, lineHeight: 1.65, color: "rgba(248,245,240,0.72)", margin: "0 0 14px" }}>{r.text}</p>
                <span style={{ fontFamily: "var(--gy-font-ui)", fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: GOLD }}>
                  The {r.name} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE PRIVATE FLEET STRIP - server-rendered links */}
      {featured.length >= 4 && (
        <section style={{ padding: "72px 24px" }} aria-label="The crewed Motor Yacht Fleet">
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <p style={{ ...eyebrowStyle, textAlign: "center" }}>The Motor Yacht Fleet</p>
            <h2 style={{ ...h2Style, textAlign: "center" }}>
              {yachts.length} crewed yachts, curated one by one
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: 14,
                marginTop: 36,
              }}
            >
              {featured.map((y) => (
                <ViewTransitionLink
                  key={y.slug}
                  href={`/yachts/${y.slug}`}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    display: "block",
                    background: "rgba(248,245,240,0.02)",
                    border: "1px solid rgba(248,245,240,0.08)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "4 / 3",
                      background: y.imageUrl ? `${NAVY} url(${y.imageUrl}?w=520&auto=format) center/cover no-repeat` : NAVY,
                      viewTransitionName: `yacht-cover-${y.slug}`,
                    }}
                    aria-hidden={!y.imageUrl}
                  />
                  <div style={{ padding: "14px 16px 18px" }}>
                    <p style={{ fontFamily: "var(--gy-font-editorial)", fontSize: 17, color: CREAM, margin: "0 0 6px", lineHeight: 1.2 }}>
                      {y.name}
                    </p>
                    <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 11.5, letterSpacing: "0.06em", color: "rgba(248,245,240,0.66)", margin: 0 }}>
                      {/* crew: Sanity stores "5, Captain, Chef..." - render
                          the count only (no-dash rule + cleaner card). */}
                      {[y.length, y.sleeps && `${y.sleeps} guests`, parseInt(y.crew) ? `${parseInt(y.crew)} crew` : null].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </ViewTransitionLink>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 36, display: "flex", gap: 28, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/private-fleet" style={{ fontFamily: "var(--gy-font-ui)", fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", fontWeight: 600, color: GOLD, textDecoration: "none", paddingBottom: 4, borderBottom: `1px solid ${GOLD}` }}>
                The Full Motor Yacht Fleet →
              </Link>
              <Link href="/charter-yacht-greece" style={{ fontFamily: "var(--gy-font-ui)", fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", fontWeight: 600, color: "rgba(248,245,240,0.82)", textDecoration: "none", paddingBottom: 4, borderBottom: "1px solid rgba(248,245,240,0.3)" }}>
                Every Yacht We Charter →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* WHICH CREWED FORMAT, 2026-08-06 (job 19, local until George's push).
          Search Console showed this page, /crewed-catamaran-charter-greece and
          /motor-yacht-charter-greece all ranking for each other's head terms at
          positions 42 to 70, with 1,047 impressions and ONE click across the
          whole crewed cluster. This page held 277 impressions of which the
          largest were catamaran queries it should never have been answering,
          and it carried no link at all to either specialist page. The section
          below is the fix: exact-match anchor text handing each intent to the
          page that should own it. It is also genuinely useful to a reader who
          has not chosen a format yet, which is most of them. */}
      <section style={{ padding: "72px 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p style={eyebrowStyle}>Which Crewed Yacht</p>
          <h2 style={h2Style}>Three crewed formats, one week to spend</h2>
          <p style={bodyStyle}>
            Every yacht on this page comes with her crew. What changes between
            them is the shape of the week, not the standard of service, and
            the honest answer is that the format should follow the group
            rather than the budget.
          </p>
          <p style={{ ...bodyStyle, marginTop: 20 }}>
            A{" "}
            <Link href="/crewed-catamaran-charter-cyclades" style={goldLink}>
              crewed catamaran charter
            </Link>{" "}
            is where most families and most first-timers belong. Two hulls, no
            heel, the widest deck space per euro, and a captain, chef and
            hostess aboard from the first day. Weeks begin from EUR 17,000 for
            the yacht and her crew, about EUR 22,000 all in.
          </p>
          <p style={{ ...bodyStyle, marginTop: 20 }}>
            A{" "}
            <Link href="/motor-yacht-charter-greece" style={goldLink}>
              crewed motor yacht charter Greece
            </Link>{" "}
            is the answer when the route crosses island groups, when the
            Meltemi is blowing through July and August, or when the group
            wants stabilisers and a master suite. Across the {FLEET_COMPOSITION.motor} on
            the list, a week runs from EUR 17,500 to 235,000, and the step
            that moves the price is crew count rather than length: two crew at
            eighteen metres, nine at fifty.
          </p>
          <p style={{ ...bodyStyle, marginTop: 20 }}>
            A{" "}
            <Link href="/sailing-yacht-charter-greece" style={goldLink}>
              crewed sailing yacht
            </Link>{" "}
            is for the group where the sailing itself is the reason for the
            week, and eight knots under canvas beats twenty under power. If
            you would rather not choose in the abstract, tell me the group and
            the dates and I will put three real boats in front of you.
          </p>
          {/* 2026-10-07: the islands page carried this hub's own <title> and
              Google filed it as a duplicate; it now owns the "greek islands"
              family of queries, and this is its one in-copy link from the hub. */}
          <p style={{ ...bodyStyle, marginTop: 20 }}>
            Island by island, the same crewed week is laid out on the{" "}
            <Link href="/crewed-yacht-charter-greek-islands-2026" style={goldLink}>
              yacht charter in the Greek islands
            </Link>{" "}
            page: the three cruising grounds, the distances from Athens, Corfu
            and Lefkada, and the questions a party of six asks before it books.
          </p>
        </div>
      </section>

      {/* CREWED VS THE ALTERNATIVES */}
      <section
        style={{
          background: "rgba(218, 161, 16,0.025)",
          borderTop: "1px solid rgba(218, 161, 16,0.15)",
          borderBottom: "1px solid rgba(218, 161, 16,0.15)",
          padding: "72px 24px",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p style={eyebrowStyle}>Choosing Well</p>
          <h2 style={h2Style}>Crewed, skippered, or bareboat</h2>
          <p style={bodyStyle}>
            Crewed means captain, chef and service crew, the yacht as a
            floating villa. Skippered means a captain and nothing else.
            Bareboat means you hold the licence and sail her yourself. This
            house writes crewed weeks, and only crewed weeks: the{" "}
            <Link href="/private-fleet" style={goldLink}>Motor Yacht Fleet</Link>{" "}
            with a full crew, the{" "}
            <Link href="/explorer-fleet" style={goldLink}>Catamaran Fleet</Link>{" "}
            under sail, on a catamaran or a monohull. If the other two
            are what you are really after, the honest answer is that a Greek
            bareboat operator will serve you better, and{" "}
            <Link href="/crewed-vs-bareboat-yacht-charter-greece" style={goldLink}>
              the comparison is set out here
            </Link>
            . Otherwise take five minutes with the{" "}
            <Link href="/yacht-finder" style={goldLink}>Smart Match Quiz</Link>.
            Groups larger than twelve have{" "}
            <Link href="/blog/12-passenger-rule-greek-yacht-charter-groups-of-14" style={goldLink}>
              their own playbook
            </Link>
            .
          </p>
        </div>
      </section>

      {/* REVIEWS - real, dated, initials only */}
      {crewedReviews.length > 0 && (
        <section style={{ padding: "72px 24px" }}>
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
            <p style={{ ...eyebrowStyle, textAlign: "center" }}>From the Guest Book</p>
            <h2 style={{ ...h2Style, textAlign: "center" }}>Weeks that were kept</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20, marginTop: 36 }}>
              {crewedReviews.map((r) => (
                <figure key={r.id} style={{ margin: 0, border: "1px solid rgba(218, 161, 16,0.2)", padding: "28px 30px", background: "rgba(248,245,240,0.02)" }}>
                  <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 12, letterSpacing: "0.28em", color: GOLD, margin: "0 0 14px" }} aria-label={`${r.rating} out of 5 stars`}>
                    {"★".repeat(r.rating)}
                  </p>
                  <blockquote style={{ margin: 0, fontFamily: "var(--gy-font-editorial)", fontSize: 15.5, fontStyle: "italic", lineHeight: 1.65, color: "rgba(248,245,240,0.88)" }}>
                    &ldquo;{r.body.length > 300 ? r.body.slice(0, r.body.lastIndexOf(" ", 300)) + " ..." : r.body}&rdquo;
                  </blockquote>
                  <figcaption style={{ marginTop: 16, fontFamily: "var(--gy-font-ui)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(248,245,240,0.66)" }}>
                    {initials(r.author)} · {new Date(r.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
                    {r.verified ? " · Verified charter" : ""}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p style={{ textAlign: "center", marginTop: 28 }}>
              <Link href="/reviews" style={{ fontFamily: "var(--gy-font-ui)", fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", fontWeight: 600, color: GOLD, textDecoration: "none", paddingBottom: 4, borderBottom: `1px solid ${GOLD}` }}>
                All Charter Reviews →
              </Link>
            </p>
          </div>
        </section>
      )}

      {/* 2026-09-04 (George: American guests, weekly, fully crewed). The
          United States is this page's largest audience in Search Console
          and the Helm's closed charters this season are all from +1
          numbers. The page said nothing to that reader about who the
          broker is on their side of the Atlantic. Now it does. */}
      <section style={{ padding: "64px 24px" }} aria-label="For American guests">
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p style={eyebrowStyle}>For American Guests</p>
          <h2 style={h2Style}>Your broker in Greece is a US company</h2>
          <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 16, lineHeight: 1.78, color: "rgba(248,245,240,0.82)", margin: "0 0 18px" }}>
            Most of our guests are American, and every charter this house closed this season was booked by American guests. You contract with George Yachts Brokerage House LLC, a Wyoming company, under MYBA-standard charter terms, at one price per yacht per week in EUR. You reach George on a Miami line, +1 786 798 8798, or in Athens on +30 697 038 0999, and he answers with named yachts within two hours in season.
          </p>
          <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 16, lineHeight: 1.78, color: "rgba(248,245,240,0.82)", margin: "0 0 18px" }}>
            Athens is a direct flight from New York. The crewed fleet is based there, so you board at Alimos on the day you land or the next morning, on any day of the week, and the first anchorage is a lunch away. How the week is booked, the entity, the contract and the flights are set out on the page for{" "}
            <Link href="/yacht-charter-greece-american-clients" style={{ color: GOLD, textDecoration: "none", borderBottom: `1px solid ${GOLD}` }}>
              American clients
            </Link>
            , and the fixed-price version of the week on the{" "}
            <Link href="/all-inclusive-yacht-charter-greece" style={{ color: GOLD, textDecoration: "none", borderBottom: `1px solid ${GOLD}` }}>
              all-inclusive charter
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 2026-09-06 (plan item 15): the Sunday LLM scan shows Google's AI
          answering all six "crewed yacht charter greece" prompts with a
          rival's step-by-step booking page. Ours had the facts scattered
          across three pages and no sequence. The sequence, as it actually
          runs, with The Cabin named. */}
      <section style={{ padding: "72px 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p style={eyebrowStyle}>From Brief to Boarding</p>
          <h2 style={h2Style}>How a crewed week is booked, step by step</h2>
          <ol style={{ margin: 0, padding: "0 0 0 22px", fontFamily: "var(--gy-font-ui)", fontSize: 16, lineHeight: 1.78, color: "rgba(248,245,240,0.82)" }}>
            <li style={{ marginBottom: 14 }}>
              <strong style={{ color: CREAM, fontWeight: 500 }}>The brief.</strong> Dates, the party, the budget in either currency, and what the week is for. The form on this site takes it in a minute; so does a WhatsApp message.
            </li>
            <li style={{ marginBottom: 14 }}>
              <strong style={{ color: CREAM, fontWeight: 500 }}>The shortlist.</strong> Within two hours in season, three to six named yachts with photographs, deck plans and the current rate card, priced from the Greek Charter Index, one price per yacht per week. Availability is confirmed with each owner before a yacht is named.
            </li>
            <li style={{ marginBottom: 14 }}>
              <strong style={{ color: CREAM, fontWeight: 500 }}>The contract.</strong> A MYBA-standard charter agreement with George Yachts Brokerage House LLC, the base rate, the APA, Greek VAT at the yacht's certified rate and the gratuity guidance itemised before signature. The deposit and the balance follow the schedule written in the contract.
            </li>
            <li style={{ marginBottom: 14 }}>
              <strong style={{ color: CREAM, fontWeight: 500 }}>The Cabin.</strong> Every guest receives a private link to The Cabin, the house's guest portal, where the preference sheets live: food and drink, allergies, children, birthdays, the pace of the week. The crew reads it before you board.
            </li>
            <li style={{ marginBottom: 14 }}>
              <strong style={{ color: CREAM, fontWeight: 500 }}>The itinerary.</strong> Drafted by George around the forecast and the anchorages, then agreed with the captain, who has the last word at sea. It is a plan, not a timetable; the meltemi decides the order of the islands.
            </li>
            <li style={{ marginBottom: 0 }}>
              <strong style={{ color: CREAM, fontWeight: 500 }}>Boarding, and after.</strong> Alimos marina in Athens, Lefkada or Corfu, on the day that suits your flights. George is on the phone for the whole week, and the house keeps the relationship after the last morning.
            </li>
          </ol>
        </div>
      </section>

      {/* FAQ - visible HTML matching the FAQPage schema */}
      <section
        style={{
          background: "rgba(218, 161, 16,0.025)",
          borderTop: "1px solid rgba(218, 161, 16,0.15)",
          borderBottom: "1px solid rgba(218, 161, 16,0.15)",
          padding: "72px 24px",
        }}
      >
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <p style={{ ...eyebrowStyle, textAlign: "center" }}>Questions, Answered Straight</p>
          <h2 style={{ ...h2Style, textAlign: "center" }}>Crewed charter FAQ</h2>
          <div style={{ marginTop: 36 }}>
            {FAQS.map((f) => (
              <details
                key={f.q}
                style={{
                  borderBottom: "1px solid rgba(248,245,240,0.1)",
                  padding: "18px 4px",
                }}
              >
                <summary
                  style={{
                    fontFamily: "var(--gy-font-editorial)",
                    fontSize: 18,
                    fontWeight: 400,
                    color: CREAM,
                    cursor: "pointer",
                    lineHeight: 1.4,
                  }}
                >
                  {f.q}
                </summary>
                <p style={{ ...bodyStyle, margin: "14px 0 4px", fontSize: 15 }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNAL CROSS-LINKS */}
      <section style={{ padding: "72px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ ...eyebrowStyle, textAlign: "center" }}>Go Deeper</p>
          <h2 style={{ ...h2Style, textAlign: "center", fontSize: "clamp(24px, 3vw, 34px)" }}>From The Journal</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 1, background: "rgba(218, 161, 16,0.06)", marginTop: 32 }}>
            {[
              { title: "The First-Timer's Complete Guide to Crewed Yacht Charter in Greece", href: "/blog/the-first-timer-s-complete-guide-to-crewed-yacht-charter-in-greece" },
              { title: "Greek Yacht Charter 2026: The Complete Pricing Guide", href: "/greek-yacht-charter-2026-complete-pricing-guide" },
              { title: "How to Choose a Yacht Charter Broker in Greece", href: "/blog/how-to-choose-yacht-charter-broker-greece-2026" },
            ].map((p) => (
              <Link key={p.href} href={p.href} style={{ background: NAVY, padding: "28px 24px", textDecoration: "none", display: "block" }}>
                <p style={{ fontFamily: "var(--gy-font-editorial)", fontSize: 17, fontWeight: 400, color: CREAM, lineHeight: 1.4, margin: "0 0 12px" }}>{p.title}</p>
                <span style={{ fontFamily: "var(--gy-font-ui)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: GOLD }}>Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BriefGeorgeBanner />
      <FirstAccessBand />
      <BrowseSeoCategories />

      {/* TRUST STRIP */}
      <section style={{ padding: "56px 24px 84px", textAlign: "center", borderTop: "1px solid rgba(218, 161, 16,0.06)" }}>
        <p style={{ ...eyebrowStyle, marginBottom: 18 }}>Trusted Brokerage</p>
        <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 12, letterSpacing: "0.14em", color: "rgba(248,245,240,0.78)", margin: "0 0 30px" }}>
          IYBA Member · MYBA-Standard Contracts · Featured in Forbes, May 2026 · Greek Waters Exclusively
        </p>
        <Link
          href="/inquiry"
          style={{
            display: "inline-block",
            fontFamily: "var(--gy-font-ui)",
            fontSize: 11,
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            fontWeight: 700,
            padding: "16px 32px",
            background: GOLD,
            color: NAVY,
            textDecoration: "none",
          }}
        >
          Write to George
        </Link>
        <p style={{ fontFamily: "var(--gy-font-ui)", fontSize: 12, color: "rgba(248,245,240,0.6)", marginTop: 18 }}>
          George replies personally within 24 hours.
        </p>
      </section>

      <Footer />
    </div>
  );
}
