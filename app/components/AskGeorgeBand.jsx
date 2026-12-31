"use client";

// Ask George, the podcast, as a band (George, 17/12/2026: "όσο πιο πάνω
// μπορούμε, να βλέπουν όλα τα επεισόδια, να κάνουν scroll, με ωραίο εφέ").
//
// One screen that plays, the questions of that episode beside it, every
// episode in a row below. A question starts the film at its own answer, so a
// client with one worry needs one press. YouTube's player and its cookies
// arrive only on a press, the same rule AskGeorgeVideo.jsx follows.
//
// The light around the screen is the cover itself, blurred: the room takes
// the colour of what is showing. A still image, so a still page costs nothing.

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import s from "./AskGeorgeBand.module.css";

// The show's own pages in the two apps (George, 29/12/2026).
const LISTEN = [
  ["Spotify", "https://open.spotify.com/show/69L98ZNmAGZ1dLoK5lpM07"],
  ["Apple Podcasts", "https://podcasts.apple.com/us/podcast/ask-george/id6848794488"],
];

const clock = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
const day = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Athens",
  });

function PlayMark({ className }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 20 22" fill="currentColor">
        <path d="M0 0l20 11L0 22z" />
      </svg>
    </span>
  );
}

export default function AskGeorgeBand({ episodes = [], page = false }) {
  const [active, setActive] = useState(0);
  const [start, setStart] = useState(null); // null = cover, a number = playing from there
  const stageRef = useRef(null);
  const railRef = useRef(null);

  const play = useCallback((index, at = 0) => {
    window.dispatchEvent(new Event("gy:film-open")); // the site's music steps aside (AmbientPlayer)
    setActive(index);
    setStart(at);
    trackEvent("podcast_play", { episode: episodes[index].number, start: at });
    const box = stageRef.current?.getBoundingClientRect();
    if (box && (box.top < 90 || box.bottom > window.innerHeight)) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      stageRef.current.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
    }
  }, [episodes]);

  const nudge = useCallback((dir) => {
    const rail = railRef.current;
    const card = rail?.querySelector("li");
    if (card) rail.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: "smooth" });
  }, []);

  if (episodes.length === 0) return null;

  const ep = episodes[active];
  const Title = page ? "h1" : "h2";
  const questions = ep.questions || [];
  // The question now playing: the last one that starts at or before this second.
  const now = start === null ? -1 : questions.filter(([t]) => t <= start).length - 1;

  return (
    <section className={s.band} aria-labelledby="ask-george-title">
      <div className={s.glow} aria-hidden="true">
        <Image key={ep.poster} src={ep.poster} alt="" fill sizes="320px" />
      </div>

      <div className={s.inner}>
        <header className={s.head}>
          <p className={s.eyebrow}>{episodes.length > 2 ? "The podcast, every Thursday" : "The new podcast"}</p>
          <Title id="ask-george-title" className={s.title}>Ask George</Title>
          <p className={s.lede}>
            What careful clients ask me before a week on a crewed yacht in
            Greece. I answer it myself, in about ten minutes.
          </p>
          {page && (
            <p className={s.apps}>
              {LISTEN.map(([app, href]) => (
                <a key={app} href={href} target="_blank" rel="noopener" onClick={() => trackEvent("podcast_app", { app })}>
                  Listen on {app}
                </a>
              ))}
            </p>
          )}
        </header>

        <div className={s.theatre}>
          <div className={s.stage} ref={stageRef} data-gy-film>
            {start !== null ? (
              <iframe
                ref={(el) => el?.focus({ preventScroll: true })}
                key={`${ep.videoId}-${start}`}
                src={`https://www.youtube-nocookie.com/embed/${ep.videoId}?autoplay=1&rel=0&start=${start}`}
                title={ep.title}
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                allowFullScreen
              />
            ) : (
              <button type="button" className={s.cover} onClick={() => play(active)} aria-label={`Play episode ${ep.number}, ${ep.cardTitle}`}>
                <Image
                  src={ep.poster}
                  alt={`George P. Biniaris on the cover of Ask George, episode ${ep.number}, ${ep.cardTitle}`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 800px"
                />
                <PlayMark className={s.play} />
              </button>
            )}
          </div>

          <div className={s.side}>
            <p className={s.sideTop}>
              Episode {ep.number} <span>{questions.length} questions</span> <span>{day(ep.uploadDate)}</span>
            </p>
            <h3 className={s.sideTitle}>{ep.promise || ep.cardTitle}</h3>
            {/* Lenis owns the page's wheel; this list keeps its own. */}
            <ol className={s.questions} data-lenis-prevent data-gy-film>
              {questions.map(([t, q], i) => (
                <li key={t}>
                  <button type="button" className={s.question} data-on={i === now || undefined} aria-current={i === now || undefined} onClick={() => play(active, t)}>
                    <span className={s.time}>{clock(t)}</span>
                    <span>{q}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {episodes.length > 1 && (
          <div className={s.railwrap}>
            <div className={s.railhead}>
              <h3 className={s.railtitle}>All episodes</h3>
              <div className={s.nav}>
                <button type="button" aria-label="Previous episodes" onClick={() => nudge(-1)}>&larr;</button>
                <button type="button" aria-label="More episodes" onClick={() => nudge(1)}>&rarr;</button>
              </div>
            </div>
            <ul className={page ? `${s.rail} ${s.grid}` : s.rail} ref={railRef} data-gy-film>
              {episodes.map((e, i) => (
                <li key={e.slug} className={s.card} data-on={i === active || undefined}>
                  <button type="button" className={s.shot} disabled={e.sample} onClick={() => play(i)} aria-label={`Play episode ${e.number}, ${e.cardTitle}`}>
                    <Image src={e.poster} alt="" fill sizes="(max-width: 767px) 78vw, 340px" />
                    <PlayMark className={s.miniplay} />
                    <span className={s.length}>{e.sample ? "Sample" : clock(e.durationSeconds)}</span>
                  </button>
                  <p className={s.cardmeta}>Episode {e.number} <span>{day(e.uploadDate)}</span></p>
                  <h4 className={s.cardname}>
                    {e.sample ? e.cardTitle : <Link href={`/blog/${e.slug}`}>{e.cardTitle}</Link>}
                  </h4>
                </li>
              ))}
            </ul>
          </div>
        )}

        <footer className={s.foot}>
          <p>The questions are read by an AI voice. Every answer is mine, in my own voice.</p>
          <p className={s.links}>
            <Link href={`/blog/${ep.slug}`}>Read this interview</Link>
            <Link href="/inquiry">Ask me yours</Link>
            {!page && episodes.length > 1 && <Link href="/ask-george">All episodes</Link>}
          </p>
        </footer>
      </div>
    </section>
  );
}
