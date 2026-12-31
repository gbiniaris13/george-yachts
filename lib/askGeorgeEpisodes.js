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
    cardTitle: "What if it goes wrong?",
    promise: "Who you call, what the contract gives you, and whose side I am on.",
    // The same times as the chapters in the YouTube description.
    questions: [
      [17, "Has anything ever broken during one of your charters?"],
      [70, "It's eleven at night, and something is wrong. Who do we call?"],
      [116, "What if we don't get along with someone in the crew?"],
      [176, "What happens if the yacht breaks down?"],
      [227, "So, what does the contract give us?"],
      [317, "The owner pays you. Whose side are you on?"],
      [369, "What do you check before we arrive?"],
      [457, "It's a lot of money, for something we've never done. What do you tell us?"],
      [531, "What can we do, so that the week goes well?"],
    ],
  },
  // Episode 2. Goes live only on George's word, Thursday 24/12/2026: put the
  // YouTube id and the hour, then live: true.
  "what-americans-get-wrong-crewed-week-greece": {
    live: true,
    number: 2,
    videoId: "zx1CvxSxex8",
    title: "Can the Crew Hear You at Night? Yacht Questions Nobody Asks",
    description:
      "George P. Biniaris, Founder and Managing Broker of George Yachts Brokerage House, answers the nine questions first-time guests are too embarrassed to ask before a crewed yacht week in Greece. The questions are read by an AI voice. Every answer is George's own, in his own voice.",
    poster: "/images/ask-george/ep02-too-embarrassed-to-ask.jpg",
    uploadDate: "2026-12-24T13:49:00+02:00",
    durationSeconds: 514,
    cardTitle: "Too embarrassed to ask?",
    promise: "The crew, the toilet paper, the money, and what they can hear at night.",
    // The same times as the chapters in the YouTube description.
    questions: [
      [19, "We've never been on a yacht. Will the crew laugh at us?"],
      [66, "How rich do we have to be?"],
      [122, "Can we really not flush the toilet paper?"],
      [188, "Can we walk around half naked, or is that rude?"],
      [229, "Can the crew hear us at night?"],
      [279, "Do we have to invite the crew to dinner?"],
      [329, "What if we're bored by day three?"],
      [382, "What if the two couples have a fight?"],
      [430, "What mistake do first-timers make?"],
    ],
  },
  // Episode 3, public on YouTube on Thursday 31/12/2026.
  "ask-george-where-does-our-money-go": {
    live: true,
    number: 3,
    videoId: "Kx4mi0kJCuM",
    title: "Who Holds Your Money When You Charter a Yacht in Greece?",
    description:
      "George P. Biniaris, Founder and Managing Broker of George Yachts Brokerage House, answers nine questions about the money before a crewed yacht week in Greece: who holds it, when the owner is paid, and what the APA is for. The questions are read by an AI voice. Every answer is George's own, in his own voice.",
    poster: "/images/ask-george/ep03-where-does-our-money-go.jpg",
    uploadDate: "2026-12-31T11:40:00+02:00",
    durationSeconds: 766,
    cardTitle: "Where does our money go?",
    promise: "Who holds it, when the owner is paid, and whether anyone takes a cut.",
    // The letter to the clients waits for Monday (George, 29/12/2026).
    letterFrom: "2027-01-04T00:00:00+02:00",
    // The same times as the chapters in the YouTube description.
    questions: [
      [33, "Do you make more money if we pick the more expensive yacht?"],
      [106, "Have you ever told a client not to take a yacht?"],
      [190, "We sign, and we pay half. Who is holding our money?"],
      [264, "When does the owner actually get paid?"],
      [335, "What is the APA, and why do we pay it up front?"],
      [422, "Does the captain or the chef get a cut of our shopping?"],
      [512, "What if the money runs out in the middle of the week?"],
      [593, "What cost surprises people the most?"],
      [637, "What should we check before we send money to any broker?"],
    ],
  },
};

// The episode letter (George, 19/12/2026): every full episode goes once to
// the clients' list, by itself, the first sending day after it is live here.
// `live: false` turns it into a preview that reaches George only.
// `fromEpisode` is the first episode that gets a letter.
export const ASK_GEORGE_LETTER = {
  live: true,
  streams: ["bridge"],
  fromEpisode: 2,
  maxAgeDays: 10,
  // The Helm link: before each letter, direct clients with a request in one
  // of these states join the clients' list (lib/newsletter/helm-sync.js).
  // Unsubscribed and suppressed addresses are never added back.
  helmStatuses: ["sent", "in_conversation", "won"],
};

// The homepage band. George unfroze the site on 17/12/2026. Set to false and
// the band renders nothing.
export const ASK_GEORGE_BAND_LIVE = true;

export function askGeorgeBandOn() {
  return ASK_GEORGE_BAND_LIVE || process.env.ASK_GEORGE_PREVIEW === "1";
}

// Empty places for the coming Thursdays, so the row can be judged full. They
// exist only on George's own computer (ASK_GEORGE_SAMPLES=1) and say so.
const SAMPLES = [
  [2, "2026-12-24"],
  [3, "2026-12-31"],
  [4, "2027-01-07"],
  [5, "2027-01-14"],
].map(([number, day]) => ({
  slug: `sample-${number}`,
  sample: true,
  number,
  cardTitle: "Your next question",
  poster: `/images/ask-george/sample/ep0${number}.jpg`,
  uploadDate: `${day}T15:00:00+02:00`,
}));

/** Newest first. Empty while the band is off. */
export function listAskGeorgeEpisodes() {
  if (!askGeorgeBandOn()) return [];
  const real = Object.entries(ASK_GEORGE_EPISODES)
    .filter(([, ep]) => ep.live)
    .map(([slug, ep]) => ({ slug, ...ep }))
    .sort((a, b) => b.number - a.number);
  return process.env.ASK_GEORGE_SAMPLES === "1" ? [...real, ...SAMPLES] : real;
}

// /ask-george opens by itself with the second episode. With one, it would say
// what the interview already says, on a second address.
export function askGeorgeHubOn() {
  return listAskGeorgeEpisodes().length > 1;
}

export function getAskGeorgeEpisode(slug) {
  const ep = ASK_GEORGE_EPISODES[slug];
  if (!ep) return null;
  return ep.live || process.env.ASK_GEORGE_PREVIEW === "1" ? ep : null;
}

export function askGeorgeVideoSchema(ep, slug, transcript) {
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
    ...(transcript ? { transcript } : {}),
  };
}
