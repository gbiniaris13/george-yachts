// Visitor ping: keeps the day counters in KV. Sends nothing to Telegram.
// Uses Vercel's free x-vercel-ip-country header for geo-detection
//
// 2026-05-12: added Telegram dedup (one alert per IP per 4 hours).
//
// 2026-11-06: the Telegram alert is gone from this route. George was
// getting two arrival messages for every visit: this one ("New Visitor")
// and the fuller card from /api/track. This one had no way to tell a
// person from a machine, so it also fired for every crawler: in the week
// before the change that was about a hundred messages a day, two thirds
// of them for Meta, Microsoft, Amazon and Google bots. The one arrival
// message now comes from /api/track, which knows the network, the device
// and the browser, and stays silent for machines.
//
// The counters stay: they cost nothing and other tools may read them.

//
// 2026-12-03 (George): the count of arrivals, kept for good. One small hash a
// day: how many, from which country, from where. No IP, no id, no time, nothing
// on the device. The old `stats:` counters below are purged after a week by the
// daily summary, so nothing could be compared month to month. Production only:
// previews share the same store.

export const runtime = 'edge';

import { kvIncr, kvHincrby, todayKey } from '@/lib/kv';

const BOT = /bot|crawl|spider|slurp|headless|preview|monitor|facebookexternalhit|lighthouse/i;
const SOURCES = [
  [/(^|\.)google\./, 'Google'], [/(^|\.)bing\.com$/, 'Bing'], [/duckduckgo/, 'DuckDuckGo'], [/(^|\.)yahoo\./, 'Yahoo'],
  [/chatgpt\.com$|openai\.com$/, 'ChatGPT'], [/perplexity\.ai$/, 'Perplexity'], [/claude\.ai$/, 'Claude'], [/copilot/, 'Copilot'],
  [/instagram\.com$/, 'Instagram'], [/facebook\.com$|fb\.me$/, 'Facebook'], [/linkedin\.com$|lnkd\.in$/, 'LinkedIn'],
  [/pinterest\./, 'Pinterest'], [/tiktok\.com$/, 'TikTok'], [/reddit\.com$/, 'Reddit'], [/(^|\.)(x|twitter|t)\.co(m)?$/, 'X'],
];
// The assistants and search engines by name, every other site as one number.
function sourceBucket(host) {
  const h = String(host || '').toLowerCase();
  if (!h || h === 'direct') return 'Direct';
  if (/^gemini\.google\.com$/.test(h)) return 'Gemini';
  for (const [re, name] of SOURCES) if (re.test(h)) return name;
  return 'Other site';
}

export async function POST(request) {
  try {
    const country = request.headers.get('x-vercel-ip-country') || '??';

    let body = {};
    try { body = await request.json(); } catch {}

    const page = body.page || '/';
    const referrer = body.referrer || 'Direct';
    const date = todayKey();

    const own = /(^|\.)command\.georgeyachts\.com$|^gy-command/.test(String(referrer));
    const arrivals = [];
    if (process.env.VERCEL_ENV === 'production' && !own) {
      const key = `arrivals:${date}`;
      if (BOT.test(request.headers.get('user-agent') || '')) arrivals.push(kvHincrby(key, 'declared_bots'));
      else arrivals.push(
        kvHincrby(key, 'total'),
        kvHincrby(key, `country:${/^[A-Z]{2}$/.test(country) ? country : '??'}`),
        kvHincrby(key, `source:${sourceBucket(referrer)}`),
      );
    }

    await Promise.allSettled([
      ...arrivals,
      kvIncr(`stats:${date}:visitors`),
      kvHincrby(`stats:${date}:countries`, country),
      kvHincrby(`stats:${date}:pages`, page),
      kvHincrby(`stats:${date}:sources`, referrer),
    ]);

    return new Response('OK', { status: 200 });
  } catch {
    return new Response('OK', { status: 200 });
  }
}
