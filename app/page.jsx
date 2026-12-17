import { listAskGeorgeEpisodes } from "@/lib/askGeorgeEpisodes";
import React from "react";
import { FLEET_COUNT, CATAMARAN_COUNT, FLEET_COMPOSITION } from "@/lib/fleetCount";
import ReactDOM from "react-dom";
import HomeClient from "./HomeClient";
import { sanityClient } from "@/lib/sanity";
import { SITE_UPDATED } from "@/lib/contentFreshness";
import { HOME_FAQ } from "@/lib/houseFaq";
import { orderPicks, picksQA, shortName } from "@/lib/georgesPicks";

// Re-render at most once an hour. The homepage uses weekly-rotating
// photography on the Sailing fleet panel; at the week-boundary the
// next hourly revalidation picks up the new yacht automatically.
// No manual work required from George.
export const revalidate = 3600;

export const metadata = {
  // Boss Ch.1B — title ≤ 60, description 150–160 for SERP rendering.
  title: "Luxury Yacht Charter Greece | George Yachts Brokerage",
  description:
    `Boutique IYBA-member yacht brokerage in Greek waters. ${FLEET_COUNT} curated yachts across Cyclades, Ionian, Saronic. Featured in Forbes 2026. Brief George directly.`,
  alternates: {
    canonical: "https://georgeyachts.com",
  },
  openGraph: {
    title: "George Yachts | Featured in Forbes · Luxury Yacht Charter Greece",
    description: `Featured in Forbes (May 2026). ${FLEET_COUNT} curated yachts in Greek waters. Catamaran Fleet (${CATAMARAN_COUNT} sailing and power catamarans) + Motor Yacht Fleet (${FLEET_COMPOSITION.motor} fully crewed motor yachts). IYBA Charter Active Member. Personal broker service from Athens.`,
    url: "https://georgeyachts.com",
    type: "website",
    siteName: "George Yachts Brokerage House",
    images: [{ url: "https://georgeyachts.com/opengraph-image", width: 1200, height: 630 }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "George Yachts | Luxury Yacht Charter Greece",
    description: "Boutique yacht brokerage in Greek waters. Personal service, curated fleet, 360° luxury.",
  },
};

// 2026-05-11 Phase 7 audit — WebSiteSchema removed. The canonical
// WebSite schema with proper @id linkage + correct SearchAction
// target (`?search=...`) ships from lib/serviceSchema.js via the
// root layout. The duplicate here used the wrong query param (`?q=`)
// and lacked @id, so Google saw two competing WebSite entities for
// the same domain.

// Homepage FAQ schema — answers the 6 highest-volume questions about
// crewed charter in Greece. Plays in answer-box queries on Google +
// Perplexity / ChatGPT / Claude. Keep answers tight, factual, AI-citable.
function HomepageFaqSchema({ picksFaq = [] }) {
  // 2026-08-07 — these questions used to live inline here as schema with no
  // visible counterpart on the page, which Google's structured-data policy
  // does not credit. They now live in lib/houseFaq.js, the homepage renders
  // them, and this schema is generated from the same array.
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    dateModified: SITE_UPDATED,
    // 2026-09-14: the questions under George's picks are visible on the page
    // too, so they join the one FAQPage the homepage emits.
    mainEntity: [...HOME_FAQ, ...picksFaq].map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

// 2026-09-14: George's picks as an ordered ItemList, cheapest week first,
// the same order the homepage rail shows.
function GeorgesPicksSchema({ fleet = [] }) {
  const ordered = orderPicks(fleet);
  if (ordered.length === 0) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "George's picks: crewed yachts George recommends first in Greece",
    description: "George's personal picks, set out from the lowest weekly rate to the highest.",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: ordered.length,
    itemListElement: ordered.map((y, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: shortName(y.name),
      url: `https://georgeyachts.com/yachts/${y.slug}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default async function HomePage() {
  // 2026-05-11 — LCP optimisation. The hero is a <video> with a
  // poster image; the poster is the actual LCP element on most
  // visits because the video bytes are deferred. Telling the
  // browser to preload the poster with high priority shaves
  // 200-400 ms off LCP on slower connections by starting the
  // poster fetch in parallel with HTML/CSS parsing instead of
  // waiting for the browser to discover the <video poster=...>
  // attribute. React 19 / Next 15 hoists ReactDOM.preload() calls
  // from anywhere in the tree to the document <head>.
  // 2026-08-21 — the preload has to describe the same set of candidates the
  // <picture> in VideoSection does, or it races it: the browser would start
  // fetching the 1920 px frame here at high priority while the markup then
  // asks for the 768 px one, and the phone pays for both. imageSrcSet and
  // imageSizes are what make a preload responsive; without them a preload
  // for an image that is served responsively is worse than none at all.
  // 2026-09-18 — the poster is served as WebP first (see VideoSection), so
  // the preload names the WebP ladder and carries type: a browser without
  // WebP ignores a typed preload and fetches the JPEG from the markup.
  ReactDOM.preload("/images/posters/hero-loop-frame1-1280.webp", {
    as: "image",
    type: "image/webp",
    fetchPriority: "high",
    imageSrcSet: [
      "/images/posters/hero-loop-frame1-640.webp 640w",
      "/images/posters/hero-loop-frame1-960.webp 960w",
      "/images/posters/hero-loop-frame1-1280.webp 1280w",
      "/images/posters/hero-loop-frame1-1920.webp 1920w",
    ].join(", "),
    imageSizes: "100vw",
  });

  let yachtCount = FLEET_COUNT;
  let privateRange = { low: 13000, high: 180000 };
  let explorerRange = { low: 11500, high: 27500 };
  let budgetYachts = [];
  let privateHeroImage = null;
  let explorerHeroImage = null;
  let privateCount = 0;
  let explorerCount = 0;
  let signatureYacht = null;

  let filotimoImage = null;

  // Roberto 2026-05-02 — Trending Yachts carousel data. Filled
  // inside the try below from `trendingPool`. Defaulted here so
  // the JSX render is unconditional even if Sanity errors.
  let trendingYachts = [];
  // 2026-05-07 (Phase 2 yacht map) — full fleet pool, lifted to outer
  // scope so the regional map gets every yacht (Sanity error → empty).
  let fleetForMap = [];
  // B.6 (Roberto brief): the 3 most recent blog posts so the
  // homepage surfaces the editorial flywheel instead of letting
  // 19 articles hide behind /blog.
  let latestPosts = [];

  try {
    const [count, privateYachts, explorerYachts, allYachts, privateHero, explorerHero, signaturePool, filotimoEditorial, trendingPool, recentPosts] = await Promise.all([
      sanityClient.fetch(`count(*[_type == "yacht"])`),
      sanityClient.fetch(`*[_type == "yacht" && fleetTier in ["private", "both"]]{ weeklyRatePrice }`),
      sanityClient.fetch(`*[_type == "yacht" && fleetTier in ["explorer", "both"]]{ weeklyRatePrice, sleeps }`),
      sanityClient.fetch(`*[_type == "yacht"] | order(weeklyRatePrice asc) { name, "slug": slug.current, weeklyRatePrice, sleeps, builder, length, subtitle }`),
      // Move #2 — photography strategy (George 2026-04-20):
      //   Private  → PINNED to M/Y LA PELLEGRINA 1 (50m Couach flagship,
      //             €180K–€235K/week). The flagship = brand signature; a
      //             rotation here would dilute the "this is what Private
      //             means" anchor. Fallback chain if the record changes.
      //   Explorer → AUTO-ROTATES weekly. We pull every Explorer yacht
      //             that has at least one image, and below we pick by
      //             ISO week number so the hero refreshes every Monday
      //             without any manual work.
      sanityClient.fetch(`coalesce(
        *[_type == "yacht" && name match "*PELLEGRINA*" && count(images) > 0][0],
        *[_type == "yacht" && fleetTier in ["private", "both"] && count(images) > 0] | order(name asc) [0]
      ) { "url": images[0].asset->url }`),
      sanityClient.fetch(`*[_type == "yacht" && fleetTier in ["explorer", "both"] && count(images) > 0] | order(name asc) { "url": images[0].asset->url, name }`),
      // Move #3 — Signature Yacht pool. Only yachts with a meaningful
      // insider tip (>100 chars) AND at least 3 images qualify — those
      // are the ones with enough story to anchor a full-viewport
      // feature slot. Pick rotates weekly (see below).
      sanityClient.fetch(`*[_type == "yacht"
        && defined(georgeInsiderTip)
        && length(georgeInsiderTip) > 100
        && count(images) >= 3
      ]{
        _id, name, subtitle, "slug": slug.current,
        length, sleeps, cabins, builder, yearBuiltRefit,
        cruisingRegion, weeklyRatePrice, georgeInsiderTip,
        "heroImage": images[0].asset->url,
        "detailImage": images[1].asset->url
      } | order(name asc)`),
      // Move #4 — editorial image for the Filotimo spread. Pull the
      // 6th image (index 5) of whichever yacht has the deepest image
      // library — later shots tend to be anchor / golden-hour / deck
      // lifestyle rather than formal hero exteriors, which matches
      // the contemplative register of the Filotimo section.
      sanityClient.fetch(`*[_type == "yacht" && count(images) >= 6]
        | order(count(images) desc) [0] {
          "url": images[5].asset->url
        }`),
      // Roberto 2026-05-02 — Trending Yachts carousel pool. Pulls
      // every yacht with at least one image, ordered by name. The
      // client picks 6 to display, rotated weekly so the carousel
      // refreshes without manual work.
      //
      // 0.7 (Master rebuild brief): also pull `fleetTier` + the new
      // `priceModel` field so the carousel can render the correct
      // unit badge per card and never mix per-yacht / per-person
      // prices without context. `priceModel` is optional in Sanity —
      // the front-end falls back to fleetTier inference when missing.
      // 2026-08-30: the +mono marker keeps S/Y MELITI in this pool so the
      // AWARDS grid can still show her (George: the award stays). The
      // carousel and the map filter monohulls back out client-side -
      // awards are the one surface a hidden monohull may appear on.
      sanityClient.fetch(`*[/* +mono */ _type == "yacht" && count(images) > 0]{
        name, "slug": slug.current, weeklyRatePrice, sleeps, length,
        fleetTier, priceModel, cruisingRegion, subtitle, yearBuiltRefit,
        "image": images[0].asset->url
      } | order(name asc)`),
      // B.6 — three most recent blog posts for the homepage Journal
      // teaser. Defensive: returns [] when no posts exist.
      sanityClient.fetch(`*[_type == "post" && defined(slug.current)]
        | order(publishedAt desc)[0...3]{
          title, "slug": slug.current, excerpt, publishedAt,
          "imageUrl": mainImage.asset->url
        }`),
    ]);
    yachtCount = count;
    privateHeroImage = privateHero?.url ?? null;

    // Weekly rotation for the Explorer hero image.
    // `explorerHero` is now an array of { url, name } — pick by ISO
    // week-of-year so the hero swaps deterministically every Monday.
    // Same yacht for every visitor inside the same week → stable SEO,
    // predictable experience, zero admin.
    const explorerList = Array.isArray(explorerHero) ? explorerHero.filter((x) => x && x.url) : [];
    const now = new Date();
    const jan1 = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
    const daysSince = Math.floor((now.getTime() - jan1.getTime()) / 86400000);
    const weekOfYear = Math.floor(daysSince / 7);

    if (explorerList.length > 0) {
      explorerHeroImage = explorerList[weekOfYear % explorerList.length].url;
    }

    // Signature Yacht — same weekly-rotation pattern (Move #3). We
    // shift the week index by a different prime offset from the
    // Explorer rotation so the two sections don't always swap in
    // lockstep. Different yacht every Monday.
    const signatureList = Array.isArray(signaturePool) ? signaturePool.filter((y) => y && y.heroImage) : [];
    if (signatureList.length > 0) {
      signatureYacht = signatureList[(weekOfYear + 3) % signatureList.length];
    }

    filotimoImage = filotimoEditorial?.url ?? null;

    // Trending Yachts carousel + 2 InlineYachtStrip spotlights —
    // pick 8 yachts (carousel uses [0..5], spotlights use [6] and
    // [7]), rotated weekly so visitors who come back see different
    // cards without us doing anything manual. Uses the same week-
    // of-year offset trick as SignatureYacht to keep rotations
    // spread out.
    if (Array.isArray(trendingPool) && trendingPool.length > 0) {
      const N = Math.min(8, trendingPool.length);
      const start = (weekOfYear * 2) % trendingPool.length;
      for (let k = 0; k < N; k++) {
        trendingYachts.push(trendingPool[(start + k) % trendingPool.length]);
      }
      // 2026-05-07 — full pool flows to RegionalYachtMap so the
      // map clusters every yacht, not just the 8 the carousel rotates.
      fleetForMap = trendingPool;
    }

    // B.6 — recent posts for the homepage Journal teaser.
    if (Array.isArray(recentPosts)) latestPosts = recentPosts;

    privateCount = privateYachts.length;
    explorerCount = explorerYachts.length;

    // 2026-09-07: a rate card reads "€180,000 - €235,000". The old parser
    // took the first figure only, so the fleet "to" price was the highest
    // "from" on any card (180,000) rather than the top of the band
    // (235,000). Low is the smallest opening figure, high the largest
    // figure anywhere on a card.
    const extractPrices = (str) => {
      const all = (String(str || '').match(/\d[\d,]{3,}/g) || [])
        .map((s) => parseInt(s.replace(/,/g, ''), 10))
        .filter((n) => n >= 1000);
      return all.length ? { first: all[0], max: Math.max(...all) } : null;
    };
    const extractPrice = (str) => (extractPrices(str) || { first: 0 }).first;
    const rangeOf = (list) => {
      const parsed = list.map((y) => extractPrices(y.weeklyRatePrice)).filter(Boolean);
      return parsed.length
        ? { low: Math.min(...parsed.map((p) => p.first)), high: Math.max(...parsed.map((p) => p.max)) }
        : null;
    };

    const privateParsed = rangeOf(privateYachts);
    if (privateParsed) privateRange = privateParsed;

    // 2026-08-21 (section 5). This used to divide the week by the number of
    // berths and publish the result as a per-person figure. George: "όλες οι
    // τιμές στο site είναι per week, όχι per person". It is also the more
    // honest number. A weekly rate divided by a bunk is not a price anybody
    // can pay: the yacht goes as one yacht, and a group of six on an eight
    // berth boat pays the eight berth week.
    const explorerParsed = rangeOf(explorerYachts);
    if (explorerParsed) explorerRange = explorerParsed;

    budgetYachts = allYachts
      .map(y => {
        const price = extractPrice(y.weeklyRatePrice);
        if (price === 0) return null;
        return { name: y.name, slug: y.slug, price, guests: parseInt(y.sleeps) || 8, type: y.subtitle || y.builder || '', length: y.length || '' };
      })
      .filter(Boolean)
      .sort((a, b) => a.price - b.price);
  } catch {}

  return (
    <>
      {/* <head> inside a page.jsx is ignored by the App Router, preload
          hints need to live in root layout or be emitted via the
          Metadata API. The previous attempted preload was dead code.
          If hero-poster.jpg ever becomes LCP again, add via
          `metadata.other` or a Next `<link>` emitted via `generateMetadata`. */}
      <HomepageFaqSchema picksFaq={picksQA(orderPicks(fleetForMap))} />
      <GeorgesPicksSchema fleet={fleetForMap} />
      <HomeClient
        yachtCount={yachtCount}
        privateRange={privateRange}
        explorerRange={explorerRange}
        budgetYachts={budgetYachts}
        privateHeroImage={privateHeroImage}
        explorerHeroImage={explorerHeroImage}
        privateCount={privateCount}
        explorerCount={explorerCount}
        signatureYacht={signatureYacht}
        filotimoImage={filotimoImage}
        trendingYachts={trendingYachts}
        fleetForMap={fleetForMap}
        latestPosts={latestPosts}
        askGeorge={listAskGeorgeEpisodes()}
      />
    </>
  );
}
