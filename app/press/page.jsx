// /press: Press & Media Mentions hub.
//
// Layout (20 Dec 2026): hero, a row of publication names, then one card
// per publication with a clipping of the article beside the text. Cards
// sit in two groups, "Written about us" and "Written by George", and the
// Forbes Q&A closes the page. A new mention is one more object in ENTRIES
// plus one more ListItem in the schema.
//
// Server-rendered: every word sits in the initial HTML response so
// Googlebot, ChatGPT, Perplexity, Claude, and Gemini can read the
// credential without JavaScript.

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";

import PageBreadcrumb from "@/app/components/PageBreadcrumb";
const FORBES = {
  url:
    "https://www.forbes.com/sites/jacquesledbetter/2026/05/01/how-the-wealthy-are-hedging-for-instability/",
  date: "1 May 2026",
  isoDate: "2026-05-01",
  title: "How The Wealthy Are Hedging For Instability",
  authorName: "Jacques Ledbetter",
  authorRole: "Forbes Contributor",
  pullQuote:
    "That's the geopolitical shift playing out in real time on my desk.",
  attribution: "George P. Biniaris, Managing Broker",
  excerpt:
    "George Yachts was quoted alongside leaders in luxury real estate, citizenship advisory and private travel in this Forbes piece on how UHNW wealth is repositioning across geography, passports, and portfolios in 2026. The article positions Greek waters as a strategic destination absorbing charter demand previously deployed to the Gulf, Red Sea, and UAE.",
};

// 15 Dec 2026: George's own guest opinion piece. It is written BY him, not
// about him, so the card says "Guest opinion" and the schema names him as
// the author. The text was given to the paper exclusively: one short quote
// and a link here, never the article itself.
const HERALD = {
  url:
    "https://www.thenationalherald.com/americans-dont-come-to-greece-for-an-instagram-yacht/",
  publisher: "The National Herald",
  publisherUrl: "https://www.thenationalherald.com",
  date: "13 December 2026",
  isoDate: "2026-12-13",
  title: "Americans Don\u2019t Come to Greece for an Instagram Yacht",
  pullQuote: "Earn that trust and the whole conversation changes.",
  attribution: "George P. Biniaris, Founder & Managing Broker",
  excerpt:
    "George wrote this opinion piece for The National Herald, the English-language weekly of the Greek-American community. It is about what matters to his American clients in a week on a Greek yacht: value for money, trust, and time with the family.",
};

// 18 Dec 2026: George's second guest opinion piece, in Cosmos Philly (17 Dec).
// Same rules as the Herald: written by him, one short quote and a link here,
// never the article itself.
const COSMOS = {
  url: "https://cosmosphilly.com/greece-american-company-entrepreneurship/",
  publisher: "Cosmos Philly",
  publisherUrl: "https://cosmosphilly.com",
  date: "17 December 2026",
  isoDate: "2026-12-17",
  title: "I Stayed in Greece and Built an American Company. Here Is Why It Works.",
  pullQuote: "You can stay, and you can build.",
  attribution: "George P. Biniaris, Founder & Managing Broker",
  excerpt:
    "George wrote this opinion piece for Cosmos Philly, the independent Greek-American news site of Philadelphia, published since 2011. It is about why a Greek who lives in Athens built a U.S. company to serve American families, and the third road between leaving Greece and staying.",
};

// 20 Dec 2026: Arxipelagos, a Greek maritime news portal, ran our press
// release on the Ask George podcast as a news item, in Greek. It is news
// about us written up by them, so it sits under coverage, and the card
// says plainly that it is in Greek: the headline is our translation, the
// original Greek title sits under it and in the schema. The quote is George's own line from
// the release, translated.
const ARX = {
  url:
    "https://arxipelagos.gr/george-yachts-%ce%bd%ce%ad%ce%bf-podcast-%ce%b3%ce%b9%ce%b1-%cf%84%ce%b9%cf%82-%ce%bd%ce%b1%cf%85%ce%bb%cf%8e%cf%83%ce%b5%ce%b9%cf%82-%cf%83%ce%ba%ce%b1%cf%86%cf%8e%ce%bd-%cf%83%cf%84%ce%b7%ce%bd/",
  publisher: "Arxipelagos",
  publisherUrl: "https://arxipelagos.gr",
  date: "20 December 2026",
  isoDate: "2026-12-20",
  title:
    "George Yachts: Νέο podcast για τις ναυλώσεις σκαφών στην Ελλάδα",
  titleEnglish: "George Yachts: a new podcast on yacht charters in Greece",
  authorName: "Konstantinos Papadopoulos",
  pullQuote:
    "Guests ask us the same questions before they book a week on a yacht. We decided to answer them in public, every Thursday.",
  attribution: "George P. Biniaris, translated from the Greek",
  excerpt:
    "Arxipelagos, a Greek maritime news portal, reported the launch of Ask George, the weekly podcast where George answers the questions guests ask before a crewed charter week in Greece. New episodes come out every Thursday on Spotify, Apple Podcasts, Amazon Music and YouTube.",
};

// 21 Dec 2026: George's data article for Notia.gr, the local news site of
// Athens' southern suburbs, in Greek. Written by him (the byline is on the
// page), so it sits under "Written by George". As with Arxipelagos, the
// headline and the quote are our translation and the original Greek title
// sits under the headline and in the schema.
const NOTIA = {
  url:
    "https://www.notia.gr/2026/12/%cf%80%cf%8c%cf%83%ce%bf-%ce%b6%ce%b5%cf%83%cf%84%ce%ae-%ce%b5%ce%af%ce%bd%ce%b1%ce%b9-%ce%b7-%ce%b8%ce%ac%ce%bb%ce%b1%cf%83%cf%83%ce%b1-%cf%83%cf%84%ce%b1-%ce%bd%cf%8c%cf%84%ce%b9%ce%b1-%cf%80%cf%81/",
  publisher: "Notia.gr",
  publisherUrl: "https://www.notia.gr",
  date: "21 December 2026",
  isoDate: "2026-12-21",
  title:
    "Πόσο ζεστή είναι η θάλασσα στα Νότια Προάστια: Δέκα χρόνια μετρήσεων, μήνα μήνα",
  titleEnglish:
    "How Warm Is the Sea off Athens\u2019 Southern Suburbs: Ten Years of Data, Month by Month",
  pullQuote:
    "People come from the other side of the world for these waters. For you, they are the neighborhood.",
  attribution: "George P. Biniaris, translated from the Greek",
  excerpt:
    "George wrote this article for Notia.gr, the local news site of Athens\u2019 southern suburbs, the coast where many charter weeks begin. It sets out ten years of sea temperature and wind data, month by month: water at 26.6\u00b0C (80\u00b0F) in August and still 25.7\u00b0C (78\u00b0F) in September, and a Saronic Gulf far calmer than Mykonos.",
};

// 21 Dec 2026: George's guest article for the London Daily News, on what a
// week costs, line by line. Written by him. The paper publishes guest posts
// under its own "Partner Content" label, so the card carries the same label
// and never presents the piece as coverage. No prices here: the article is
// in pounds, this site is in euros.
const LDN = {
  url:
    "https://www.londondaily.news/what-a-week-on-a-private-yacht-in-greece-really-costs/",
  publisher: "London Daily News",
  publisherUrl: "https://www.londondaily.news",
  date: "21 December 2026",
  isoDate: "2026-12-21",
  title: "What a Week on a Private Yacht in Greece Really Costs",
  pullQuote:
    "Its real luxury is quieter: swimming before breakfast, unpacking once, and having three generations at the same table without anyone needing to drive.",
  attribution: "George P. Biniaris, Founder & Managing Broker",
  excerpt:
    "George wrote this guest article for the London Daily News. It takes the price of a crewed week in Greece apart, line by line, for a family that has never chartered before: the charter fee, the running costs, Greek VAT and the crew\u2019s tip, when the money is due, and who holds it.",
};

// One list drives the publications row, the cards and their order. Every
// card shows a clipping (masthead and headline as published), the text
// wordmark, one short quote and a link out. Never the article itself.
const ENTRIES = [
  {
    id: "forbes",
    ariaLabel: "Forbes feature",
    publisher: "Forbes",
    host: "forbes.com",
    kicker: `As Featured · ${FORBES.date}`,
    title: FORBES.title,
    byline: `${FORBES.authorName}, ${FORBES.authorRole}`,
    pullQuote: FORBES.pullQuote,
    attribution: FORBES.attribution,
    excerpt: FORBES.excerpt,
    url: FORBES.url,
    cta: "Read the full article on Forbes",
    image: "/images/press/forbes.jpg",
    imageAlt: `The Forbes article page: ${FORBES.title}`,
  },
  {
    id: "arxipelagos",
    ariaLabel: "Arxipelagos news item",
    publisher: ARX.publisher,
    host: "arxipelagos.gr",
    kicker: `News · ${ARX.date} · In Greek`,
    title: ARX.titleEnglish,
    titleOriginal: ARX.title,
    byline: ARX.authorName,
    pullQuote: ARX.pullQuote,
    attribution: ARX.attribution,
    excerpt: ARX.excerpt,
    url: ARX.url,
    cta: "Read it on Arxipelagos, in Greek",
    image: "/images/press/arxipelagos.jpg",
    imageAlt:
      "The Arxipelagos article page on the launch of the Ask George podcast",
  },
  {
    id: "national-herald",
    ariaLabel: "The National Herald guest opinion",
    publisher: HERALD.publisher,
    host: "thenationalherald.com",
    kicker: `Guest opinion · ${HERALD.date}`,
    title: HERALD.title,
    byGeorge: true,
    pullQuote: HERALD.pullQuote,
    attribution: HERALD.attribution,
    excerpt: HERALD.excerpt,
    url: HERALD.url,
    cta: "Read it in The National Herald",
    image: "/images/press/national-herald.jpg",
    imageAlt: `The National Herald article page: ${HERALD.title}`,
  },
  {
    id: "cosmos-philly",
    ariaLabel: "Cosmos Philly guest opinion",
    publisher: COSMOS.publisher,
    host: "cosmosphilly.com",
    kicker: `Guest opinion · ${COSMOS.date}`,
    title: COSMOS.title,
    byGeorge: true,
    pullQuote: COSMOS.pullQuote,
    attribution: COSMOS.attribution,
    excerpt: COSMOS.excerpt,
    url: COSMOS.url,
    cta: "Read it in Cosmos Philly",
    image: "/images/press/cosmos-philly.jpg",
    imageAlt: `The Cosmos Philly article page: ${COSMOS.title}`,
  },
  {
    id: "notia",
    ariaLabel: "Notia.gr guest article",
    publisher: NOTIA.publisher,
    host: "notia.gr",
    kicker: `Guest article · ${NOTIA.date} · In Greek`,
    title: NOTIA.titleEnglish,
    titleOriginal: NOTIA.title,
    byGeorge: true,
    pullQuote: NOTIA.pullQuote,
    attribution: NOTIA.attribution,
    excerpt: NOTIA.excerpt,
    url: NOTIA.url,
    cta: "Read it on Notia.gr, in Greek",
    image: "/images/press/notia.jpg",
    imageAlt:
      "The Notia.gr article page on ten years of sea temperatures off Athens\u2019 southern suburbs",
  },
  {
    id: "london-daily-news",
    ariaLabel: "London Daily News guest article",
    publisher: LDN.publisher,
    host: "londondaily.news",
    kicker: `Partner content · ${LDN.date}`,
    title: LDN.title,
    byGeorge: true,
    pullQuote: LDN.pullQuote,
    attribution: LDN.attribution,
    excerpt: LDN.excerpt,
    url: LDN.url,
    cta: "Read it in London Daily News",
    image: "/images/press/london-daily-news.jpg",
    imageAlt: `The London Daily News article page: ${LDN.title}`,
  },
];

// 29 Dec 2026: the public pages outside this site that carry the house: the
// podcast's own homes, the open data record, the trade listings and George's
// author pages. Quiet links, one line each. Every page here was opened and
// checked before it was added; a new listing is one more row.
const ELSEWHERE = [
  {
    heading: "Ask George, the podcast",
    links: [
      {
        label: "Apple Podcasts",
        url: "https://podcasts.apple.com/us/podcast/ask-george/id6848794488",
      },
      { label: "The show's own page", url: "https://ask-george.transistor.fm/" },
      {
        label: "Podcast Republic",
        url: "https://podcastrepublic.net/podcast/6848794488",
      },
    ],
  },
  {
    heading: "Data and writing",
    links: [
      {
        label: "Greek Charter Index, open data on Zenodo",
        url: "https://zenodo.org/records/25447333",
      },
      {
        label: "George P. Biniaris on Vocal",
        url: "https://vocal.media/authors/george-p-biniaris",
      },
    ],
  },
  {
    heading: "Listings",
    links: [
      {
        label: "SuperYacht Times",
        url: "https://www.superyachttimes.com/companies/george-yachts-brokerage-house",
      },
      {
        label: "EMMYS yacht show, attending brokers",
        url: "https://www.emmys.gr/attendees/brokers",
      },
      { label: "Tourist.com", url: "https://tourist.com/georgeyachts" },
      {
        label: "iTravelNet, sailing in Greece",
        url: "https://www.itravelnet.com/travel-directory/sailing/greece-sailing/",
      },
    ],
  },
];

// Written about us, then written by George. The split keeps the page
// honest: an opinion piece is never shown as coverage.
const GROUPS = [
  { label: "Written about us", ids: ["forbes", "arxipelagos"] },
  {
    label: "Written by George",
    ids: ["national-herald", "cosmos-philly", "notia", "london-daily-news"],
  },
];

// Plain CSS because the two-column card needs a media query, which inline
// styles cannot carry. Every class is prefixed gyp- and used only here.
const PRESS_CSS = `
.gyp-eyebrow{font-family:var(--gy-font-ui);font-size:10px;letter-spacing:.42em;text-transform:uppercase;color:#DAA110;font-weight:600;text-align:center;max-width:none}
.gyp-row-wrap{padding:0 24px 64px;max-width:1100px;margin:0 auto;text-align:center}
.gyp-row{list-style:none;margin:0;padding:26px 0;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:16px 38px;border-top:1px solid rgba(218,161,16,.25);border-bottom:1px solid rgba(218,161,16,.25)}
.gyp-row li{margin:0;padding:0}
.gyp-wordmark{font-family:'Times New Roman',Times,serif;font-weight:700;font-size:22px;letter-spacing:-.01em;color:rgba(248,245,240,.82);text-decoration:none;transition:color .3s ease}
.gyp-wordmark:hover,.gyp-wordmark:focus-visible{color:#F0C756}
.gyp-group{display:flex;align-items:center;justify-content:center;gap:22px;padding:26px 24px 0;max-width:1180px;margin:0 auto}
.gyp-group-rule{flex:1;height:1px;background:rgba(218,161,16,.25);max-width:320px}
.gyp-section{scroll-margin-top:120px;padding:64px 24px 72px}
.gyp-entry{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,1fr);gap:64px;align-items:center;max-width:1180px;margin:0 auto}
.gyp-entry--flip .gyp-clip{order:2}
.gyp-clip{margin:0}
.gyp-clip-frame{display:block;padding:10px;background:rgba(248,245,240,.04);border:1px solid rgba(218,161,16,.4);box-shadow:0 34px 60px -34px rgba(0,0,0,.85)}
.gyp-clip-frame img{display:block;width:100%;height:auto}
.gyp-clip-caption{font-family:var(--gy-font-ui);font-size:10px;letter-spacing:.28em;text-transform:uppercase;color:rgba(248,245,240,.5);font-weight:500;margin-top:14px}
.gyp-kicker{font-family:var(--gy-font-ui);font-size:11px;letter-spacing:.32em;text-transform:uppercase;color:#DAA110;font-weight:600;margin:0 0 22px;line-height:1.7}
@media (max-width:960px){
.gyp-entry{grid-template-columns:minmax(0,1fr);gap:36px;max-width:640px}
.gyp-entry--flip .gyp-clip{order:0}
.gyp-section{padding:44px 24px 52px}
.gyp-row{gap:14px 34px}
.gyp-wordmark{font-size:19px}
.gyp-group-rule{max-width:60px}
}
`;

export const metadata = {
  title: "Press & Media Mentions",
  description:
    "George Yachts in independent journalism. Featured in Forbes, May 2026, on the wealth-relocation patterns reshaping Greek waters charters.",
  alternates: {
    canonical: "https://georgeyachts.com/press",
  },
  openGraph: {
    title: "Press & Media Mentions - George Yachts",
    description:
      "George Yachts in independent journalism. Featured in Forbes, May 2026.",
    url: "https://georgeyachts.com/press",
    type: "website",
    images: [
      {
        url: "/press/opengraph-image",
        width: 1200,
        height: 630,
        alt: "George Yachts - Featured in Forbes, May 2026",
      },
    ],
    siteName: "George Yachts Brokerage House",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Press & Media Mentions - George Yachts",
    description:
      "George Yachts in Forbes - May 2026.",
    images: ["/press/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

function CollectionPageSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Press & Media Mentions - George Yachts",
    url: "https://georgeyachts.com/press",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "NewsArticle",
            headline: FORBES.title,
            url: FORBES.url,
            datePublished: FORBES.isoDate,
            author: {
              "@type": "Person",
              name: FORBES.authorName,
              jobTitle: FORBES.authorRole,
            },
            publisher: {
              "@type": "Organization",
              name: "Forbes",
              url: "https://www.forbes.com",
            },
            mentions: {
              "@type": "Organization",
              name: "George Yachts",
              url: "https://georgeyachts.com",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "OpinionNewsArticle",
            headline: HERALD.title,
            url: HERALD.url,
            datePublished: HERALD.isoDate,
            author: {
              "@type": "Person",
              name: "George P. Biniaris",
              jobTitle: "Founder & Managing Broker",
              url: "https://georgeyachts.com/about/george-p-biniaris",
            },
            publisher: {
              "@type": "NewsMediaOrganization",
              name: HERALD.publisher,
              url: HERALD.publisherUrl,
            },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "OpinionNewsArticle",
            headline: COSMOS.title,
            url: COSMOS.url,
            datePublished: COSMOS.isoDate,
            author: {
              "@type": "Person",
              name: "George P. Biniaris",
              jobTitle: "Founder & Managing Broker",
              url: "https://georgeyachts.com/about/george-p-biniaris",
            },
            publisher: {
              "@type": "NewsMediaOrganization",
              name: COSMOS.publisher,
              url: COSMOS.publisherUrl,
            },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "NewsArticle",
            headline: ARX.title,
            inLanguage: "el",
            url: ARX.url,
            datePublished: ARX.isoDate,
            author: {
              "@type": "Person",
              name: ARX.authorName,
            },
            publisher: {
              "@type": "Organization",
              name: ARX.publisher,
              url: ARX.publisherUrl,
            },
            mentions: {
              "@type": "Organization",
              name: "George Yachts",
              url: "https://georgeyachts.com",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "NewsArticle",
            headline: NOTIA.title,
            inLanguage: "el",
            url: NOTIA.url,
            datePublished: NOTIA.isoDate,
            author: {
              "@type": "Person",
              name: "George P. Biniaris",
              jobTitle: "Founder & Managing Broker",
              url: "https://georgeyachts.com/about/george-p-biniaris",
            },
            publisher: {
              "@type": "NewsMediaOrganization",
              name: NOTIA.publisher,
              url: NOTIA.publisherUrl,
            },
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "Article",
            headline: LDN.title,
            url: LDN.url,
            datePublished: LDN.isoDate,
            author: {
              "@type": "Person",
              name: "George P. Biniaris",
              jobTitle: "Founder & Managing Broker",
              url: "https://georgeyachts.com/about/george-p-biniaris",
            },
            publisher: {
              "@type": "NewsMediaOrganization",
              name: LDN.publisher,
              url: LDN.publisherUrl,
            },
          },
        },
      ],
    },
  };
  return (
    <>
      <PageBreadcrumb path="/press" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}

// Addendum v2 — FAQPage JSON-LD. AI search engines (ChatGPT,
// Perplexity, Claude, Google AI Overviews) extract answers in Q&A
// format. By providing structured answers to predictable questions
// about the Forbes feature, the /press page becomes the primary
// citation source for AI-generated answers about George Yachts in
// connection with Forbes.
function PressFaqSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is George Yachts featured for?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "George Yachts was featured in Forbes on 1 May 2026, in a piece by Forbes Contributor Jacques Ledbetter analyzing how ultra-high-net-worth wealth is repositioning across geography, passports, and portfolios in 2026.",
        },
      },
      {
        "@type": "Question",
        name: "Why Greek waters specifically?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "According to the Forbes piece, Greek waters have absorbed displaced charter demand for several reasons: operation entirely within EU and NATO waters, no elevated security advisories, and a mature crewed charter infrastructure regulated under MYBA standards.",
        },
      },
      {
        "@type": "Question",
        name: "Who else was featured in the article?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "The Forbes piece included perspectives from luxury real estate, citizenship advisory, private villa and luxury travel firms. George Yachts was the sole yacht brokerage featured.",
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function PressPage() {
  return (
    <div style={{ background: "#0D1B2A", color: "#F8F5F0", minHeight: "100vh" }}>
      <CollectionPageSchema />
      <PressFaqSchema />

      <Breadcrumbs
        items={[
          { name: "Home", url: "/" },
          { name: "Press" },
        ]}
      />

      {/* Hero */}
      <section
        style={{
          padding: "100px 24px 60px",
          maxWidth: "1100px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: 10,
            letterSpacing: "0.42em",
            textTransform: "uppercase",
            color: "#DAA110",
            fontWeight: 600,
            margin: "0 0 14px",
          }}
        >
          George Yachts &middot; Press &amp; Opinion
        </p>
        <h1
          style={{
            fontFamily: "var(--gy-font-editorial)",
            fontSize: "clamp(40px, 7vw, 88px)",
            fontWeight: 300,
            color: "#F8F5F0",
            margin: "0 0 16px",
            lineHeight: 1.05,
            letterSpacing: "0.005em",
          }}
        >
          In the Press
        </h1>
        <p
          style={{
            fontFamily: "var(--gy-font-editorial)",
            fontStyle: "italic",
            fontSize: "clamp(16px, 1.8vw, 22px)",
            color: "rgba(248,245,240,0.8)",
            margin: 0,
            maxWidth: "640px",
            marginLeft: "auto",
            marginRight: "auto",
            lineHeight: 1.5,
          }}
        >
          Independent journalism that takes our work seriously, and opinion in
          George&rsquo;s own name.
        </p>
      </section>

      <style dangerouslySetInnerHTML={{ __html: PRESS_CSS }} />

      {/* Publications row: one glance tells the visitor who has published
          us. Text wordmarks only, each a link to its entry below. */}
      <nav aria-label="Publications" className="gyp-row-wrap">
        <p className="gyp-eyebrow" style={{ margin: "0 0 22px" }}>
          Publications
        </p>
        <ul className="gyp-row">
          {ENTRIES.map((e) => (
            <li key={e.id}>
              <a href={`#${e.id}`} className="gyp-wordmark">
                {e.publisher}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {GROUPS.map((group) => (
        <div key={group.label}>
          <div className="gyp-group">
            <span aria-hidden="true" className="gyp-group-rule" />
            <p className="gyp-eyebrow" style={{ margin: 0 }}>
              {group.label}
            </p>
            <span aria-hidden="true" className="gyp-group-rule" />
          </div>
          {group.ids.map((id) => {
            const e = ENTRIES.find((x) => x.id === id);
            const flip = ENTRIES.indexOf(e) % 2 === 1;
            return (
              <section
                key={e.id}
                id={e.id}
                aria-label={e.ariaLabel}
                className="gyp-section"
              >
                <article className={`gyp-entry${flip ? " gyp-entry--flip" : ""}`}>
                  {/* The clipping: the article as it appears at the
                      publisher, cropped to masthead and headline. */}
                  <figure className="gyp-clip">
                    <a
                      href={e.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="Read"
                      className="gyp-clip-frame"
                    >
                      <Image
                        src={e.image}
                        alt={e.imageAlt}
                        width={1600}
                        height={1000}
                        sizes="(max-width: 960px) 100vw, 560px"
                      />
                    </a>
                    <figcaption className="gyp-clip-caption">
                      As published on {e.host}
                    </figcaption>
                  </figure>

                  <div>
                    {/* Text wordmark, intentionally smaller than the George
                        Yachts header logo so the brand-equality rule holds. */}
                    <p
                      style={{
                        fontFamily: "'Times New Roman', Times, serif",
                        fontWeight: 700,
                        fontSize: 28,
                        letterSpacing: "-0.01em",
                        color: "#F8F5F0",
                        margin: "0 0 14px",
                        lineHeight: 1.1,
                      }}
                    >
                      {e.publisher}
                    </p>

                    <p className="gyp-kicker">{e.kicker}</p>

                    <h2
                      style={{
                        fontFamily: "var(--gy-font-editorial)",
                        fontSize: "clamp(26px, 3vw, 40px)",
                        fontWeight: 300,
                        color: "#F8F5F0",
                        margin: "0 0 14px",
                        lineHeight: 1.2,
                        letterSpacing: "0.005em",
                      }}
                    >
                      {e.title}
                    </h2>

                    {e.titleOriginal ? (
                      <p
                        style={{
                          fontFamily: "var(--gy-font-ui)",
                          fontSize: 14,
                          color: "rgba(248,245,240,0.65)",
                          margin: "0 0 14px",
                          lineHeight: 1.6,
                          fontWeight: 300,
                        }}
                      >
                        Original title: <span lang="el">{e.titleOriginal}</span>
                      </p>
                    ) : null}

                    <p
                      style={{
                        fontFamily: "var(--gy-font-ui)",
                        fontWeight: 300,
                        fontSize: 14,
                        color: "rgba(248,245,240,0.78)",
                        margin: "0 0 32px",
                        letterSpacing: "0.05em",
                      }}
                    >
                      By{" "}
                      {e.byGeorge ? (
                        <Link
                          href="/about/george-p-biniaris"
                          style={{
                            color: "inherit",
                            textDecoration: "underline",
                            textUnderlineOffset: 3,
                          }}
                        >
                          George P. Biniaris
                        </Link>
                      ) : (
                        e.byline
                      )}
                    </p>

                    <blockquote
                      cite={e.url}
                      style={{
                        borderLeft: "3px solid #DAA110",
                        paddingLeft: 22,
                        margin: "0 0 32px",
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "var(--gy-font-editorial)",
                          fontStyle: "italic",
                          fontSize: "clamp(19px, 2vw, 25px)",
                          lineHeight: 1.5,
                          color: "#F8F5F0",
                          margin: "0 0 12px",
                          fontWeight: 300,
                        }}
                      >
                        &ldquo;{e.pullQuote}&rdquo;
                      </p>
                      <cite
                        style={{
                          fontFamily: "var(--gy-font-ui)",
                          fontStyle: "normal",
                          fontSize: 11,
                          letterSpacing: "0.22em",
                          textTransform: "uppercase",
                          color: "rgba(218, 161, 16,0.85)",
                          fontWeight: 600,
                        }}
                      >
                        - {e.attribution}
                      </cite>
                    </blockquote>

                    <p
                      style={{
                        fontFamily: "var(--gy-font-editorial)",
                        fontSize: "clamp(16px, 1.3vw, 18px)",
                        lineHeight: 1.75,
                        color: "rgba(248,245,240,0.85)",
                        margin: "0 0 36px",
                        fontWeight: 300,
                      }}
                    >
                      {e.excerpt}
                    </p>

                    <p style={{ margin: 0 }}>
                      <a
                        href={e.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Read"
                        style={{
                          display: "inline-block",
                          padding: "14px 30px",
                          background:
                            "linear-gradient(135deg, #B58A0A 0%, #F0C756 38%, #DAA110 62%, #B58A0A 100%)",
                          color: "#0D1B2A",
                          fontFamily: "var(--gy-font-ui)",
                          fontSize: 11,
                          letterSpacing: "0.32em",
                          textTransform: "uppercase",
                          fontWeight: 700,
                          textDecoration: "none",
                          border: "1px solid rgba(218, 161, 16,0.6)",
                        }}
                      >
                        {e.cta} →
                      </a>
                    </p>
                  </div>
                </article>
              </section>
            );
          })}
        </div>
      ))}

      {/* Addendum v2, About this Feature (Q&A block).
          AI-search engines extract answers in Q&A format. The visible
          copy + the matching FAQPage JSON-LD make this page the
          primary citation source for AI-generated answers about
          "George Yachts in Forbes". Server-rendered. Sits after all the
          cards (20 Dec 2026) so it no longer splits the list in two. */}
      <section
        aria-label="About this feature - frequently asked questions"
        style={{
          padding: "60px 24px 70px",
          maxWidth: "780px",
          margin: "0 auto",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            width: 80,
            height: 1,
            background: "rgba(218, 161, 16,0.4)",
            margin: "0 auto 36px",
          }}
        />
        <p
          style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: 10,
            letterSpacing: "0.42em",
            textTransform: "uppercase",
            color: "#DAA110",
            fontWeight: 600,
            margin: "0 0 32px",
            textAlign: "center",
          }}
        >
          About the Forbes feature
        </p>

        {[
          {
            q: "What is George Yachts featured for?",
            a: "George Yachts was featured in Forbes on 1 May 2026, in a piece by Forbes Contributor Jacques Ledbetter analyzing how ultra-high-net-worth wealth is repositioning across geography, passports, and portfolios in 2026. George P. Biniaris, Managing Broker of George Yachts, was quoted on the rapid shift of charter demand from Gulf, Red Sea, and UAE-based summer experiences toward Greek waters.",
          },
          {
            q: "Why Greek waters specifically?",
            a: "According to the Forbes piece, Greek waters have absorbed displaced charter demand for several reasons: operation entirely within EU and NATO waters, no elevated security advisories, and a mature crewed charter infrastructure regulated under MYBA standards. The article reports that peak-season availability in the 20-to-40-metre range has tightened materially compared to the same period in 2025.",
          },
          {
            q: "Who else was featured in the article?",
            a: "The Forbes piece included perspectives from firms in Caribbean real estate, citizenship and residency advisory, private villas and luxury travel. George Yachts was the sole yacht brokerage featured, and the only one speaking for Greek waters.",
          },
        ].map((item, i) => (
          <div
            key={i}
            style={{
              marginBottom: 32,
              paddingBottom: 32,
              borderBottom:
                i < 2 ? "1px solid rgba(248, 245, 240,0.05)" : "none",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--gy-font-editorial)",
                fontStyle: "italic",
                fontSize: "clamp(20px, 2.4vw, 26px)",
                fontWeight: 400,
                color: "#F8F5F0",
                margin: "0 0 14px",
                lineHeight: 1.35,
                letterSpacing: "0.005em",
              }}
            >
              {item.q}
            </h3>
            <p
              style={{
                fontFamily: "var(--gy-font-ui)",
                fontSize: 16,
                lineHeight: 1.7,
                color: "rgba(248,245,240,0.85)",
                margin: 0,
                fontWeight: 300,
              }}
            >
              {item.a}
            </p>
          </div>
        ))}
      </section>

      {/* Elsewhere: the house's own pages on other sites (29 Dec 2026). */}
      <section
        aria-labelledby="press-elsewhere"
        style={{
          padding: "60px 24px 70px",
          maxWidth: "1100px",
          margin: "0 auto",
          borderTop: "1px solid rgba(248, 245, 240,0.05)",
        }}
      >
        <h2
          id="press-elsewhere"
          style={{
            fontFamily: "var(--gy-font-editorial)",
            fontSize: "clamp(26px, 3vw, 36px)",
            fontWeight: 300,
            color: "#F8F5F0",
            margin: "0 0 40px",
            textAlign: "center",
          }}
        >
          Where else to find us
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "36px 48px",
          }}
        >
          {ELSEWHERE.map((group) => (
            <div key={group.heading}>
              <h3
                style={{
                  fontFamily: "var(--gy-font-ui)",
                  fontSize: 11,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  color: "#DAA110",
                  fontWeight: 600,
                  margin: "0 0 12px",
                }}
              >
                {group.heading}
              </h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {group.links.map((l) => (
                  <li key={l.url}>
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noopener"
                      style={{
                        display: "inline-block",
                        padding: "10px 0",
                        fontFamily: "var(--gy-font-ui)",
                        fontSize: 16,
                        lineHeight: 1.5,
                        fontWeight: 300,
                        color: "rgba(248,245,240,0.85)",
                        textDecoration: "underline",
                        textDecorationColor: "rgba(218,161,16,0.45)",
                        textUnderlineOffset: 5,
                      }}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Press / media inquiries CTA */}
      <section
        aria-label="Press inquiries"
        style={{
          padding: "60px 24px 100px",
          textAlign: "center",
          borderTop: "1px solid rgba(248, 245, 240,0.05)",
        }}
      >
        <p
          style={{
            fontFamily: "var(--gy-font-ui)",
            fontSize: 10,
            letterSpacing: "0.42em",
            textTransform: "uppercase",
            color: "#DAA110",
            fontWeight: 600,
            margin: "0 0 14px",
          }}
        >
          Press inquiries
        </p>
        <h2
          style={{
            fontFamily: "var(--gy-font-editorial)",
            fontSize: "clamp(26px, 3vw, 36px)",
            fontWeight: 300,
            color: "#F8F5F0",
            margin: "0 0 20px",
          }}
        >
          For interviews and commentary
        </h2>
        <p>
          <Link
            href="mailto:george@georgeyachts.com?subject=Press%20enquiry"
            style={{
              fontFamily: "var(--gy-font-ui)",
              fontSize: 12,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#DAA110",
              fontWeight: 600,
              textDecoration: "none",
              borderBottom: "1px solid #DAA110",
              paddingBottom: 2,
            }}
          >
            george@georgeyachts.com →
          </Link>
        </p>
      </section>

      {/* Mandatory legal disclaimer per Roberto legal directive §1 (4 May 2026).
          Exact text required, do not paraphrase. Lato Light 9px, color #9CA3AF,
          single-line, centered. Frames Forbes / MYBA / IYBA references on this
          page as nominative fair use, not endorsement. */}
      <section
        aria-label="Editorial citation disclaimer"
        style={{
          padding: "0 24px 40px",
          textAlign: "center",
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
            maxWidth: "880px",
            marginInline: "auto",
            fontStyle: "italic",
          }}
        >
          Forbes, MYBA, and IYBA references on this page are made under nominative
          fair use principles for factual identification of editorial coverage,
          contract standards, and membership status. Editorial mentions do not
          constitute endorsement.
        </p>
      </section>

      <Footer />
    </div>
  );
}
