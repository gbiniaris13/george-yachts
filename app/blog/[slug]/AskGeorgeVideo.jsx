"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * The Ask George film inside its own interview. A poster and a play control:
 * YouTube's player and its cookies arrive only on the click, the same rule
 * the yacht walkthroughs follow (see YachtVideo.jsx).
 */
export default function AskGeorgeVideo({ episode }) {
  const [playing, setPlaying] = useState(false);
  const mins = Math.round(episode.durationSeconds / 60);

  return (
    <section aria-label="Listen to the interview" style={{ margin: "0 0 56px" }}>
      <p
        style={{
          fontFamily: "var(--gy-font-ui)",
          fontSize: "10px",
          fontWeight: 500,
          letterSpacing: "0.32em",
          textTransform: "uppercase",
          color: "#DAA110",
          margin: "0 0 14px",
        }}
      >
        Listen to the interview
      </p>
      <div
        style={{
          position: "relative",
          aspectRatio: "16 / 9",
          background: "#000",
          border: "1px solid rgba(218,161,16,0.22)",
          overflow: "hidden",
        }}
      >
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${episode.videoId}?autoplay=1&rel=0`}
            title={episode.title}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
          />
        ) : (
          <button
            type="button"
            data-gy-film
            onClick={() => {
              window.dispatchEvent(new Event("gy:film-open")); // the site's music steps aside (AmbientPlayer)
              setPlaying(true);
            }}
            aria-label={`Play the interview, ${mins} minutes`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", padding: 0, border: 0, background: "none", cursor: "pointer" }}
          >
            <Image
              src={episode.poster}
              alt={`George P. Biniaris on the cover of Ask George, episode ${episode.number}, ${episode.cardTitle}`}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              style={{ objectFit: "cover" }}
            />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "4%", // the right corner carries the episode line of the cover
                bottom: "6%",
                width: "clamp(36px, 9%, 62px)",
                aspectRatio: "1",
                borderRadius: "50%",
                background: "#DAA110",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 6px 24px rgba(0,0,0,0.35)",
              }}
            >
              <svg viewBox="0 0 20 22" fill="#0D1B2A" style={{ width: "32%", marginLeft: "6%" }}>
                <path d="M0 0l20 11L0 22z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <p
        style={{
          fontFamily: "var(--gy-font-ui)",
          fontSize: 14,
          lineHeight: 1.6,
          color: "rgba(248,245,240,0.65)",
          margin: "14px 0 0",
        }}
      >
        {mins} minutes. The questions are read by an AI voice. Every answer is mine, in my own voice.
      </p>
    </section>
  );
}
