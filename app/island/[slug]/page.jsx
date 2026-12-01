// G.1 (Roberto brief, May 2026) — Island-specific landing pages.
// Routes: /yacht-charter-mykonos, /yacht-charter-santorini, etc.
//
// Each page targets the high-intent UHNW search "[island] yacht
// charter" — far more specific than the generic "Greece yacht
// charter" head term. Pulls 5-8 matching yachts from Sanity by the
// island's yachtFilter, plus 2-3 sample itineraries from yachts
// that have D.7 sampleItinerary populated (so the same content
// surfaces here AND on yacht detail pages with no duplication).
//
// JSON-LD: Place + BreadcrumbList + FAQPage so AI search engines
// can cite specific facts about each island.

import Link from "next/link";
import { notFound } from "next/navigation";
import { sanityClient } from "@/lib/sanity";
import { ISLANDS, getIslandBySlug } from "@/lib/islands";
import { sanityCardImg, sanityHeroImg } from "@/lib/sanity-image";
import { priceUnitBadge, isPerPerson, sortYachtsByPrice } from "@/lib/pricing";
import BreadcrumbSchema from "@/app/components/BreadcrumbSchema";
import LastUpdated from "@/app/components/seo/LastUpdated";
import { LAST_REFRESH } from "@/lib/contentFreshness";
import IslandPageTracker from "./IslandPageTracker";
import { relatedFor } from "@/lib/seoInternalLinks";
import QuizCtaCard from "@/app/components/QuizCtaCard";
import QuickAnswerBlock from "@/app/components/QuickAnswerBlock";
import OutsideGroundsNote, { isOutsideGrounds } from "@/app/components/seo/OutsideGroundsNote";
import { pageMeta } from "@/lib/pageMeta";
import Footer from "@/app/components/Footer";

export const revalidate = 3600;

export async function generateStaticParams() {
  return ISLANDS.map((i) => ({ slug: i.slug }));
}

// 2026-08-06 (job 8, local until George's push) — the island meta description
// used to be `island.whyVisit.slice(0, 158)`, a raw cut of editorial prose.
// Twenty-five of the twenty-six island pages were therefore advertising
// themselves in Google with a sentence chopped mid-word, and nine of them
// were printing the literal ** of the markdown bold. Sifnos read:
//
//   "Sifnos is **the Cyclades' food island**. Greek charter veterans know
//    that Sifnos has produced more Greek chefs per capita than any other
//    Aegean island, and th"
//
// That is what a US searcher saw at position 14.6 for "motor yacht sifnos",
// and it is why none of them clicked. Now: markdown stripped, a charter-intent
// lead so the snippet says what we sell, and truncation on a sentence boundary
// with a word boundary as the fallback. Never mid-word, never a stray asterisk.
function islandDescription(island) {
  const LIMIT = 158;
  const strip = (s) =>
    String(s || "")
      .replace(/\*\*(.+?)\*\*/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/\s+/g, " ")
      .trim();

  // Prefer the island's own tagline. Every one of the twenty-six has one, they
  // run 69 to 147 characters, and they were written as single editorial lines,
  // which is exactly the job a meta description does. Falling straight to
  // whyVisit prose left thirteen islands, Mykonos and Santorini among them,
  // sharing one identical generic sentence, and duplicate descriptions across
  // half the island set are their own problem.
  const tagline = strip(island.tagline).replace(/[.\s]+$/, "");
  const plain = strip(island.whyVisit);

  // Two leads, long first. Naming the region is worth the characters, but not
  // at the price of severing the sentence that follows: Hydra's opening line
  // is 131 characters and the long lead left it one short, which is how the
  // clause fallback produced "Hydra is the Saronic's centerpiece - a no-cars."
  // The region is also skipped when the island name already carries it, which
  // is what gave "Crewed yacht charter Crete (Chania), Crete."
  const region =
    island.region && !island.name.toLowerCase().includes(island.region.toLowerCase())
      ? `, ${island.region}`
      : "";
  const leads = [`Crewed yacht charter ${island.name}${region}. `, `Crewed yacht charter ${island.name}. `];

  const sentences = plain.split(/(?<=[.!?])\s+/);
  let lead = leads[0];
  let room = LIMIT - lead.length;
  let body = "";

  for (const candidate of leads) {
    const space = LIMIT - candidate.length;
    // The tagline first, whole, then whole sentences of whyVisit.
    if (tagline && tagline.length + 1 <= space) {
      lead = candidate;
      room = space;
      body = `${tagline}.`;
      break;
    }
    let packed = "";
    for (const sentence of sentences) {
      if ((packed ? packed.length + 1 : 0) + sentence.length > space) break;
      packed = packed ? `${packed} ${sentence}` : sentence;
    }
    if (packed) {
      lead = candidate;
      room = space;
      body = packed;
      break;
    }
    lead = candidate;
    room = space;
  }
  // When the island's opening sentence is simply too long to survive whole,
  // we do NOT chop it. Two rounds of clause-level and word-level truncation
  // were tried here and both kept producing lines a human could see were
  // severed: "a no-cars.", "under-chartered by international UHNW visitors
  // despite.", "quietly one of the most.". A snippet is the shop window, so
  // the rule is now absolute: whole sentences, or our own sentence instead.
  // The fallback below is true of every island page on the site, each one
  // carries the crewed fleet, the anchorages and a sample week.
  if (!body) {
    const fallback = "Crewed weeks, the anchorages worth the detour, and the yachts that suit them.";
    body = fallback.length <= room ? fallback : "";
  }

  // Top up: if a short opening sentence left most of the snippet empty, add
  // the next whole sentence when it fits. Sifnos opens in 35 characters.
  if (body && sentences.includes(body)) {
    const next = sentences[sentences.indexOf(body) + 1];
    if (next && body.length + 1 + next.length <= room) body = `${body} ${next}`;
  }

  return (lead + body).trim();
}

export async function generateMetadata({ params }) {
  const { slug: islandSlug } = await params;
  const island = getIslandBySlug(islandSlug);
  if (!island) return { title: "Yacht Charter Greece" };
  // 2026-06-25: islands were the bulk of Ahrefs "Open Graph tags
  // incomplete" (135 pages). They hand-rolled an openGraph block with
  // NO image, so every shared /yacht-charter-<island> link previewed
  // imageless on WhatsApp/LinkedIn/Slack — a lost click each time.
  // Route through pageMeta() (the canonical helper that already powers
  // the compare/glossary pages) with a per-island branded OG image from
  // the dynamic /api/og generator, so each link previews with the island
  // name set in the Cinzel/Trajan card. pageMeta also adds the twitter
  // card + locale the hand-rolled block was missing.
  const title = `Yacht Charter ${island.name}`;
  const ogImage = `https://georgeyachts.com/api/og?title=${encodeURIComponent(
    title,
  )}&eyebrow=${encodeURIComponent(island.region || "Luxury Yacht Charter Greece")}`;
  return pageMeta({
    title,
    description: islandDescription(island),
    path: `/yacht-charter-${island.slug}`,
    image: ogImage,
  });
}

async function loadIslandData(island) {
  const yachtQuery = `*[_type == "yacht" && defined(slug.current) && (${island.yachtFilter})] {
    name, "slug": slug.current, length, sleeps,
    weeklyRatePrice, fleetTier, priceModel, subtitle,
    "image": images[0].asset->url
  }`;
  const itineraryQuery = `*[_type == "yacht" && slug.current in $slugs && defined(sampleItinerary.days)]{
    name, "slug": slug.current,
    sampleItinerary{
      totalDistance,
      days[]{ day, distance, from, to, narrative }
    }
  }`;
  // 2026-05-12 — Sanity outage resilience. Empty arrays on fetch
  // error so the page still renders (yachts/itineraries are
  // optional content for the page; hero + editorial copy stays).
  let yachts = [];
  let itineraries = [];
  try {
    [yachts, itineraries] = await Promise.all([
      sanityClient.fetch(yachtQuery),
      // 2026-08-21 (section 6). These slugs are hand-written in
      // lib/islands.js and they rot: on the day this was added, four of the
      // nineteen named yachts had just been withdrawn and a fifth, "fos",
      // had never existed in Sanity at all and was referenced nine times.
      // The query returns only what is really there, so a stale name simply
      // shows one card fewer instead of a broken link, and the retired set
      // is dropped by the client wrapper before it ever gets here.
      sanityClient.fetch(itineraryQuery, { slugs: island.itineraryYachts || [] }),
    ]);
    // 2026-12-01, George: the island's yachts read cheapest first (8 shown).
    yachts = sortYachtsByPrice(yachts).slice(0, 8);
  } catch (err) {
    console.error(`island/[slug] fetch failed for ${island.slug}:`, err);
  }
  return { yachts: yachts || [], itineraries: itineraries || [] };
}

const GOLD = "#DAA110";

function PlaceJsonLd({ island }) {
  // Phase 5 (2026-05-08, Boss SEO/AI directive) — upgraded to
  // TouristDestination type so AI engines + Google read this as a
  // primary destination entity rather than a generic Place. Includes
  // sub-attractions derived from the curated insider tips so each
  // page exposes a structured tourist-attraction list — strongest
  // citation-friendly form for "things to do in X" queries.
  // No `position` here: it is a ListItem-only property and was an invalid
  // key on TouristAttraction (26 pages flagged in the Ahrefs crawl of
  // 30/07/2026). Order is already carried by the array itself. The
  // itinerary block further down keeps position correctly, on ListItem.
  const subAttractions = (island.insiderTips || []).slice(0, 6).map((tip, i) => ({
    "@type": "TouristAttraction",
    name: tip.split(/[—,.]/)[0].trim().slice(0, 80) || `${island.name} attraction ${i + 1}`,
    description: tip,
    geo: { "@type": "GeoCoordinates", addressCountry: "GR" },
  }));
  const url = `https://georgeyachts.com/yacht-charter-${island.slug}`;
  const json = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    "@id": `${url}#destination`,
    name: `${island.name}, ${island.region}, Greece`,
    alternateName: `Yacht Charter ${island.name}`,
    description: island.whyVisit.slice(0, 300),
    url,
    geo: { "@type": "GeoCoordinates", addressCountry: "GR" },
    touristType: ["UHNW families", "Couples", "Yacht charterers", "Luxury travellers"],
    isAccessibleForFree: false,
    ...(subAttractions.length > 0 ? { includesAttraction: subAttractions } : {}),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

function FaqJsonLd({ island }) {
  const json = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    // Task 8 - cheap voice-answer hedge. The front-loaded QuickAnswerBlock
    // renders with .gy-qa-text; flag it speakable so AI voice agents lift
    // the curated answer. (Google support is experimental; near-zero cost.)
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".gy-qa-text"],
    },
    mainEntity: island.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

// Task 4 - TouristTrip per sample itinerary (day-by-day route), with the
// itinerary as an ItemList and the yacht's Offer nested. Lets AI engines
// cite a concrete "[island] 7-day route" and Google read a travel itinerary.
function TouristTripJsonLd({ island, itineraries }) {
  const trips = (itineraries || [])
    .filter((it) => it.sampleItinerary?.days?.length)
    .map((it, idx) => {
      const url = `https://georgeyachts.com/yacht-charter-${island.slug}`;
      const days = it.sampleItinerary.days;
      return {
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        "@id": `${url}#trip-${it.slug || idx}`,
        name: `${island.name} sample yacht charter itinerary aboard ${it.name}`,
        description:
          `A sample crewed yacht charter itinerary around ${island.name}, ` +
          `${island.region}, Greece` +
          (it.sampleItinerary.totalDistance ? ` (${it.sampleItinerary.totalDistance}).` : "."),
        touristType: ["UHNW families", "Couples", "Luxury travellers"],
        itinerary: {
          "@type": "ItemList",
          numberOfItems: days.length,
          itemListElement: days.map((d, i) => ({
            "@type": "ListItem",
            position: d.day || i + 1,
            item: {
              "@type": "TouristAttraction",
              name: d.to || d.from || `Day ${d.day || i + 1}`,
              description:
                d.narrative ||
                `${d.from || ""}${d.to ? ` to ${d.to}` : ""}${d.distance ? ` (${d.distance})` : ""}`.trim(),
            },
          })),
        },
        offers: {
          "@type": "Offer",
          "@id": `https://georgeyachts.com/yachts/${it.slug}#offer`,
          url: `https://georgeyachts.com/yachts/${it.slug}`,
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            "@id": "https://georgeyachts.com/#organization",
            name: "George Yachts Brokerage House",
          },
        },
      };
    });
  if (!trips.length) return null;
  return trips.map((t) => (
    <script
      key={t["@id"]}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(t) }}
    />
  ));
}

export default async function IslandPage({ params }) {
  const { slug: islandSlug } = await params;
  const island = getIslandBySlug(islandSlug);
  if (!island) notFound();

  const { yachts, itineraries } = await loadIslandData(island);

  // Phase 7 Round 11 — surface contextually related programmatic
  // pages (combos, durations, yacht-types, articles) on every
  // island root so the new Round 7+10 combos + Round 5 duration
  // pages are reachable from /yacht-charter-{island}.
  const related = relatedFor(`/yacht-charter-${island.slug}`, { max: 6 });

  const breadcrumbs = [
    { name: "Home", url: "https://georgeyachts.com/" },
    { name: "Charter Yachts Greece", url: "https://georgeyachts.com/charter-yacht-greece" },
    { name: `Yacht Charter ${island.name}`, url: `https://georgeyachts.com/yacht-charter-${island.slug}` },
  ];

  return (
    <>
      <PlaceJsonLd island={island} />
      <FaqJsonLd island={island} />
      <TouristTripJsonLd island={island} itineraries={itineraries} />
      <BreadcrumbSchema items={breadcrumbs} />
      <IslandPageTracker slug={island.slug} name={island.name} />

      <article style={{ background: "#0D1B2A", minHeight: "100vh" }}>
        {/* HERO */}
        <header
          style={{
            background: "linear-gradient(180deg, #0D1B2A 0%, #0D1B2A 100%)",
            padding: "120px 24px 64px",
            borderBottom: "1px solid rgba(218, 161, 16,0.15)",
            textAlign: "center",
          }}
        >
          <div style={{ maxWidth: 880, margin: "0 auto" }}>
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
              {island.region} · George Yachts
            </p>
            {/* Phase 27g (Forbes-launch day, 2026-05-06), added the
                .gy-luxe-enter class so the per-island H1 gets the
                same ivory→champagne gold reveal as the homepage hero.
                Global CSS catch-all already converts Cormorant H1s
                to Cinzel uppercase, and .gy-luxe-enter handles the
                color-shift on top. Boss directive on the regional
                page applies equally to per-island pages. */}
            <h1
              className="gy-luxe-enter"
              style={{
                fontFamily: "var(--gy-font-editorial)",
                fontSize: "clamp(56px, 10vw, 130px)",
                fontWeight: 300,
                margin: "0 0 18px",
                lineHeight: 0.95,
                letterSpacing: "-0.035em",
              }}
            >
              Yacht Charter {island.name}
            </h1>
            <p
              style={{
                fontFamily: "var(--gy-font-editorial)",
                fontSize: "clamp(18px, 2.4vw, 22px)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "rgba(248,245,240,0.85)",
                margin: 0,
                lineHeight: 1.5,
              }}
            >
              {island.tagline}
            </p>
            <LastUpdated date={LAST_REFRESH.ISLANDS} />
          </div>
        </header>

        {/* QUICK ANSWER - Phase 7 R27 (technical brief Priority 2B). */}
        <section style={{ padding: "32px 24px 0" }}>
          <div style={{ maxWidth: 980, margin: "0 auto" }}>
            <QuickAnswerBlock
              question={`What is a yacht charter in ${island.name} like?`}
              answer={(() => {
                const firstSentence = (island.whyVisit || "").split(". ")[0];
                const tag = island.tagline ? island.tagline.replace(/\.$/, "") : "";
                const base = tag
                  ? `${tag}. ${firstSentence}.`.replace(/\.\.$/, ".")
                  : `${firstSentence}.`;
                // 2026-10-08 (George): the answer opens with the number, and an
                // island outside the grounds this house works says so first.
                const lead = isOutsideGrounds(`/island/${island.slug}`)
                  ? `${island.name} lies outside the grounds this house works; a crewed week from Athens, Lefkada or Corfu starts from EUR 17,000 per yacht, about EUR 22,000 all in.`
                  : `A crewed week that includes ${island.name} starts from EUR 17,000 per yacht, about EUR 22,000 all in with APA and VAT.`;
                return `${lead} ${base}`;
              })()}
            />
          </div>
        </section>

        {/* 2026-09-05: islands outside the grounds this house works say so. */}
        <section style={{ padding: "0 24px" }}>
          <div style={{ maxWidth: 980, margin: "0 auto" }}>
            <OutsideGroundsNote path={`/island/${island.slug}`} />
          </div>
        </section>

        {/* WHY THIS ISLAND */}
        <section style={{ padding: "72px 24px" }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 9,
                letterSpacing: "0.42em",
                textTransform: "uppercase",
                color: GOLD,
                fontWeight: 600,
                margin: "0 0 14px",
              }}
            >
              Why {island.name}
            </p>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 17,
                lineHeight: 1.75,
                color: "rgba(248,245,240,0.88)",
                margin: 0,
              }}
            >
              {island.whyVisit}
            </p>
          </div>
        </section>

        {/* BEST YACHTS */}
        {yachts.length > 0 && (
          <section
            style={{
              background: "rgba(218, 161, 16,0.025)",
              borderTop: "1px solid rgba(218, 161, 16,0.15)",
              borderBottom: "1px solid rgba(218, 161, 16,0.15)",
              padding: "72px 24px",
            }}
          >
            <div style={{ maxWidth: 1180, margin: "0 auto" }}>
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
                Yachts Ideal for {island.name}
              </p>
              <h2
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: "clamp(28px, 4vw, 40px)",
                  fontWeight: 300,
                  color: "#F8F5F0",
                  margin: "0 0 36px",
                  textAlign: "center",
                }}
              >
                {yachts.length} yacht{yachts.length === 1 ? "" : "s"} from the fleet
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: 20,
                }}
              >
                {yachts.map((y) => (
                  <Link
                    key={y.slug}
                    href={`/yachts/${y.slug}`}
                    data-cursor="View"
                    style={{
                      textDecoration: "none",
                      color: "inherit",
                      display: "block",
                      background: "rgba(248, 245, 240,0.03)",
                      border: "1px solid rgba(248, 245, 240,0.08)",
                      overflow: "hidden",
                      transition: "border-color 0.3s ease",
                    }}
                    className="g1-yacht-card"
                  >
                    <div
                      style={{
                        width: "100%",
                        aspectRatio: "4 / 3",
                        background: y.image
                          ? `#0D1B2A url(${sanityCardImg(y.image, 600)}) center/cover no-repeat`
                          : "#0D1B2A",
                      }}
                      aria-hidden={!y.image}
                    />
                    <div style={{ padding: "16px 18px 20px" }}>
                      <p
                        style={{
                          fontFamily: "var(--gy-font-editorial)",
                          fontSize: 20,
                          fontWeight: 400,
                          color: "#F8F5F0",
                          margin: "0 0 4px",
                        }}
                      >
                        {y.name}
                      </p>
                      {(y.length || y.sleeps) && (
                        <p
                          style={{
                            fontFamily: "var(--gy-font-ui)",
                            fontSize: 11,
                            letterSpacing: "0.12em",
                            color: "rgba(248,245,240,0.72)",
                            margin: "0 0 8px",
                            textTransform: "uppercase",
                          }}
                        >
                          {[y.length, y.sleeps && `${y.sleeps} guests`].filter(Boolean).join("  ·  ")}
                        </p>
                      )}
                      {y.weeklyRatePrice && (
                        <div style={{ marginTop: 6 }}>
                          <span
                            style={{
                              display: "block",
                              fontSize: 8,
                              letterSpacing: "0.3em",
                              textTransform: "uppercase",
                              color: isPerPerson(y) ? "rgba(248,245,240,0.72)" : GOLD,
                              fontWeight: 600,
                              marginBottom: 2,
                            }}
                          >
                            {priceUnitBadge(y)}
                          </span>
                          <span
                            style={{
                              fontFamily: "var(--gy-font-ui)",
                              fontSize: 12,
                              color: GOLD,
                              fontWeight: 600,
                              letterSpacing: "0.06em",
                            }}
                          >
                            {y.weeklyRatePrice}
                          </span>
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SAMPLE ITINERARIES */}
        {itineraries.length > 0 && (
          <section style={{ padding: "72px 24px" }}>
            <div style={{ maxWidth: 980, margin: "0 auto" }}>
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
                Sample Itineraries from {island.name}
              </p>
              <h2
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: "clamp(28px, 4vw, 40px)",
                  fontWeight: 300,
                  color: "#F8F5F0",
                  margin: "0 0 36px",
                  textAlign: "center",
                }}
              >
                What a week could look like
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                {itineraries.map((y) => (
                  <div
                    key={y.slug}
                    style={{
                      border: "1px solid rgba(218, 161, 16,0.18)",
                      padding: "28px 28px 24px",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "var(--gy-font-ui)",
                        fontSize: 9,
                        letterSpacing: "0.32em",
                        textTransform: "uppercase",
                        color: GOLD,
                        fontWeight: 600,
                        margin: "0 0 6px",
                      }}
                    >
                      Aboard {y.name} · {y.sampleItinerary?.totalDistance || ""}
                    </p>
                    <h3
                      style={{
                        fontFamily: "var(--gy-font-editorial)",
                        fontSize: 22,
                        fontWeight: 400,
                        color: "#F8F5F0",
                        margin: "0 0 14px",
                      }}
                    >
                      {(y.sampleItinerary?.days || []).map((d) => d.to).filter(Boolean).slice(0, 3).join(" → ")} →&nbsp;…
                    </h3>
                    <ol style={{ margin: 0, padding: "0 0 0 20px", color: "rgba(248,245,240,0.85)", fontFamily: "var(--gy-font-ui)", fontSize: 14, lineHeight: 1.7 }}>
                      {(y.sampleItinerary?.days || []).map((d, i) => (
                        <li key={i}>
                          <strong style={{ color: "#F8F5F0" }}>Day {d.day}</strong> · {d.distance ? `${d.distance} · ` : ""}{d.from} → {d.to}
                        </li>
                      ))}
                    </ol>
                    <p style={{ marginTop: 14 }}>
                      <Link
                        href={`/yachts/${y.slug}`}
                        style={{
                          fontFamily: "var(--gy-font-ui)",
                          fontSize: 10,
                          letterSpacing: "0.32em",
                          textTransform: "uppercase",
                          color: GOLD,
                          fontWeight: 600,
                          textDecoration: "none",
                          borderBottom: `1px solid ${GOLD}`,
                          paddingBottom: 2,
                        }}
                      >
                        Full {y.name} itinerary →
                      </Link>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* WHEN TO VISIT */}
        <section
          style={{
            background: "rgba(218, 161, 16,0.025)",
            borderTop: "1px solid rgba(218, 161, 16,0.15)",
            borderBottom: "1px solid rgba(218, 161, 16,0.15)",
            padding: "72px 24px",
          }}
        >
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 9,
                letterSpacing: "0.42em",
                textTransform: "uppercase",
                color: GOLD,
                fontWeight: 600,
                margin: "0 0 14px",
              }}
            >
              When to Visit {island.name}
            </p>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 16,
                lineHeight: 1.75,
                color: "rgba(248,245,240,0.88)",
                margin: 0,
              }}
              dangerouslySetInnerHTML={{ __html: island.seasonality.replace(/\*\*(.+?)\*\*/g, '<strong style="color:#F8F5F0">$1</strong>') }}
            />
          </div>
        </section>

        {/* INSIDER TIPS */}
        <section style={{ padding: "72px 24px" }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 9,
                letterSpacing: "0.42em",
                textTransform: "uppercase",
                color: GOLD,
                fontWeight: 600,
                margin: "0 0 14px",
              }}
            >
              George&apos;s Insider Tips for {island.name}
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {island.insiderTips.map((tip, i) => (
                <li
                  key={i}
                  style={{
                    fontFamily: "var(--gy-font-ui)",
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: "rgba(248,245,240,0.88)",
                    paddingLeft: 22,
                    position: "relative",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{ position: "absolute", left: 0, top: 0, color: GOLD, fontWeight: 700 }}
                  >
                    {i + 1}.
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section
          style={{
            background: "rgba(218, 161, 16,0.025)",
            borderTop: "1px solid rgba(218, 161, 16,0.15)",
            padding: "72px 24px",
          }}
        >
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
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
              Frequently Asked
            </p>
            <h2
              style={{
                fontFamily: "var(--gy-font-editorial)",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 300,
                color: "#F8F5F0",
                margin: "0 0 36px",
                textAlign: "center",
              }}
            >
              About chartering in {island.name}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {island.faq.map((f, i) => (
                <details
                  key={i}
                  style={{
                    border: "1px solid rgba(248, 245, 240,0.1)",
                    padding: "16px 20px",
                  }}
                >
                  <summary
                    style={{
                      fontFamily: "var(--gy-font-editorial)",
                      fontSize: 18,
                      color: "#F8F5F0",
                      cursor: "pointer",
                      listStyle: "none",
                      fontWeight: 400,
                    }}
                  >
                    {f.q}
                  </summary>
                  <p
                    style={{
                      fontFamily: "var(--gy-font-ui)",
                      fontSize: 14,
                      lineHeight: 1.7,
                      color: "rgba(248,245,240,0.85)",
                      margin: "12px 0 0",
                    }}
                  >
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Quiz CTA - Phase 7 R24 (technical brief Priority 1E).
            Surfaces the match quiz right after FAQ, when the visitor
            has absorbed the island content and is decision-staging. */}
        <div style={{ padding: "0 24px" }}>
          <QuizCtaCard fromSlug={island.slug} fromName={island.name} />
        </div>

        {/* CONTINUE EXPLORING, Phase 7 Round 11 internal linking */}
        {related.length > 0 && (
          <section style={{ padding: "72px 24px", borderTop: "1px solid rgba(248, 245, 240, 0.06)" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <p
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 9,
                  letterSpacing: "0.42em",
                  textTransform: "uppercase",
                  color: "#DAA110",
                  fontWeight: 600,
                  margin: "0 0 14px",
                  textAlign: "center",
                }}
              >
                Continue exploring
              </p>
              <h2
                style={{
                  fontFamily: "var(--gy-font-editorial)",
                  fontSize: "clamp(24px, 3.4vw, 34px)",
                  fontWeight: 300,
                  color: "#F8F5F0",
                  margin: "0 0 36px",
                  textAlign: "center",
                  lineHeight: 1.2,
                }}
              >
                Related to {island.name}
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: 14,
                }}
              >
                {related.map((r) => (
                  <Link
                    key={r.urlPath}
                    href={r.urlPath}
                    style={{
                      display: "block",
                      textDecoration: "none",
                      color: "inherit",
                      border: "1px solid rgba(248, 245, 240, 0.1)",
                      padding: "18px 20px",
                      background: "rgba(248, 245, 240, 0.02)",
                      transition: "border-color 0.3s ease",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "var(--gy-font-ui)",
                        fontSize: 9,
                        letterSpacing: "0.3em",
                        textTransform: "uppercase",
                        color: "#DAA110",
                        fontWeight: 600,
                        margin: "0 0 8px",
                      }}
                    >
                      {r.eyebrow}
                    </p>
                    <p
                      style={{
                        fontFamily: "var(--gy-font-editorial)",
                        fontSize: 17,
                        fontWeight: 400,
                        color: "#F8F5F0",
                        margin: 0,
                        lineHeight: 1.3,
                      }}
                    >
                      {r.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section style={{ padding: "84px 24px" }}>
          <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
            <h2
              style={{
                fontFamily: "var(--gy-font-editorial)",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 300,
                color: "#F8F5F0",
                margin: "0 0 32px",
                lineHeight: 1.2,
              }}
            >
              Ready for {island.name}?
            </h2>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href={`/yacht-finder?region=${encodeURIComponent(island.region)}`}
                style={{
                  display: "inline-block",
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 11,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  padding: "14px 26px",
                  background: "linear-gradient(135deg, #B58A0A 0%, #F0C756 38%, #DAA110 62%, #B58A0A 100%)",
                  color: "#0D1B2A",
                  border: "1px solid rgba(218, 161, 16,0.6)",
                  textDecoration: "none",
                }}
              >
                {island.cta}
              </Link>
              <Link
                href="/inquiry"
                style={{
                  display: "inline-block",
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 11,
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  padding: "14px 26px",
                  background: "transparent",
                  color: "rgba(248, 245, 240,0.85)",
                  border: "1px solid rgba(248, 245, 240,0.3)",
                  textDecoration: "none",
                }}
              >
                Or write to George
              </Link>
            </div>
          </div>
        </section>
      </article>
      {/* 2026-08-06 (job 9), the footer was missing from this template.
          Measured across all 474 public pages: 77 rendered the sitewide
          footer, 397 rendered no <footer> element at all, because the six
          programmatic templates each ended at </article>. No comment in any
          of them explained it, so it was an omission rather than a decision.
          The cost was concrete: /yacht-charter-sifnos carried 43 internal
          links and no privacy link, against 172 on /crewed-yacht-charter-greece
          which had the footer. Same component as everywhere else, so nothing
          about the design changes. */}
      <Footer />
    </>
  );
}
