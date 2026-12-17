// Ask George, the video podcast (George, 17/12/2026). One entry per episode,
// keyed by the slug of the interview it belongs to. The chapters live in the
// YouTube description, where Google reads them for a YouTube-hosted film.
//
// `live` stays false until the film is PUBLIC on YouTube. While it is false
// the page renders exactly as before, with no player and no VideoObject.
export const ASK_GEORGE_EPISODES = {
  "ask-george-greek-yacht-week-goes-wrong": {
    live: true,
    number: 1,
    videoId: "ob1FeVnj6gU",
    title: "What If Your Greek Yacht Charter Goes Wrong? A Broker Answers",
    description:
      "George P. Biniaris, Founder and Managing Broker of George Yachts Brokerage House, answers nine questions every careful client asks before a crewed week in Greece. The questions are read by an AI voice. Every answer is George's own, in his own voice.",
    poster: "/images/ask-george/ep01-what-if-it-goes-wrong.jpg",
    uploadDate: "2026-12-17T20:32:00+02:00",
    durationSeconds: 613,
  },
};

export function getAskGeorgeEpisode(slug) {
  const ep = ASK_GEORGE_EPISODES[slug];
  if (!ep) return null;
  return ep.live || process.env.ASK_GEORGE_PREVIEW === "1" ? ep : null;
}

export function askGeorgeVideoSchema(ep, slug) {
  const page = `https://georgeyachts.com/blog/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${page}#video`,
    name: ep.title,
    description: ep.description,
    thumbnailUrl: `https://georgeyachts.com${ep.poster}`,
    uploadDate: ep.uploadDate,
    duration: `PT${Math.floor(ep.durationSeconds / 60)}M${ep.durationSeconds % 60}S`,
    embedUrl: `https://www.youtube.com/embed/${ep.videoId}`,
    inLanguage: "en",
  };
}
