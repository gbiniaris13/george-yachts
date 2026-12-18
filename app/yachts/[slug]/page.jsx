import { yachtSeoTitle } from "@/lib/yachtSeoTitles";
import { yachtSubject } from "@/lib/yachtQuestions";
import { headlineAwardShort, awardsFor, awardLine } from "@/lib/yachtAwards";
import { sanityClient, sanityFreshClient } from '@/lib/sanity';
import { notFound } from 'next/navigation';
import YachtPageContent from './YachtPageContent';
import BreadcrumbSchema from '@/app/components/BreadcrumbSchema';
import SimilarYachts from './SimilarYachts';
import { similarYachts } from '@/lib/yacht-similarity';
import { extractPriceRange } from '@/lib/pricing';
import QuickAnswerBlock from '@/app/components/QuickAnswerBlock';
import DossierRequest from './DossierRequest';
import AwardsSection from './AwardsSection';
import './yacht-page.css';
import Footer from "@/app/components/Footer";
import { walkthroughDescription } from '@/lib/walkthroughDescription';

// ISR - revalidate every hour
export const revalidate = 3600;

// Generate static paths for all yachts with slugs
export async function generateStaticParams() {
  // 2026-05-12 — Sanity outage resilience. If the catalog fetch
  // fails at build time, return [] so the build doesn't crash;
  // pages are rendered dynamically as visitors hit them.
  try {
    const yachts = await sanityClient.fetch(`*[/* +mono */ _type == "yacht" && defined(slug.current)]{
      "slug": slug.current
    }`);
    return yachts.map((yacht) => ({ slug: yacht.slug }));
  } catch (err) {
    console.error("yachts/[slug] generateStaticParams fetch failed:", err);
    return [];
  }
}

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  const { slug } = await params;
  // 2026-12-01 — a failed fetch is no longer read as "not found". The
  // client already retries four times; if Sanity is still unreachable the
  // error propagates, so a build stops instead of baking "Yacht Not Found"
  // into a live page, and an hourly ISR refresh keeps the last good page.
  // An empty CDN answer is checked once against the API itself.
  const META_QUERY = `*[_type == "yacht" && slug.current == $slug][0]{
        name, subtitle, length, sleeps, cabins, crew, weeklyRatePrice, cruisingRegion,
        "imageUrl": images[0].asset->url
      }`;
  let yacht = await sanityClient.fetch(META_QUERY, { slug });
  if (!yacht) yacht = await sanityFreshClient.fetch(META_QUERY, { slug });

  if (!yacht) return { title: 'Yacht Not Found' };

  // 2026-05-12 — shortened to fit Google's SERP rendering threshold.
  // Layout template appends ' | George Yachts'. The Sanity subtitle
  // field often contains a full marketing tagline after a ' | ' (e.g.
  // 'FOUNTAINE PAJOT POWER 67 | BRAND NEW 2025 BUILD'). For meta we
  // only want the builder/model part — split on first ' | ' and use
  // the leading segment. Verified on 8 sample yachts: rendered title
  // ~45-58 chars (was 76-108).
  const shortSubtitle = (yacht.subtitle || '').split('|')[0].trim();
  // 2026-07-11 — 9 yachts still overshot 60 chars because their model
  // segment alone is long. Budget: layout appends ' | George Yachts'
  // (16 chars), so the base must stay <= 44 — otherwise the name stands
  // alone, which reads cleaner than a chopped model string.
  const base = shortSubtitle ? `${yacht.name} | ${shortSubtitle}` : yacht.name;
  // 2026-08-11 — a per-yacht override, used only where Search Console shows a
  // real name-search cluster. See lib/yachtSeoTitles.js for why this is a map
  // rather than a change to the line below: the whole fleet takes 85
  // impressions in ninety days and one hull accounts for most of them.
  const title = yachtSeoTitle(slug) || (base.length <= 44 ? base : yacht.name);
  // 2026-08-06 (job 8) — em/en dashes are a standing no, and one was reaching
  // Google through a Sanity subtitle ("Lagoon 51 — Sailing Catamaran" on
  // Errant Vagabond). Normalising at the generator covers every yacht added
  // from here on rather than leaving it to whoever types the next subtitle.
  // 2026-08-14 — the description a searcher and an answer engine actually read.
  //
  // What it used to say: "Charter P/CAT ELLY: 20,36 m / 67 ft FOUNTAINE PAJOT
  // POWER 67, sleeps 8..." and then ran past 158 characters and got cut. Three
  // things wrong with that in one line. "P/CAT" is a trade prefix nobody types
  // into a search box and nobody says out loud. The model came through in the
  // shouting capitals of the Sanity subtitle field. And the sentence spent its
  // budget before reaching the price, which is the one number every charterer
  // is actually looking for.
  //
  // Now: the hull name on its own, the model in normal case, the three
  // countable facts a charterer compares boats on (guests, cabins, crew), and
  // the entry price with the two expenses that get added to it. Under 158
  // characters by construction rather than by truncation, so no ellipsis and
  // no severed sentence reaches a search result.
  const plainName = yacht.name.replace(/^(P\/CAT|S\/CAT|M\/Y|S\/Y|M\/C)\s+/i, "").trim();
  const model = shortSubtitle
    .replace(/\s*[—–]\s*/g, " - ")
    .split(" ")
    .map((w) => (w.length > 2 && w === w.toUpperCase() && /[A-Z]/.test(w)
      ? w.charAt(0) + w.slice(1).toLowerCase()
      : w))
    .join(" ");
  const entryPrice = (yacht.weeklyRatePrice || "").match(/€[\d,.]+/)?.[0];
  const crewCount = String(yacht.crew || "").match(/^\s*(\d+)/)?.[1];

  // 2026-08-20 (design pass, job 16) — the six yachts that have won something
  // say so here, first.
  //
  // This is the line that earns the click. The awards section further down
  // the page cannot: by the time anybody reads it they have already clicked.
  // What Google prints is the title and these 158 characters, and until now
  // all six read exactly like the sixty-six that have won nothing, a spec
  // dump with a price at the end.
  //
  // Something has to give way to make room, and it is the crew count. Of the
  // three numbers a charterer compares, crew is the one they check after
  // shortlisting rather than while scanning, and it is the one every crewed
  // yacht in the fleet has. "1st Place, EMMYS 2024" is the one thing on the
  // line that sixty-six other results cannot say.
  //
  // Untouched for the other sixty-six: same sentence, crew count included.
  const shortAward = headlineAwardShort(slug);

  let description = [
    shortAward ? `${shortAward}. ` : "",
    `Charter ${plainName} in Greece: ${yacht.length}`,
    model ? ` ${model},` : ",",
    ` ${yacht.sleeps} guests`,
    yacht.cabins ? `, ${yacht.cabins} cabins` : "",
    !shortAward && crewCount ? `, ${crewCount} crew` : "",
    entryPrice ? `. Weekly from ${entryPrice} plus VAT and APA.` : ". Crewed charter in Greek waters.",
  ].join("").replace(/\s*[—–]\s*/g, " - ").replace(/\s+/g, " ").trim();

  // Belt and braces. If a future yacht carries an unusually long model string
  // the sentence still has to end on a whole word rather than mid-syllable.
  if (description.length > 158) {
    const cut = description.slice(0, 155);
    description = cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '...';
  }
  const canonical = `https://georgeyachts.com/yachts/${slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      images: yacht.imageUrl ? [{ url: yacht.imageUrl }] : [],
      type: 'website',
      siteName: "George Yachts Brokerage House",
      locale: "en_US",
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

// Price parsing (low + high) lives in lib/pricing.js extractPriceRange so
// the per-yacht Offer here and the /charter-yacht-greece AggregateOffer
// parse the free-text weekly rate identically. Imported above.

// =============================================================
// Yacht schema — marine-specific (Product + Vehicle + Boat).
//
// 2026-05-18 — Phase 7 Round 36. Replaces the generic Product
// schema with a marine entity graph. Three @types stack:
//
//   • Product     — kept for backwards compat with rich-result
//                   parsers that already understand it (Offer,
//                   AggregateRating, etc.). Lets Google keep
//                   rendering the price + availability badges.
//   • Vehicle     — official schema.org type closest to a yacht.
//                   Surfaces specs Google's vehicle parsers under-
//                   stand (productionDate, vehicleEngine,
//                   vehicleConfiguration, fuelType, speed).
//   • Boat        — schema.org Vehicle extension actively used by
//                   marinas + brokerage listings. Recognised by
//                   Bing + Yandex + some AI search engines that
//                   were trained on marine listing markup.
//
// Parse year-only out of yearBuiltRefit ("2018 / refit 2024" →
// 2018) for productionDate. Builder maps cleanly to manufacturer.
// Length is preserved as the human string ("51 ft") in the Vehicle
// length field via QuantitativeValue when we can parse a number.
//
// Backwards compat — every property is gated on its source value
// being truthy. Yachts missing a field render the schema without
// it. No-op fallback ensures the page never crashes if Sanity
// returns a sparse document.
// =============================================================
function parseYear(raw) {
  if (!raw) return null;
  const m = String(raw).match(/\b(19|20)\d{2}\b/);
  return m ? m[0] : null;
}

function parseLengthMeters(raw) {
  if (!raw) return null;
  const s = String(raw).toLowerCase();
  // Try metres first ("15.6m", "15,6 m")
  const m = s.match(/([\d]+(?:[.,][\d]+)?)\s*m\b/);
  if (m) return Number(m[1].replace(",", "."));
  // Fall back to feet → convert to metres
  const ft = s.match(/([\d]+(?:[.,][\d]+)?)\s*(?:ft|feet|')/);
  if (ft) return Number((Number(ft[1].replace(",", ".")) * 0.3048).toFixed(2));
  return null;
}

function parseLengthFeet(raw) {
  if (!raw) return null;
  const s = String(raw).toLowerCase();
  const ft = s.match(/([\d]+(?:[.,][\d]+)?)\s*(?:ft|feet|')/);
  if (ft) return Number(ft[1].replace(",", "."));
  const m = s.match(/([\d]+(?:[.,][\d]+)?)\s*m\b/);
  if (m) return Number((Number(m[1].replace(",", ".")) * 3.28084).toFixed(1));
  return null;
}

function parseSpeedKnots(raw) {
  if (!raw) return null;
  const m = String(raw).match(/([\d]+(?:[.,][\d]+)?)\s*(?:kt|kts|knots?)/i);
  if (!m) return null;
  return Number(m[1].replace(",", "."));
}

function YachtSchema({ yacht, imageUrl, slug }) {
  const yearBuilt = parseYear(yacht.yearBuiltRefit);
  const lengthMeters = parseLengthMeters(yacht.length);
  const lengthFeet = parseLengthFeet(yacht.length);
  const cruiseSpeedKnots = parseSpeedKnots(yacht.cruiseSpeed);
  const maxSpeedKnots = parseSpeedKnots(yacht.maxSpeed);

  // Build the Vehicle / Boat / Product entity. The triple @type
  // is intentional — see comment block above.
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['Product', 'Vehicle'],
    additionalType: 'https://schema.org/Boat',
    '@id': `https://georgeyachts.com/yachts/${slug}#yacht`,
    name: yacht.name,
    description: `Luxury ${yacht.subtitle || ''} yacht available for crewed charter in Greek waters. ${yacht.length || ''}, accommodating ${yacht.sleeps || ''} guests.`.trim(),
    image: imageUrl,
    url: `https://georgeyachts.com/yachts/${slug}`,
    category: 'Luxury Crewed Yacht Charter',

    // 2026-08-20 (design pass, job 16) — awards as structured data.
    //
    // schema.org/award is a plain string array on Thing, so it is available
    // on this Product and it is what an answer engine reads when it is asked
    // which Greek charter yachts have won anything. The site already uses it
    // this way for the Forbes feature on the organisation and team schemas.
    //
    // Spread only when there is something to say. An empty award array is a
    // claim of its own kind, and sixty-six of these yachts have nothing to
    // put in it.
    ...(awardsFor(slug).length > 0 && {
      award: awardsFor(slug).map(awardLine),
    }),

    // Vehicle / Boat marine properties
    ...(yacht.builder && {
      manufacturer: {
        '@type': 'Organization',
        name: yacht.builder,
      },
      brand: {
        '@type': 'Brand',
        name: yacht.builder,
      },
    }),
    ...(yacht.subtitle && { vehicleConfiguration: yacht.subtitle.split('|')[0].trim() }),
    ...(yacht.cruisingRegion && { vehicleSpecialUsage: `Crewed charter, ${yacht.cruisingRegion}` }),
    bodyType: 'Yacht',
    fuelType: 'Diesel',  // virtually every charter yacht here
    ...(yearBuilt && {
      productionDate: yearBuilt,
      vehicleModelDate: yearBuilt,
      modelDate: yearBuilt,
    }),
    // LOA, guest count and cabin count carry NO valid Product/Vehicle
    // property in schema.org: `length` and `numberOfGuests` do not exist at
    // all, and `numberOfRooms` is Accommodation-only. All three were emitted
    // here until the Ahrefs crawl of 30/07/2026 flagged 59 yacht pages. They
    // now travel as unit-coded PropertyValue rows in additionalProperty
    // below, which is valid and stays machine-readable for AI engines.
    // Guest capacity keeps its first-class Vehicle property as well.
    ...(yacht.sleeps && {
      vehicleSeatingCapacity: {
        '@type': 'QuantitativeValue',
        value: yacht.sleeps,
      },
    }),
    // Cruise + max speed as QuantitativeValue knots.
    ...(cruiseSpeedKnots && {
      speed: {
        '@type': 'QuantitativeValue',
        value: cruiseSpeedKnots,
        unitText: 'knots',
      },
    }),

    // Offer — unchanged from the previous Product schema so Google
    // keeps rendering the existing rich-result price badge. seller
    // and @id still ref the canonical Organization.
    offers: (() => {
      const { low, high } = extractPriceRange(yacht.weeklyRatePrice);
      // 2026-08-21 (section 5). Every price on this site is the week for
      // the yacht. Ten Sanity records still carry per_person_week and this
      // used to read it straight into the structured data Google indexes,
      // which is the last place a retired price model should survive.
      const perPerson = false;
      // validThrough rolls with the Greek charter-season booking horizon
      // (the season ends ~Oct 31). This page is ISR (revalidate 3600) so the
      // value recomputes hourly and can never fall into the past - which is
      // exactly what Google/AI want from Offer.validThrough + priceValidUntil.
      const _now = new Date();
      const _seasonEnd = new Date(_now.getFullYear(), 9, 31);
      const validThrough = (_now > _seasonEnd
        ? new Date(_now.getFullYear() + 1, 9, 31)
        : _seasonEnd
      ).toISOString().slice(0, 10);
      const base = {
        '@type': 'Offer',
        '@id': `https://georgeyachts.com/yachts/${slug}#offer`,
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
        validThrough,
        url: `https://georgeyachts.com/yachts/${slug}`,
        areaServed: {
          '@type': 'Place',
          name: yacht.cruisingRegion || 'Greece',
        },
        seller: {
          '@type': 'Organization',
          '@id': 'https://georgeyachts.com/#organization',
          name: 'George Yachts Brokerage House',
          url: 'https://georgeyachts.com',
        },
      };
      // Graceful: only attach price data when a real number parsed from
      // the free-text weekly rate. "Price on request" yachts emit a valid
      // Offer (availability + seller) with NO fabricated price.
      if (low) {
        base.price = String(low);
        // priceValidUntil is the field Google reads to know when a price
        // badge expires; mirror the rolling season-end date above.
        base.priceValidUntil = validThrough;
        base.priceSpecification = {
          '@type': 'UnitPriceSpecification',
          price: String(low),
          priceCurrency: 'EUR',
          // priceModel-aware: whole-yacht vs per-guest weekly rate.
          unitText: 'per yacht per week',
          referenceQuantity: {
            '@type': 'QuantitativeValue',
            value: 7,
            unitCode: 'DAY',
          },
          // Most rates are a low-high spread; emit both so Google and AI
          // engines read the full weekly range, not just the "from" price.
          ...(high && high > low
            ? { minPrice: String(low), maxPrice: String(high) }
            : {}),
        };
      }
      return base;
    })(),

    // Review / AggregateRating: intentionally OMITTED - no verified guest
    // reviews exist yet and fabricating ratings is forbidden. READY HOOK:
    // when >=3 real reviews for this yacht are published in Sanity, attach
    //   aggregateRating: { '@type': 'AggregateRating', ratingValue,
    //     reviewCount, bestRating: 5, worstRating: 1 }
    //   review: [ { '@type': 'Review', author, reviewRating, reviewBody } ]
    // gated through lib/reviewsAggregate.js (same >=3 gate as serviceSchema).

    // additionalProperty retains the human-readable PropertyValue
    // rows for marine-specific fields that don't have a first-class
    // Vehicle property (beam, draft, etc. would go here when added
    // to the Sanity schema). Each row is gated on its value.
    additionalProperty: [
      // Unit-coded where we hold a real number, so the figures stay
      // machine-readable now that `length` no longer has a home.
      lengthFeet
        ? { '@type': 'PropertyValue', name: 'Length (ft)', value: lengthFeet, unitCode: 'FOT' }
        : { '@type': 'PropertyValue', name: 'Length (ft)', value: yacht.length },
      { '@type': 'PropertyValue', name: 'Length (m)', value: lengthMeters || null, ...(lengthMeters ? { unitCode: 'MTR' } : {}) },
      { '@type': 'PropertyValue', name: 'Guests', value: yacht.sleeps, ...(yacht.sleeps ? { unitText: 'guests' } : {}) },
      { '@type': 'PropertyValue', name: 'Cabins', value: yacht.cabins, ...(yacht.cabins ? { unitText: 'cabins' } : {}) },
      { '@type': 'PropertyValue', name: 'Crew', value: yacht.crew },
      { '@type': 'PropertyValue', name: 'Builder', value: yacht.builder },
      { '@type': 'PropertyValue', name: 'Year built / refit', value: yacht.yearBuiltRefit },
      { '@type': 'PropertyValue', name: 'Max speed', value: maxSpeedKnots ? `${maxSpeedKnots} knots` : yacht.maxSpeed },
      { '@type': 'PropertyValue', name: 'Cruise speed', value: cruiseSpeedKnots ? `${cruiseSpeedKnots} knots` : yacht.cruiseSpeed },
      { '@type': 'PropertyValue', name: 'Cruising region', value: yacht.cruisingRegion },
    ].filter((prop) => prop.value),
  };

  // 18/12/2026: a yacht whose rate reads "on request" has no price to give.
  // As a Product, its price-less Offer was an error in Search Console
  // (Product snippets and Merchant listings). Such a yacht is described as
  // the Vehicle it is, with no Product type and no Offer.
  if (!schema.offers?.price) {
    schema['@type'] = 'Vehicle';
    delete schema.offers;
  }

  // 2026-09-08 — VideoObject, and why it is its own node rather than a
  // property of the yacht.
  //
  // Google reads VideoObject to decide whether a page earns a video result:
  // the thumbnail beside the listing, and the entry in the video tab. Its
  // required fields are name, description, thumbnailUrl and uploadDate, and
  // it wants either contentUrl or embedUrl. All of them are held on the
  // yacht record, so the markup never depends on a third-party API at build
  // time. Until today the site carried zero VideoObject markup and Search
  // Console reported no videos indexed across 62 pages, so this is the first
  // video signal the domain has ever sent.
  //
  // Only a cleared video is described. Publishing markup for a video the
  // page does not render would be a lie to a crawler, and a video nobody has
  // watched is not a published asset.
  const v = yacht.video;
  // uploadDate is a REQUIRED property of VideoObject, not a recommended one:
  // without it the whole node fails validation and earns nothing, so it gates
  // the markup exactly as the human clearance does.
  const videoSchema =
    v && v.checked && v.uploadDate && (v.url || v.videoId)
      ? {
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          '@id': `https://georgeyachts.com/yachts/${slug}#video`,
          name: v.title || `${yacht.name} walkthrough`,
          // 2026-10-08 (George): the description opens with her name, her
          // length, her guests, her weekly base rate and her page, from one
          // helper shared with the sitemap and the caption under the player.
          description: walkthroughDescription({ ...yacht, slug }),
          thumbnailUrl: v.thumbnail || imageUrl,
          uploadDate: v.uploadDate || undefined,
          duration: v.durationSeconds
            ? `PT${Math.floor(v.durationSeconds / 60)}M${v.durationSeconds % 60}S`
            : undefined,
          // Google's wording is identical and explicit for both: "Don't link
          // to the page where the video lives." embedUrl must be the player
          // itself, which is what v.url holds. contentUrl must be the actual
          // video file bytes, which we only have for a self-hosted file; for a
          // Vimeo or YouTube video it is omitted rather than guessed, because a
          // contentUrl pointing at a player is simply wrong.
          embedUrl: v.url || undefined,
          contentUrl: v.provider === "file" ? v.url : undefined,
          // The video sits on a page about the yacht, so it points back at
          // the yacht entity rather than floating unattached.
          about: { '@id': `https://georgeyachts.com/yachts/${slug}#yacht` },
          publisher: { '@id': 'https://georgeyachts.com/#organization' },
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {videoSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
        />
      )}
    </>
  );
}

export default async function YachtPage({ params }) {
  const { slug } = await params;

  // 2026-05-12 — a Sanity error used to be caught here and turned into
  // notFound(), to show the cinematic 404 instead of a crash.
  // 2026-12-01 — reversed, because a 404 is not a harmless fallback: at
  // build time it is baked into the deploy, so a yacht that exists goes
  // live as "not found" for up to an hour (seen on a local build with
  // P/CAT Crazy Horse). Now the client's four retries run, and if Sanity
  // is still unreachable the error propagates: a build stops before
  // anything wrong can be promoted, and an ISR refresh keeps serving the
  // last good page. Only a real answer of "no such yacht", confirmed
  // against the API without the CDN, leads to notFound().
  const YACHT_PAGE_QUERY = `*[_type == "yacht" && slug.current == $slug][0]{
      _id,
      name,
      subtitle,
      description,
      georgeInsiderTip,
      length,
      yearBuiltRefit,
      builder,
      sleeps,
      cabins,
      crew,
      maxSpeed,
      cruiseSpeed,
      cruisingRegion,
      homePort,
      category,
      weeklyRatePrice,
      features,
      toys,
      idealFor,
      // 2026-08-14 — the brochure field has existed on the yacht schema for
      // months and no yacht page has ever rendered it. LA PELLEGRINA carries
      // one; her page has never offered it. Dead data on 65 hulls, and the one
      // asset a charterer comparing three boats at forty thousand euro a week
      // actually wants to keep open in a tab.
      // 2026-09-08 - the walkthrough video. Only rendered when the checked
      // field is set, which is the date somebody watched it and confirmed
      // there is no watermark and no other company on screen. An unchecked
      // video is data, not a published asset. (No backticks in this comment:
      // it sits inside a template literal and a backtick would end the query.)
      video,
      "brochureUrl": brochure.asset->url,
      "brochureSize": brochure.asset->size,
      "slug": slug.current,
      // 0.7 (Roberto brief) - fleetTier + priceModel power the
      // unit badge logic in PriceBlock + sticky CTA. Both are
      // optional in Sanity; the front-end falls back to
      // fleetTier-based inference when priceModel is missing,
      // and to "per_yacht_week" if neither is set.
      fleetTier,
      priceModel,
      // D.7 (Roberto brief) - sample 7-day itinerary surfaces a concrete
      // route on the yacht detail page. Optional; the front-end skips
      // the section entirely when days array is empty or unset.
      sampleItinerary{
        totalDistance,
        days[]{ day, distance, from, to, narrative }
      },
      // D.6 (Roberto brief) - optional Matterport 3D tour embed URL.
      // Front-end shows the section + iframe only when set; click-to-load
      // so the heavy Matterport bundle never ships unless the visitor
      // explicitly opts in.
      matterportEmbedUrl,
      // D.5 (Roberto brief) - interactive deck plans. Tabbed view per
      // deck; each plan has an illustration image and hotspot pins (x/y
      // % coords) that open a modal with the cabin photo + name. Optional;
      // when array is empty the front-end skips the section.
      deckPlans[]{
        deck,
        "imageUrl": image.asset->url,
        hotspots[]{
          x, y, cabinName,
          "photoUrl": photo.asset->url
        }
      },
      // D.5 auto-fallback (Boss directive 2026-05-05): structured
      // deck plans aren't populated yet, but layout / "plan" images
      // are scattered in the regular gallery on many yachts (alt
      // text "layout plan", "Deck Layout", etc). Surface those as a
      // simpler "Deck layout" section so visitors get something
      // useful even before Boss seeds the rich deckPlans field.
      "layoutImages": images[
        alt match "*layout*" ||
        alt match "*Layout*" ||
        alt match "*plan*" ||
        alt match "*Plan*"
      ]{
        "url": asset->url,
        alt
      },
      // D.8 (Roberto brief) - typed crew roster with photos. Optional;
      // skipped when empty. Legacy free-text "crew" field stays as the
      // count display in yacht-specs, this drives the rich row.
      crewProfiles[]{
        role,
        oneLineBio,
        "photoUrl": photoOptional.asset->url
      },
      "images": images[]{
        "url": asset->url,
        "alt": alt
      }
    }`;
  let yacht = await sanityClient.fetch(YACHT_PAGE_QUERY, { slug });
  if (!yacht) yacht = await sanityFreshClient.fetch(YACHT_PAGE_QUERY, { slug });

  if (!yacht) {
    notFound();
  }

  // E4 — pull a compact projection of the whole fleet so we can score
  // similarity at render time and suggest 4 related yachts. Runs once
  // per ISR window (3600s). No runtime cost per visit.
  const fleet = await sanityClient
    .fetch(
      // 2026-09-08 - category and cruiseSpeed added to the projection.
      // lib/yacht-similarity.js gates on the hull family and on power now,
      // and both were absent here, so the scorer had been falling back to
      // parsing the subtitle string for the hull and had no speed at all.
      // That is how SEA U, a twenty five knot motor yacht, came to suggest
      // a nine knot sailing catamaran as her closest match.
      `*[_type == "yacht" && defined(slug.current) && slug.current != $slug]{
        _id, name, subtitle, builder, length, sleeps, cabins,
        weeklyRatePrice, cruisingRegion, fleetTier, category, cruiseSpeed,
        "slug": slug.current,
        "imageUrl": images[0].asset->url
      }`,
      { slug }
    )
    .catch(() => []);

  const similar = similarYachts(yacht, fleet, 4);

  const heroImage = yacht.images?.[0];

  const breadcrumbs = [
    { name: "Home", url: "https://georgeyachts.com/" },
    { name: "Charter Yachts Greece", url: "https://georgeyachts.com/charter-yacht-greece" },
    { name: yacht.name, url: `https://georgeyachts.com/yachts/${slug}` },
  ];

  // 2026-08-20 (design pass, job 15) — the same model string the visible
  // headings use, by the same rules as lib/yachtQuestions.js: a trailing
  // yard suffix stripped ("Couach Yachts" is a company, "Couach 164" is a
  // boat), and "Custom Built" treated as absent because it is a category
  // rather than anything a person searches for.
  const qSubject = yachtSubject(yacht);

  // Brief 2B (2026-05-12): Quick Answer FAQPage schema for each
  // yacht detail page. AI engines (Perplexity, ChatGPT, Claude)
  // extract Q/A pairs for citation. Derived from yacht specs.
  // The one question in this page's FAQ schema was name-only, the same shape
  // as the six visible headings, so the block AI engines quote from could
  // only be reached by somebody who already knew the yacht's name. The model
  // now rides along. Falls back to the original wording when it is missing.
  const quickAnswerQ = qSubject
    ? `What is ${yacht.name}, ${qSubject}, and what does a charter cost?`
    : `What is the ${yacht.name} yacht and what does a charter cost?`;
  const quickAnswerA = `The ${yacht.name} is a ${yacht.length || ""} ${yacht.subtitle ? yacht.subtitle.split("|")[0].trim() : "luxury"} yacht available for crewed charter in ${yacht.cruisingRegion || "Greek waters"}, sleeping ${yacht.sleeps || "up to 12"} guests across ${yacht.cabins || "multiple"} cabins. ${yacht.weeklyRatePrice ? `Weekly base charter rate: ${yacht.weeklyRatePrice}. ` : ""}Add 30% APA, Greek VAT at the yacht's certified rate, and 10-15% crew gratuity for the fully loaded cost. MYBA-standard contract.`;
  const quickAnswerJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: quickAnswerQ,
        acceptedAnswer: {
          "@type": "Answer",
          text: quickAnswerA,
          author: {
            "@type": "Person",
            "@id": "https://georgeyachts.com/about/george-p-biniaris#person",
            name: "George P. Biniaris",
          },
        },
      },
    ],
  };

  return (
    <>
      <YachtSchema yacht={yacht} imageUrl={heroImage?.url} slug={slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(quickAnswerJsonLd) }}
      />
      <BreadcrumbSchema items={breadcrumbs} />
      <YachtPageContent
        yacht={{
          name: yacht.name,
          subtitle: yacht.subtitle,
          georgeInsiderTip: yacht.georgeInsiderTip,
          length: yacht.length,
          yearBuiltRefit: yacht.yearBuiltRefit,
          builder: yacht.builder,
          sleeps: yacht.sleeps,
          cabins: yacht.cabins,
          crew: yacht.crew,
          maxSpeed: yacht.maxSpeed,
          cruiseSpeed: yacht.cruiseSpeed,
          weeklyRatePrice: yacht.weeklyRatePrice,
          features: yacht.features,
          toys: yacht.toys,
          idealFor: yacht.idealFor,
          sampleItinerary: yacht.sampleItinerary,
          // 2026-09-08 - the three fields lib/sample-itineraries.js needs to
          // plan a week when Sanity holds none. Without them the fallback
          // could only guess, which is how every yacht without a stored
          // itinerary came to be shown the same Saronic sailing loop.
          homePort: yacht.homePort,
          category: yacht.category,
          slug,
          crewProfiles: yacht.crewProfiles,
          matterportEmbedUrl: yacht.matterportEmbedUrl,
          deckPlans: yacht.deckPlans,
          layoutImages: yacht.layoutImages,
          images: yacht.images,
          video: yacht.video,
          brochureUrl: yacht.brochureUrl,
          brochureSize: yacht.brochureSize,
        }}
        heroImage={heroImage}
        description={yacht.description}
      />
      {/* 2026-07-02 (ASK A Move 3b), the Quick Answer above existed
          only as JSON-LD; engines extract from VISIBLE HTML (schema-only
          showed no citation uplift in Ahrefs' 1,885-page experiment).
          Rendering the same Q/A as an on-page essentials recap makes the
          FAQPage speakable selector (.gy-qa-text) resolve to real text. */}
      {/* 2026-08-20 (design pass, job 16, moved up on George's instruction).
          It sat before the dossier form, at the bottom. Wrong place for it.
          Somebody who has scrolled that far is already convinced; the six
          words that do the convincing were arriving after the decision.

          Here it is the first thing under the hero, ahead of the charter
          essentials and everything else, because on the six yachts that draw
          it, it is the only thing on the page the other sixty-six cannot say.
          Sixty-six pages are unchanged: the component returns null and this
          position costs them nothing. */}
      <AwardsSection slug={slug} yachtName={yacht.name} />
      <section aria-label="Charter essentials" style={{ background: "#0D1B2A", padding: "56px 24px 8px" }}>
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <QuickAnswerBlock question={quickAnswerQ} answer={quickAnswerA} />
        </div>
      </section>
      {/* 2026-07-02 (ASK B 5.2), the premium email capture: guest
          leaves an email, receives the forwardable dossier instantly.
          Carries the 24h-personal-reply promise + discretion note. */}
      <DossierRequest slug={slug} yachtName={yacht.name} />
      <SimilarYachts items={similar} />
      {/* 2026-08-06 (job 9), footer added; see the same note in the other
          templates. Before this, 397 of 474 public pages rendered no <footer>
          at all, so most of the site carried neither the sitewide link block
          nor the privacy link. */}
      <Footer />
    </>
  );
}
