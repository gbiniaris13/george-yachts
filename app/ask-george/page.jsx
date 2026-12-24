// /ask-george, every episode of the podcast in one place (George, 17/12/2026).
// Each episode keeps ONE page of its own, the interview under /blog, and this
// page only leads there: it never reprints an answer, so the two cannot
// compete for the same question. 404 until there are two episodes.

import { notFound } from "next/navigation";
import Link from "next/link";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import AskGeorgeBand from "@/app/components/AskGeorgeBand";
import PageBreadcrumb from "@/app/components/PageBreadcrumb";
import { askGeorgeHubOn, listAskGeorgeEpisodes } from "@/lib/askGeorgeEpisodes";
import s from "./page.module.css";

const URL = "https://georgeyachts.com/ask-george";
const DESCRIPTION =
  "The podcast of George Yachts Brokerage House. George P. Biniaris answers the questions clients ask before a crewed yacht week in Greece, one subject every Thursday.";

// The cover a shared link shows is the newest episode's own.
const LATEST = listAskGeorgeEpisodes().find((e) => !e.sample);
const COVER = LATEST?.poster || "/images/ask-george/ep01-what-if-it-goes-wrong.jpg";

export const metadata = {
  title: "Ask George, the Greek Yacht Charter Podcast",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: "Ask George, the Greek Yacht Charter Podcast",
    description: DESCRIPTION,
    url: URL,
    type: "website",
    siteName: "George Yachts Brokerage House",
    images: [{ url: COVER, width: 1280, height: 720, alt: "George P. Biniaris on the cover of Ask George" }],
  },
  robots: { index: askGeorgeHubOn(), follow: true },
};

export default function AskGeorgePage() {
  if (!askGeorgeHubOn()) notFound();
  const episodes = listAskGeorgeEpisodes();
  const real = episodes.filter((e) => !e.sample);

  const schema = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    "@id": `${URL}#podcast`,
    name: "Ask George",
    url: URL,
    description: DESCRIPTION,
    inLanguage: "en",
    webFeed: "https://feeds.transistor.fm/ask-george",
    author: { "@type": "Person", name: "George P. Biniaris", url: "https://georgeyachts.com/about/george-p-biniaris" },
    publisher: { "@type": "Organization", name: "George Yachts Brokerage House", url: "https://georgeyachts.com" },
  };

  return (
    <div className={s.page}>
      <PageBreadcrumb path="/ask-george" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs items={[{ name: "Home", url: "/" }, { name: "Ask George" }]} />

      <AskGeorgeBand episodes={episodes} page />

      <section className={s.more} aria-labelledby="asked-so-far">
        <h2 id="asked-so-far">Asked so far</h2>
        {real.map((e) => (
          <article key={e.slug} className={s.episode}>
            <h3><Link href={`/blog/${e.slug}`}>{e.cardTitle}</Link></h3>
            <ul>
              {e.questions.map(([t, q]) => <li key={t}>{q}</li>)}
            </ul>
          </article>
        ))}
        <p className={s.yours}>
          Is yours missing? <Link href="/contact">Write it to me</Link>, and it may
          be the next Thursday.
        </p>
      </section>
      <Footer />
    </div>
  );
}
