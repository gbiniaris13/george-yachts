// /app/api/track/route.js
// Visitor tracking API — real-time Telegram alerts + CRM enrichment.
//
// 2026-05-14 visitor-intelligence rebuild. New event surface:
//   new_visit / page_view / hot_lead / lead_captured / session_end  (existing)
//   scroll_depth / cta_click / copy_event / print_event              (new)
//
// New enrichment layers (all graceful no-ops if API key missing):
//   • Vercel Edge geo: lat / lng / region / postal / timezone
//   • IP enrichment via IPinfo or ipapi.co fallback → company / ASN
//   • Email enrichment via Apollo or Hunter on lead_captured
//   • Premium-yacht weighting (rate ≥ €100k/week)
//   • Composite hot-score (lib/hot-score.js) with explanation
//   • Device tier classification (lib/device-tier.js)

import { kvGet, kvSet } from '@/lib/kv';
import { enrichIP } from '@/lib/ip-enrich';
import { enrichEmail } from '@/lib/email-enrich';
import { countPremiumViews } from '@/lib/premium-yachts';
import { computeHotScore, isHotLead } from '@/lib/hot-score';
import { parseUserAgent, scoreDeviceTier } from '@/lib/device-tier';
import { machineReason, hasActivity } from '@/lib/dailyReport';
import { isPrivateRelay } from '@/lib/relay';
import { linkedContact } from '@/lib/visitHistory';
import { HOT_FROM, bestVisit, visitScore, yachtsSeenBefore } from '@/lib/visitScore';
import { CONTACT_CTAS, arrivalCard, contactCard, hotCard, leftCard } from '@/lib/visitorCards';

export const dynamic = 'force-dynamic';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

// Per-event dedup TTL (seconds).
const TG_DEDUP_TTL = {
  new_visit: 4 * 60 * 60,
  hot_lead: 60 * 60,
  lead_captured: 60 * 60,
  session_end: 60 * 60,
  client_back: 6 * 60 * 60,
  contact_tap: 30 * 60,
};

// `who` = the visitor's own id when there is one, the IP when there is not.
// A phone changes IP between wifi and mobile, and two people can share one.
async function shouldFireTelegram(eventName, who) {
  if (!who || who === 'unknown') return true;
  const ttl = TG_DEDUP_TTL[eventName] ?? 60 * 60;
  const key = `track:tg-dedup:${eventName}:${who}`;
  try {
    const already = await kvGet(key);
    if (already) return false;
    await kvSet(key, '1', ttl);
    return true;
  } catch {
    return true;
  }
}

// CRM Supabase connection (write leads + sessions to GY Command)
const CRM_SUPABASE_URL = process.env.CRM_SUPABASE_URL;
const CRM_SUPABASE_KEY = process.env.CRM_SUPABASE_SERVICE_KEY;

// 2026-11-19: where visitor sessions are written and read.
// CRM_SUPABASE_* still names the project the CRM left in June 2026, so
// from 3 June every session landed in a database nobody looked at: the
// CRM's Visitors page, its Monday report and its visitor intelligence all
// read the live project and saw nothing new for five months. Sessions now
// follow GYC_SUPABASE_*, the name lib/socialPolicy.js already uses for the
// live CRM. Only sessions move. Contacts, activities and notifications
// keep their existing path here, because the forms also reach the live
// CRM through its own webhooks and writing them twice into one database
// is a separate decision. The fallback keeps local dev working.
const SESSIONS_URL = process.env.GYC_SUPABASE_URL || CRM_SUPABASE_URL;
const SESSIONS_KEY = process.env.GYC_SUPABASE_SERVICE_ROLE_KEY || CRM_SUPABASE_KEY;

async function writeToCRM(table, data) {
  const url = table === 'sessions' ? SESSIONS_URL : CRM_SUPABASE_URL;
  const key = table === 'sessions' ? SESSIONS_KEY : CRM_SUPABASE_KEY;
  if (!url || !key) return null;
  try {
    const res = await fetch(`${url}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        'apikey': key,
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation',
      },
      body: JSON.stringify(data),
    });
    if (res.ok) return await res.json();
    return null;
  } catch { return null; }
}

// The earlier sessions of this browser, newest first. One read answers three
// questions: has it been here, has it ever acted, did it send a request.
async function priorSessions(visitorId) {
  if (!SESSIONS_URL || !SESSIONS_KEY || !visitorId) return [];
  try {
    const cols = 'session_id,started_at,ended_at,referrer,pages_visited,yachts_viewed,time_on_site,active_seconds,mouse_samples,scroll_deep,cta_clicks,copy_events,contact_id,last_cta,print_events,is_return_visitor,cost_calc_used,yacht_finder_used,compare_used,pricing_calendar_used';
    const res = await fetch(
      `${SESSIONS_URL}/rest/v1/sessions?visitor_id=eq.${encodeURIComponent(visitorId)}&select=${cols}&order=started_at.desc&limit=60`,
      {
        headers: { 'apikey': SESSIONS_KEY, 'Authorization': `Bearer ${SESSIONS_KEY}` },
        signal: AbortSignal.timeout(4000),
      }
    );
    if (!res.ok) return [];
    const rows = await res.json();
    return Array.isArray(rows) ? rows : [];
  } catch { return []; }
}

// 2026-11-06: a browser that keeps coming back and never does anything is
// a monitor or a tab on auto-refresh, not a visitor (one of these loaded
// the homepage 29 times in 8 days and pinged Telegram each time). True
// when the last visits of this browser, three or more, left no trace of a
// person. Any doubt or error answers false, so a real visitor still pings.
function returnsWithoutEverActing(rows) {
  const last = rows.slice(0, 6);
  return last.length >= 3 && !last.some(hasActivity);
}

// 2026-12-03 (George): the request this browser sent, when it sent one. The
// Helm writes the client's contact on the sessions of the visitor id that came
// with the form, so recognising them is a lookup, never a guess. Light columns
// only, and no answer on any doubt.
async function helmRequestOf(contactId) {
  if (!SESSIONS_URL || !SESSIONS_KEY || !contactId) return null;
  try {
    const res = await fetch(
      `${SESSIONS_URL}/rest/v1/helm_requests?contact_id=eq.${encodeURIComponent(contactId)}&select=id,client_name,client_surname,status,created_at&order=created_at.desc&limit=1`,
      {
        headers: { 'apikey': SESSIONS_KEY, 'Authorization': `Bearer ${SESSIONS_KEY}` },
        signal: AbortSignal.timeout(3000),
      }
    );
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) ? rows[0] || null : null;
  } catch { return null; }
}

// Read the current session row (used by page_view to merge arrays + recompute score).
async function getCRMSession(sessionId) {
  if (!SESSIONS_URL || !SESSIONS_KEY || !sessionId) return null;
  try {
    const res = await fetch(
      `${SESSIONS_URL}/rest/v1/sessions?session_id=eq.${encodeURIComponent(sessionId)}&select=*&limit=1`,
      {
        headers: {
          'apikey': SESSIONS_KEY,
          'Authorization': `Bearer ${SESSIONS_KEY}`,
        },
      }
    );
    if (!res.ok) return null;
    const rows = await res.json();
    return rows?.[0] || null;
  } catch { return null; }
}

async function updateCRMSession(sessionId, patch) {
  if (!SESSIONS_URL || !SESSIONS_KEY || !sessionId) return null;
  try {
    const url = `${SESSIONS_URL}/rest/v1/sessions?session_id=eq.${encodeURIComponent(sessionId)}`;
    const res = await fetch(url, {
      method: 'PATCH',
      headers: {
        'apikey': SESSIONS_KEY,
        'Authorization': `Bearer ${SESSIONS_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(patch),
    });
    return res.ok ? true : null;
  } catch { return null; }
}

async function findCRMContact(email) {
  if (!CRM_SUPABASE_URL || !CRM_SUPABASE_KEY || !email) return null;
  try {
    const res = await fetch(`${CRM_SUPABASE_URL}/rest/v1/contacts?email=eq.${encodeURIComponent(email)}&limit=1`, {
      headers: {
        'apikey': CRM_SUPABASE_KEY,
        'Authorization': `Bearer ${CRM_SUPABASE_KEY}`,
      },
    });
    if (res.ok) {
      const data = await res.json();
      return data?.[0] || null;
    }
    return null;
  } catch { return null; }
}

async function getHotStageId() {
  if (!CRM_SUPABASE_URL || !CRM_SUPABASE_KEY) return null;
  try {
    const res = await fetch(`${CRM_SUPABASE_URL}/rest/v1/pipeline_stages?name=eq.Hot&limit=1`, {
      headers: {
        'apikey': CRM_SUPABASE_KEY,
        'Authorization': `Bearer ${CRM_SUPABASE_KEY}`,
      },
    });
    if (res.ok) {
      const data = await res.json();
      return data?.[0]?.id || null;
    }
    return null;
  } catch { return null; }
}

// Country code → flag emoji
function countryFlag(code) {
  if (!code || code.length !== 2) return '\u{1F30D}';
  const upper = code.toUpperCase();
  return String.fromCodePoint(...[...upper].map(c => 0x1F1E6 + c.charCodeAt(0) - 65));
}

// Country code → full name
function countryName(code) {
  const names = {
    GR: 'Greece', US: 'United States', GB: 'United Kingdom', DE: 'Germany',
    FR: 'France', IT: 'Italy', ES: 'Spain', NL: 'Netherlands', CH: 'Switzerland',
    AT: 'Austria', BE: 'Belgium', SE: 'Sweden', NO: 'Norway', DK: 'Denmark',
    FI: 'Finland', PT: 'Portugal', IE: 'Ireland', PL: 'Poland', CZ: 'Czech Republic',
    RO: 'Romania', BG: 'Bulgaria', HR: 'Croatia', HU: 'Hungary', TR: 'Turkey',
    RU: 'Russia', CY: 'Cyprus', MT: 'Malta', LU: 'Luxembourg', AE: 'UAE',
    SA: 'Saudi Arabia', QA: 'Qatar', BH: 'Bahrain', KW: 'Kuwait', OM: 'Oman',
    IL: 'Israel', EG: 'Egypt', AU: 'Australia', NZ: 'New Zealand', CA: 'Canada',
    MX: 'Mexico', BR: 'Brazil', AR: 'Argentina', JP: 'Japan', CN: 'China',
    KR: 'South Korea', IN: 'India', SG: 'Singapore', HK: 'Hong Kong', TH: 'Thailand',
    ZA: 'South Africa', NG: 'Nigeria', KE: 'Kenya', MC: 'Monaco', ME: 'Montenegro',
    AL: 'Albania', RS: 'Serbia', BA: 'Bosnia',
  };
  return names[code?.toUpperCase()] || code || 'Unknown';
}

// Source classifier — turns a raw referrer URL into a clean channel label.
function classifySource(rawReferrer) {
  if (!rawReferrer) return 'Direct / Bookmark';
  const r = rawReferrer.toLowerCase();
  if (r.includes('google.')) return 'Google Search';
  if (r.includes('bing.')) return 'Bing';
  if (r.includes('duckduckgo.')) return 'DuckDuckGo';
  if (r.includes('chatgpt.com') || r.includes('chat.openai.com')) return 'ChatGPT';
  if (r.includes('perplexity.ai')) return 'Perplexity';
  if (r.includes('claude.ai')) return 'Claude';
  if (r.includes('gemini.google.com') || r.includes('bard.google.com')) return 'Gemini';
  if (r.includes('instagram.')) return 'Instagram';
  if (r.includes('facebook.') || r.includes('fb.me')) return 'Facebook';
  if (r.includes('linkedin.')) return 'LinkedIn';
  if (r.includes('twitter.') || r.includes('x.com')) return 'Twitter/X';
  if (r.includes('tiktok.')) return 'TikTok';
  if (r.includes('youtube.')) return 'YouTube';
  if (r.includes('reddit.')) return 'Reddit';
  if (r.includes('whatsapp.')) return 'WhatsApp';
  if (r.includes('telegram.')) return 'Telegram';
  if (r.includes('forbes.com')) return 'Forbes';
  try {
    return new URL(rawReferrer).hostname;
  } catch {
    return 'Unknown';
  }
}

// Send Telegram message. A card that Telegram cannot parse goes out as plain
// text: a message George can read beats a pretty one that never arrives.
async function sendTelegram(text, mode = 'Markdown') {
  if (!BOT_TOKEN || !CHAT_ID) return;
  const post = (body) => fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: CHAT_ID, disable_web_page_preview: true, ...body }),
  });
  try {
    const res = await post({ text, parse_mode: mode });
    if (res.status === 400) {
      const plain = mode === 'HTML'
        ? text.replace(/<a href="([^"]+)">([^<]*)<\/a>/g, '$2: $1').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
        : text;
      await post({ text: plain });
    }
  } catch (e) {
    console.error('Telegram send error:', e);
  }
}

function formatDuration(seconds) {
  if (!seconds || seconds < 5) return 'just arrived';
  if (seconds < 60) return `${Math.round(seconds)}s`;
  const min = Math.floor(seconds / 60);
  const sec = Math.round(seconds % 60);
  return sec > 0 ? `${min}m ${sec}s` : `${min}m`;
}

// 2026-05-14 — visitor sessions were reporting impossibly long
// durations (264m, 170m) because timeOnSite was the raw wall-clock
// "time since session start" — including hours of an idle background
// tab. We now ALWAYS prefer activeSeconds (foreground/active time
// only — already tracked client-side via visibilitychange). When
// activeSeconds isn't supplied (pre-2026-05-14 sessions) we still
// hard-cap at 90 minutes so a single session can't claim more than
// a long lunch's worth of attention.
//
// MAX_SESSION_SECONDS is intentionally generous — a UHNW prospect
// comparing 3 yachts + reading a Forbes-cited blog can spend 60-80m
// genuinely; we cap at 90 to allow that ceiling while killing the
// "tab parked since morning" inflation.
const MAX_SESSION_SECONDS = 90 * 60;

function sanitizeTimeOnSite(timeOnSite, activeSeconds) {
  const tos = Math.max(0, Math.round(Number(timeOnSite) || 0));
  const active =
    typeof activeSeconds === 'number' && Number.isFinite(activeSeconds)
      ? Math.max(0, Math.round(activeSeconds))
      : null;
  // Prefer activeSeconds when we have it — that's foreground time
  // only, which is the closest we get to "real engagement time".
  let canonical = active !== null ? active : tos;
  if (canonical > MAX_SESSION_SECONDS) {
    canonical = MAX_SESSION_SECONDS;
  }
  return canonical;
}

export async function POST(request) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  try {
    const body = await request.json();
    const {
      event, sessionId, page,
      yachtsViewed, yachtSlugs, timeOnSite, activeSeconds, hiddenSeconds,
      referrer, isTest, leadData,
      attribution, client: clientSignals,
      intentFlags, tallies,
      depth, cta,
    } = body;
    // 2026-12-03: `anon` = this visit may be counted, not remembered
    // (lib/visitMode.js). The server then keeps no id, no city, no language
    // and no click id, whatever the browser sent. Pages cached before this
    // change send no flag and behave as they did.
    const anon = body.anon === true;
    const visitorId = !anon && typeof body.visitorId === 'string' && /^[A-Za-z0-9-]{8,64}$/.test(body.visitorId) ? body.visitorId : null;

    // IP
    const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';

    // Geo from Vercel Edge
    const countryCode = request.headers.get('x-vercel-ip-country') || '';
    const city = anon ? '' : request.headers.get('x-vercel-ip-city') || '';
    const region = anon ? '' : request.headers.get('x-vercel-ip-country-region') || '';
    const postal = anon ? '' : request.headers.get('x-vercel-ip-postal-code') || '';
    const lat = anon ? '' : request.headers.get('x-vercel-ip-latitude') || '';
    const lng = anon ? '' : request.headers.get('x-vercel-ip-longitude') || '';
    const tz = anon ? '' : request.headers.get('x-vercel-ip-timezone') || '';
    const acceptLang = request.headers.get('accept-language') || '';
    const ua = request.headers.get('user-agent') || '';

    const uaParsed = parseUserAgent(ua);
    const device = uaParsed.os.includes('iOS') || uaParsed.os.includes('Android')
      ? { type: uaParsed.os === 'iOS' ? 'iPhone/iPad' : uaParsed.os, icon: '\u{1F4F1}' }
      : uaParsed.os === 'Windows'
        ? { type: 'Windows PC', icon: '\u{1F5A5}️' }
        : uaParsed.os === 'macOS'
          ? { type: 'Mac', icon: '\u{1F4BB}' }
          : { type: uaParsed.os || 'Desktop', icon: '\u{1F4BB}' };

    const deviceTier = scoreDeviceTier({
      os: uaParsed.os,
      dpr: clientSignals?.dpr,
      cores: clientSignals?.cores,
      screen_w: clientSignals?.screen_w,
      memory_gb: clientSignals?.memory_gb,
    });

    const flag = countryFlag(countryCode);
    const country = countryName(countryCode);
    const decodedCity = city ? decodeURIComponent(city) : '';
    const decodedRegion = region ? decodeURIComponent(region) : '';
    const decodedPostal = postal ? decodeURIComponent(postal) : '';
    const testLabel = isTest ? '\u{1F9EA} TEST\n\n' : '';
    const who = visitorId || ip;

    // 2026-12-03 (George): the score out of 100 of the visit as it stands, and
    // the one "hot" card it may earn. `live` is the row with what this event
    // just said. A card needs a score, not a tab left open for five minutes.
    const scoreOf = (live, earlier = []) => visitScore({ ...live, yachts_again: yachtsSeenBefore(live, earlier) });
    const tellIfHot = async (live, attributionNow) => {
      if (machineReason(live)) return;
      // The earlier visits can add at most 8 points: no read when they cannot matter.
      if (visitScore(live).score < HOT_FROM - 8) return;
      // Right after sending the form they are a request, not a reader.
      const client = live.contact_id ? await helmRequestOf(live.contact_id) : null;
      if (client && Date.now() - Date.parse(client.created_at) < 30 * 60 * 1000) return;
      const earlier = live.visitor_id ? (await priorSessions(live.visitor_id)).filter((r) => r.session_id !== sessionId) : [];
      const result = scoreOf(live, earlier);
      if (result.score < HOT_FROM || !(await shouldFireTelegram('hot_lead', live.visitor_id || who))) return;
      await sendTelegram(testLabel + hotCard({
        client, score: result, flag, country, city: decodedCity, region: decodedRegion, anon, tz: deviceTz,
        relay: isPrivateRelay({ network: live.ip_company, browser: uaParsed.browser }),
        source: live.referrer || classifySource(referrer || ''), attribution: attributionNow,
        seconds: live.active_seconds ?? live.time_on_site, yachts: live.yachts_viewed, premium: live.premium_yacht_views,
        trail: live.pages_visited || [], history: earlier, sourceOf: (r) => r.referrer,
      }), 'HTML');
    };

    // Locale derivation
    const browserLanguage = anon ? null : (clientSignals?.language)
      || (acceptLang.split(',')[0] || '').split(';')[0].trim()
      || null;
    const deviceTz = !anon && typeof clientSignals?.timezone === 'string' ? clientSignals.timezone.slice(0, 60) : null;

    // --- EVENT: New Visitor ---
    // 'identify' is the same row, completed: the visitor accepted the visit
    // memory after arriving. No card, George already has the arrival.
    if (event === 'new_visit' || event === 'identify') {
      const source = classifySource(referrer);
      const sourceUrl = referrer || null;

      // IP enrichment (graceful — null on miss).
      const ipEnrich = await enrichIP(ip);

      // Skip Telegram entirely for known bots / hosting / Tor / headless
      // browsers / scrapers with NO engagement signal. The is_hosting
      // flag is now decorated in lib/ip-enrich.js using the DC ASN
      // hit-list (Azure / AWS / GCP / DigitalOcean / Linode / etc), so
      // this gate finally catches Microsoft Corporation (AS8075) traffic
      // that previously slipped through with is_hosting=null.
      //
      // 2026-11-06: the person-or-machine question is now answered by the
      // same rule the daily email uses (lib/dailyReport.js), so Telegram
      // and the email agree. Two things change. The crawlers the old test
      // missed are silenced: Meta's (264 visits in 8 days, never flagged
      // as hosting), headless browsers with a software renderer, Linux
      // desktops. And real people the old test silenced now ping: Safari
      // behind iCloud Private Relay and Deutsche Telekom home lines were
      // both read as "hosting".
      const machineAtArrival = machineReason({
        ip_company: ipEnrich?.company || ipEnrich?.asn_name || '',
        ip_is_hosting: ipEnrich?.is_hosting ?? null,
        ip_is_tor: ipEnrich?.is_tor ?? null,
        webdriver: clientSignals?.webdriver ?? null,
        webgl_renderer: clientSignals?.webgl_renderer || '',
        browser: uaParsed.browser,
        os: uaParsed.os,
        country: countryCode,
        pages_visited: [page || '/'],
      });

      // Check if we've seen this visitor before.
      const prior = (await priorSessions(visitorId)).filter((r) => r.session_id !== sessionId);
      const isReturn = prior.length > 0;
      const contactId = linkedContact(prior);
      const client = contactId ? await helmRequestOf(contactId) : null;

      const looksLikeBot =
        !!machineAtArrival ||
        /bot|crawler|spider|scraper|headless|preview|monitor/i.test(ua) ||
        (isReturn && !contactId && returnsWithoutEverActing(prior));

      // Compute initial hot-score (mostly 0 — visit just started).
      const score = computeHotScore({
        uniqueYachts: 0,
        premiumYachtViews: 0,
        timeOnSiteSec: 0,
        activeSeconds: 0,
        isReturnVisitor: isReturn,
        deviceTier,
        comparePageVisited: false,
        costCalcUsed: false,
        yachtFinderUsed: false,
        pricingCalendarUsed: false,
        ctaClicks: 0,
        scrollDeep: false,
        copyEvents: 0,
        printEvents: 0,
      });

      // The base row contains every column that exists pre-migration.
      const baseRow = {
        session_id: sessionId,
        country: countryCode,
        city: decodedCity || null,
        device_type: device.type,
        referrer: source,
        pages_visited: [page || '/'],
        yachts_viewed: [],
      };
      // The extended row contains every NEW column the migration adds.
      // Supabase will silently 4xx if a column doesn't exist — we fall
      // back to baseRow on failure so the pipeline keeps working
      // pre-migration.
      const extendedRow = {
        ...baseRow,
        visitor_id: visitorId || null,
        is_return_visitor: isReturn,
        ...(contactId ? { contact_id: contactId } : {}),
        region: decodedRegion || null,
        postal: decodedPostal || null,
        lat: lat ? Number(lat) : null,
        lng: lng ? Number(lng) : null,
        // The device's own clock. The IP's is the relay's behind Private Relay.
        timezone: deviceTz || tz || null,
        locale: browserLanguage,
        languages: clientSignals?.languages || null,
        referrer_url: referrer || null,
        utm_source: attribution?.utm_source || null,
        utm_medium: attribution?.utm_medium || null,
        utm_campaign: attribution?.utm_campaign || null,
        utm_term: attribution?.utm_term || null,
        utm_content: attribution?.utm_content || null,
        gclid: anon ? null : attribution?.gclid || null,
        fbclid: anon ? null : attribution?.fbclid || null,
        msclkid: anon ? null : attribution?.msclkid || null,
        li_fat_id: anon ? null : attribution?.li_fat_id || null,
        ttclid: anon ? null : attribution?.ttclid || null,
        device_tier: deviceTier,
        dpr: clientSignals?.dpr ?? null,
        cores: clientSignals?.cores ?? null,
        memory_gb: clientSignals?.memory_gb ?? null,
        screen_w: clientSignals?.screen_w ?? null,
        screen_h: clientSignals?.screen_h ?? null,
        viewport_w: clientSignals?.viewport_w ?? null,
        viewport_h: clientSignals?.viewport_h ?? null,
        connection_type: clientSignals?.connection || null,
        save_data: clientSignals?.save_data ?? null,
        prefers_dark: clientSignals?.prefers_dark ?? null,
        prefers_reduced_motion: clientSignals?.prefers_reduced_motion ?? null,
        touch_points: clientSignals?.touch_points ?? null,
        // Advanced fingerprint (2026-05-15) — columns added in
        // 2026-05-15-visitor-fingerprint.sql.
        webgl_vendor: clientSignals?.webgl_vendor || null,
        webgl_renderer: clientSignals?.webgl_renderer || null,
        // 2026-12-03: the canvas, WebGL and audio signatures and the plugin
        // counts are not kept any more. Nothing read them, and a device
        // fingerprint is not something this house stores. webgl_renderer and
        // webdriver stay: the person-or-machine rule needs them.
        pdf_viewer: clientSignals?.pdf_viewer ?? null,
        webdriver: clientSignals?.webdriver ?? null,
        color_depth: clientSignals?.color_depth ?? null,
        tz_offset_min: clientSignals?.tz_offset_min ?? null,
        os: uaParsed.os,
        os_version: uaParsed.os_version,
        browser: uaParsed.browser,
        browser_version: uaParsed.browser_version,
        ip_company: ipEnrich?.company || null,
        ip_company_domain: ipEnrich?.company_domain || null,
        ip_asn: ipEnrich?.asn || null,
        ip_asn_name: ipEnrich?.asn_name || null,
        ip_is_vpn: ipEnrich?.is_vpn ?? null,
        ip_is_hosting: ipEnrich?.is_hosting ?? null,
        ip_is_tor: ipEnrich?.is_tor ?? null,
        ip_enrich_source: ipEnrich?.source || null,
        hot_score: score,
        cta_clicks: 0,
        scroll_deep: false,
        copy_events: 0,
        print_events: 0,
        active_seconds: 0,
        hidden_seconds: 0,
        compare_used: false,
        cost_calc_used: false,
        yacht_finder_used: false,
        pricing_calendar_used: false,
      };

      if (event === 'identify') {
        // Only what was left out on arrival. The counters of the visit stay.
        const keep = ['visitor_id', 'is_return_visitor', 'contact_id', 'city', 'region', 'postal', 'lat', 'lng', 'timezone', 'locale', 'languages', 'gclid', 'fbclid', 'msclkid', 'li_fat_id', 'ttclid', 'device_tier', 'dpr', 'cores', 'memory_gb', 'screen_w', 'screen_h', 'viewport_w', 'viewport_h', 'connection_type', 'save_data', 'prefers_dark', 'prefers_reduced_motion', 'touch_points', 'webgl_vendor', 'webgl_renderer', 'pdf_viewer', 'color_depth', 'tz_offset_min'];
        const patch = Object.fromEntries(keep.filter((k) => extendedRow[k] !== undefined && extendedRow[k] !== null).map((k) => [k, extendedRow[k]]));
        if (sessionId && visitorId) await updateCRMSession(sessionId, patch);
        return Response.json({ ok: true }, { headers });
      }

      const insertWithFallback = async () => {
        const firstTry = await writeToCRM('sessions', extendedRow);
        if (firstTry !== null) return firstTry;
        return writeToCRM('sessions', baseRow);
      };

      // Compose Telegram card. Skip alert for non-engaging bot traffic.
      if (looksLikeBot) {
        await insertWithFallback();
        return Response.json({ ok: true, suppressed: 'bot' }, { headers });
      }

      const card = testLabel + arrivalCard({
        client, page, flag, country, city: decodedCity, region: decodedRegion, anon,
        relay: isPrivateRelay({ network: `${ipEnrich?.company || ''} ${ipEnrich?.asn_name || ''}`, browser: uaParsed.browser }),
        tz: deviceTz, source, attribution: anon ? { utm_source: attribution?.utm_source, utm_medium: attribution?.utm_medium, utm_campaign: attribution?.utm_campaign } : attribution,
        icon: device.icon, device: device.type, browser: uaParsed.browser,
        network: anon ? null : ipEnrich?.company || ipEnrich?.asn_name,
        history: prior, sourceOf: (r) => r.referrer, best: anon ? null : bestVisit(prior),
      });

      // Someone George knows has a card of their own, once in six hours per
      // client and not per device: the same person on two phones is one ping.
      // Right after sending the form it is still the same visit.
      const justWrote = client && Date.now() - Date.parse(client.created_at) < 30 * 60 * 1000;
      const sendTg = justWrote ? false : client
        ? await shouldFireTelegram('client_back', `c:${contactId}`)
        : await shouldFireTelegram('new_visit', who);
      await Promise.allSettled([
        sendTg ? sendTelegram(card, 'HTML') : Promise.resolve(),
        insertWithFallback(),
      ]);
    }

    // --- EVENT: the visitor withdrew the visit memory ---
    // This visit stays as a count. What ties it to a browser goes.
    if (event === 'forget' && sessionId) {
      const gone = ['visitor_id', 'contact_id', 'city', 'region', 'postal', 'lat', 'lng', 'timezone', 'locale', 'languages', 'gclid', 'fbclid', 'msclkid', 'li_fat_id', 'ttclid', 'dpr', 'cores', 'memory_gb', 'screen_w', 'screen_h', 'viewport_w', 'viewport_h', 'webgl_vendor', 'tz_offset_min'];
      await updateCRMSession(sessionId, Object.fromEntries(gone.map((k) => [k, null])));
    }

    // --- EVENT: Page View Update (aggregated, no Telegram) ---
    if (event === 'page_view') {
      if (sessionId && SESSIONS_URL && SESSIONS_KEY) {
        try {
          const row = await getCRMSession(sessionId);
          const existingPages = Array.isArray(row?.pages_visited) ? row.pages_visited : [];
          const existingYachts = Array.isArray(row?.yachts_viewed) ? row.yachts_viewed : [];
          const nextPages = page && !existingPages.includes(page)
            ? [...existingPages, page]
            : existingPages;
          const incomingYachts = Array.isArray(yachtsViewed) ? yachtsViewed : [];
          const nextYachts = incomingYachts.length
            ? Array.from(new Set([...existingYachts.map(String), ...incomingYachts.map(String)]))
            : existingYachts;

          // Recompute hot-score with the latest tallies.
          const premiumViews = await countPremiumViews(Array.isArray(yachtSlugs) ? yachtSlugs : []);
          const sanitisedTimeOnSite = sanitizeTimeOnSite(timeOnSite, activeSeconds);
          const score = computeHotScore({
            uniqueYachts: incomingYachts.length || nextYachts.length,
            premiumYachtViews: premiumViews,
            timeOnSiteSec: sanitisedTimeOnSite,
            activeSeconds: typeof activeSeconds === 'number' ? activeSeconds : null,
            isReturnVisitor: !!row?.is_return_visitor,
            deviceTier: row?.device_tier || deviceTier,
            comparePageVisited: !!(intentFlags?.compare || row?.compare_used),
            costCalcUsed: !!(intentFlags?.cost_calc || row?.cost_calc_used),
            yachtFinderUsed: !!(intentFlags?.yacht_finder || row?.yacht_finder_used),
            pricingCalendarUsed: !!(intentFlags?.pricing_calendar || row?.pricing_calendar_used),
            ctaClicks: tallies?.cta_clicks ?? row?.cta_clicks ?? 0,
            scrollDeep: !!(tallies?.scroll_deep || row?.scroll_deep),
            copyEvents: tallies?.copy_events ?? row?.copy_events ?? 0,
            printEvents: tallies?.print_events ?? row?.print_events ?? 0,
          });

          await updateCRMSession(sessionId, {
            time_on_site: sanitisedTimeOnSite,
            active_seconds: typeof activeSeconds === 'number' ? activeSeconds : undefined,
            hidden_seconds: typeof hiddenSeconds === 'number' ? hiddenSeconds : undefined,
            pages_visited: nextPages,
            yachts_viewed: nextYachts,
            premium_yacht_views: premiumViews,
            compare_used: !!(intentFlags?.compare || row?.compare_used),
            cost_calc_used: !!(intentFlags?.cost_calc || row?.cost_calc_used),
            yacht_finder_used: !!(intentFlags?.yacht_finder || row?.yacht_finder_used),
            pricing_calendar_used: !!(intentFlags?.pricing_calendar || row?.pricing_calendar_used),
            cta_clicks: tallies?.cta_clicks ?? row?.cta_clicks ?? 0,
            copy_events: tallies?.copy_events ?? row?.copy_events ?? 0,
            print_events: tallies?.print_events ?? row?.print_events ?? 0,
            scroll_deep: !!(tallies?.scroll_deep || row?.scroll_deep),
            hot_score: score,
            is_hot_lead: isHotLead(score),
          });
          if (row) await tellIfHot({
            ...row, time_on_site: sanitisedTimeOnSite, active_seconds: activeSeconds ?? row.active_seconds,
            pages_visited: nextPages, yachts_viewed: nextYachts, premium_yacht_views: premiumViews,
            cost_calc_used: !!(intentFlags?.cost_calc || row.cost_calc_used),
            yacht_finder_used: !!(intentFlags?.yacht_finder || row.yacht_finder_used),
            compare_used: !!(intentFlags?.compare || row.compare_used),
            pricing_calendar_used: !!(intentFlags?.pricing_calendar || row.pricing_calendar_used),
            cta_clicks: Math.max(tallies?.cta_clicks || 0, row.cta_clicks || 0),
          }, attribution);
        } catch { /* best-effort */ }
      }
    }

    // --- EVENT: Scroll Depth Milestone ---
    if (event === 'scroll_depth' && depth) {
      // Per-page max stored as a JSONB column scroll_depths_by_page if you want
      // a heatmap later. For now we just bump scroll_deep boolean.
      if (sessionId && depth >= 90) {
        await updateCRMSession(sessionId, { scroll_deep: true });
      }
    }

    // --- EVENT: CTA Click ---
    if (event === 'cta_click' && cta && sessionId) {
      const row = await getCRMSession(sessionId);
      const current = row?.cta_clicks || 0;
      await updateCRMSession(sessionId, {
        cta_clicks: current + 1,
        last_cta: cta,
      });
      // A tap on WhatsApp, phone or email: the message that follows carries no
      // trace of the visit, so George gets the visit next to it.
      if (CONTACT_CTAS.includes(cta) && row && !machineReason(row)
        && (await shouldFireTelegram('contact_tap', `${visitorId || sessionId}:${cta}`))) {
        const client = row.contact_id ? await helmRequestOf(row.contact_id) : null;
        await sendTelegram(testLabel + contactCard({
          cta, page, client, flag, country, city: decodedCity, region: decodedRegion, anon,
          relay: isPrivateRelay({ network: row.ip_company, browser: uaParsed.browser }),
          source: row.referrer, attribution: { utm_source: row.utm_source, utm_campaign: row.utm_campaign },
          yachts: row.yachts_viewed,
          score: scoreOf({ ...row, cta_clicks: current + 1, last_cta: cta }), seconds: row.active_seconds ?? row.time_on_site,
        }), 'HTML');
      }
    }

    // --- EVENT: Copy Event ---
    if (event === 'copy_event' && sessionId) {
      const row = await getCRMSession(sessionId);
      const current = row?.copy_events || 0;
      // 2026-12-03: only the count is kept. The words a visitor selected are
      // not stored.
      const update = { copy_events: current + 1 };
      await updateCRMSession(sessionId, update);
    }

    // --- EVENT: Print Event ---
    if (event === 'print_event' && sessionId) {
      const row = await getCRMSession(sessionId);
      const current = row?.print_events || 0;
      await updateCRMSession(sessionId, { print_events: current + 1 });
    }

    // --- EVENT: Hot Lead Detected ---
    if (event === 'hot_lead') {
      const row = await getCRMSession(sessionId);
      const ipEnrich = await enrichIP(ip);
      const premiumViews = await countPremiumViews(Array.isArray(yachtSlugs) ? yachtSlugs : []);
      const sanitisedTimeOnSite = sanitizeTimeOnSite(timeOnSite, activeSeconds);
      const scoreInputs = {
        uniqueYachts: (yachtsViewed || []).length,
        premiumYachtViews: premiumViews,
        timeOnSiteSec: sanitisedTimeOnSite,
        activeSeconds: typeof activeSeconds === 'number' ? activeSeconds : null,
        isReturnVisitor: !!row?.is_return_visitor,
        deviceTier: row?.device_tier || deviceTier,
        comparePageVisited: !!(intentFlags?.compare || row?.compare_used),
        costCalcUsed: !!(intentFlags?.cost_calc || row?.cost_calc_used),
        yachtFinderUsed: !!(intentFlags?.yacht_finder || row?.yacht_finder_used),
        pricingCalendarUsed: !!(intentFlags?.pricing_calendar || row?.pricing_calendar_used),
        ctaClicks: tallies?.cta_clicks ?? row?.cta_clicks ?? 0,
        scrollDeep: !!(tallies?.scroll_deep || row?.scroll_deep),
        copyEvents: tallies?.copy_events ?? row?.copy_events ?? 0,
        printEvents: tallies?.print_events ?? row?.print_events ?? 0,
      };
      const score = computeHotScore(scoreInputs);
      const relay = isPrivateRelay({ network: `${ipEnrich?.company || ''} ${ipEnrich?.asn_name || ''}`, browser: uaParsed.browser });
      const live = {
        ...(row || {}), time_on_site: sanitisedTimeOnSite, active_seconds: activeSeconds ?? row?.active_seconds,
        yachts_viewed: yachtsViewed || [], premium_yacht_views: premiumViews,
      };
      const outOf100 = visitScore(live);

      const hotLeadDesc = `${country}${decodedCity && !relay ? ` (${decodedCity})` : ''}, ${formatDuration(sanitisedTimeOnSite)}, ${(yachtsViewed || []).length} yachts (${premiumViews} premium), score ${outOf100.score}/100${ipEnrich?.company ? `, ${ipEnrich.company}` : ''}`;
      // The card itself goes out from page_view, when the score says so. Only
      // with no session row to judge from does it go out here, as before.
      const card = row ? null : testLabel + hotCard({
        score: outOf100, flag, country, city: decodedCity, region: decodedRegion, relay, anon, tz: deviceTz,
        source: classifySource(referrer || ''), attribution, seconds: sanitisedTimeOnSite,
        yachts: yachtsViewed || [], premium: premiumViews,
      });
      const sendTg = !!card && (await shouldFireTelegram('hot_lead', who));
      await Promise.allSettled([
        sendTg ? sendTelegram(card, 'HTML') : Promise.resolve(),
        updateCRMSession(sessionId, {
          is_hot_lead: true,
          hot_score: score,
          time_on_site: sanitisedTimeOnSite,
          active_seconds: typeof activeSeconds === 'number' ? activeSeconds : undefined,
          hidden_seconds: typeof hiddenSeconds === 'number' ? hiddenSeconds : undefined,
          yachts_viewed: yachtsViewed || [],
          premium_yacht_views: premiumViews,
        }),
        writeToCRM('notifications', {
          type: 'hot_lead',
          title: `${flag} Hot lead from ${country}, score ${outOf100.score}/100`,
          description: hotLeadDesc,
          link: '/dashboard/visitors',
        }),
      ]);
    }

    // --- EVENT: Lead Captured ---
    if (event === 'lead_captured' && leadData) {
      const enriched = await enrichEmail(leadData.email);
      const ipEnrich = await enrichIP(ip);
      const premiumViews = await countPremiumViews(Array.isArray(yachtSlugs) ? yachtSlugs : []);
      const sanitisedTimeOnSite = sanitizeTimeOnSite(timeOnSite, activeSeconds);

      const msg = testLabel + [
        `\u{1F389}\u{1F389}\u{1F389} *NEW LEAD CAPTURED!* \u{1F389}\u{1F389}\u{1F389}`,
        '',
        `${flag} *${country}*${decodedCity ? ` (${decodedCity})` : ''}`,
        '',
        `\u{1F464} *Name:* ${leadData.name || 'N/A'}`,
        `\u{1F4E7} *Email:* ${leadData.email || 'N/A'}`,
        `\u{1F4DE} *Phone:* ${leadData.phone || 'N/A'}`,
        enriched?.company ? `\u{1F3E2} *Company:* ${enriched.company}${enriched.company_size ? ` · ${enriched.company_size}` : ''}${enriched.company_industry ? ` · ${enriched.company_industry}` : ''}` : null,
        enriched?.job_title ? `\u{1F4BC} *Title:* ${enriched.job_title}${enriched.seniority ? ` (${enriched.seniority})` : ''}` : null,
        enriched?.person_linkedin ? `\u{1F517} ${enriched.person_linkedin}` : (enriched?.company_linkedin ? `\u{1F517} ${enriched.company_linkedin}` : null),
        ipEnrich?.company && !enriched?.company ? `\u{1F310} *Network:* ${ipEnrich.company}` : null,
        '',
        `\u{1F6A2} *Yachts viewed (${(yachtsViewed || []).length}${premiumViews ? `, ${premiumViews} premium` : ''}):*`,
        ...(yachtsViewed || []).map(y => `  • ${y}`),
        '',
        `⏱ *Time on site:* ${formatDuration(sanitisedTimeOnSite)}${typeof activeSeconds === 'number' ? `  (active ${formatDuration(activeSeconds)})` : ''}`,
        `${device.icon} ${device.type}`,
        '',
        `✅ _Auto-added to CRM_`,
      ].filter(Boolean).join('\n');

      const nameParts = (leadData.name || '').split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      const existingContact = await findCRMContact(leadData.email);
      const hotStageId = await getHotStageId();

      if (existingContact) {
        const updateUrl = `${CRM_SUPABASE_URL}/rest/v1/contacts?id=eq.${existingContact.id}`;
        await fetch(updateUrl, {
          method: 'PATCH',
          headers: {
            'apikey': CRM_SUPABASE_KEY,
            'Authorization': `Bearer ${CRM_SUPABASE_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            phone: leadData.phone || existingContact.phone,
            yachts_viewed: yachtsViewed || [],
            time_on_site: sanitisedTimeOnSite,
            pipeline_stage_id: hotStageId || existingContact.pipeline_stage_id,
            last_activity_at: new Date().toISOString(),
            company: enriched?.company || existingContact.company,
            company_domain: enriched?.company_domain || existingContact.company_domain,
            company_size: enriched?.company_size || existingContact.company_size,
            company_industry: enriched?.company_industry || existingContact.company_industry,
            company_linkedin: enriched?.company_linkedin || existingContact.company_linkedin,
            job_title: enriched?.job_title || existingContact.job_title,
            person_linkedin: enriched?.person_linkedin || existingContact.person_linkedin,
            seniority: enriched?.seniority || existingContact.seniority,
            enrichment_source: enriched?.source || existingContact.enrichment_source,
          }),
        }).catch(() => {});

        writeToCRM('activities', {
          contact_id: existingContact.id,
          type: 'lead_captured',
          description: `Website lead merged, viewed ${(yachtsViewed || []).join(', ')}${enriched?.company ? `, ${enriched.company}` : ''}`,
          metadata: { yachts_viewed: yachtsViewed, time_on_site: sanitisedTimeOnSite, source: 'website_popup', enrichment: enriched },
        }).catch(() => {});
      } else {
        const newContact = await writeToCRM('contacts', {
          first_name: firstName,
          last_name: lastName,
          email: leadData.email || null,
          phone: leadData.phone || null,
          country: countryCode || null,
          city: decodedCity || null,
          source: 'website_lead',
          pipeline_stage_id: hotStageId,
          yachts_viewed: yachtsViewed || [],
          time_on_site: sanitisedTimeOnSite,
          company: enriched?.company || null,
          company_domain: enriched?.company_domain || null,
          company_size: enriched?.company_size || null,
          company_industry: enriched?.company_industry || null,
          company_linkedin: enriched?.company_linkedin || null,
          job_title: enriched?.job_title || null,
          person_linkedin: enriched?.person_linkedin || null,
          seniority: enriched?.seniority || null,
          enrichment_source: enriched?.source || null,
        });

        if (newContact?.[0]?.id) {
          writeToCRM('activities', {
            contact_id: newContact[0].id,
            type: 'lead_captured',
            description: `Captured from website popup, ${country}, viewed ${(yachtsViewed || []).join(', ')}${enriched?.company ? `, ${enriched.company}` : ''}`,
            metadata: { yachts_viewed: yachtsViewed, time_on_site: sanitisedTimeOnSite, device: device.type, referrer, enrichment: enriched },
          }).catch(() => {});
        }
      }

      await updateCRMSession(sessionId, {
        lead_captured: true,
        is_hot_lead: true,
        time_on_site: sanitisedTimeOnSite,
        yachts_viewed: yachtsViewed || [],
        premium_yacht_views: premiumViews,
      });

      await writeToCRM('notifications', {
        type: 'lead',
        title: `\u{1F389} New lead captured: ${leadData.name || leadData.email || 'Unknown'}${enriched?.company ? `, ${enriched.company}` : ''}`,
        description: `${country}${decodedCity ? ` (${decodedCity})` : ''}, ${leadData.email ?? ''}${(yachtsViewed || []).length ? `, viewed ${(yachtsViewed || []).join(', ')}` : ''}`,
        link: '/dashboard/contacts',
      });

      if (await shouldFireTelegram('lead_captured', ip)) {
        await sendTelegram(msg);
      }
    }

    // --- EVENT: Session End ---
    // 'session_pause' (the page went to the background) saves the same numbers
    // and says nothing: on a phone it is often the last thing we hear.
    if (event === 'session_end' || event === 'session_pause') {
      const premiumViews = await countPremiumViews(Array.isArray(yachtSlugs) ? yachtSlugs : []);
      const row = await getCRMSession(sessionId);
      const sanitisedTimeOnSite = sanitizeTimeOnSite(timeOnSite, activeSeconds);
      const finalScoreInputs = {
        uniqueYachts: (yachtsViewed || []).length,
        premiumYachtViews: premiumViews,
        timeOnSiteSec: sanitisedTimeOnSite,
        activeSeconds: typeof activeSeconds === 'number' ? activeSeconds : null,
        isReturnVisitor: !!row?.is_return_visitor,
        deviceTier: row?.device_tier || deviceTier,
        comparePageVisited: !!(intentFlags?.compare || row?.compare_used),
        costCalcUsed: !!(intentFlags?.cost_calc || row?.cost_calc_used),
        yachtFinderUsed: !!(intentFlags?.yacht_finder || row?.yacht_finder_used),
        pricingCalendarUsed: !!(intentFlags?.pricing_calendar || row?.pricing_calendar_used),
        ctaClicks: tallies?.cta_clicks ?? row?.cta_clicks ?? 0,
        scrollDeep: !!(tallies?.scroll_deep || row?.scroll_deep),
        copyEvents: tallies?.copy_events ?? row?.copy_events ?? 0,
        printEvents: tallies?.print_events ?? row?.print_events ?? 0,
      };
      const finalScore = computeHotScore(finalScoreInputs);

      // Mouse-entropy summary — populated by VisitorTracker when the
      // tab unloads. Stored so dashboard can flag bot-like scroll
      // sessions even AFTER the new_visit gate let them through.
      const mouseEntropy = body?.mouseEntropy && typeof body.mouseEntropy === 'object'
        ? body.mouseEntropy
        : null;

      await updateCRMSession(sessionId, {
        time_on_site: sanitisedTimeOnSite,
        active_seconds: typeof activeSeconds === 'number' ? activeSeconds : undefined,
        hidden_seconds: typeof hiddenSeconds === 'number' ? hiddenSeconds : undefined,
        ended_at: new Date().toISOString(),
        pages_visited: Array.isArray(body.pagesVisited) ? body.pagesVisited : undefined,
        yachts_viewed: yachtsViewed || [],
        premium_yacht_views: premiumViews,
        hot_score: finalScore,
        is_hot_lead: isHotLead(finalScore),
        mouse_samples: mouseEntropy?.samples ?? undefined,
        mouse_angle_var: mouseEntropy?.angle_var ?? undefined,
        mouse_speed_var: mouseEntropy?.speed_var ?? undefined,
        mouse_idle_gaps: mouseEntropy?.idle_gaps ?? undefined,
      });

      // 2026-11-06: same rule for the "Visitor Left" summary. A hand on
      // the mouse counts as a person whatever the network, which is how a
      // visitor on a company VPN still gets through here.
      const leftByMachine = row
        ? !!machineReason({
            ...row,
            time_on_site: sanitisedTimeOnSite,
            mouse_samples: mouseEntropy?.samples ?? row.mouse_samples,
          })
        : false;
      const last = {
        ...(row || {}), time_on_site: sanitisedTimeOnSite, active_seconds: activeSeconds ?? row?.active_seconds,
        yachts_viewed: yachtsViewed || [], premium_yacht_views: premiumViews,
        mouse_samples: mouseEntropy?.samples ?? row?.mouse_samples,
        cta_clicks: Math.max(tallies?.cta_clicks || 0, row?.cta_clicks || 0),
        scroll_deep: !!(tallies?.scroll_deep || row?.scroll_deep),
        copy_events: Math.max(tallies?.copy_events || 0, row?.copy_events || 0),
        print_events: Math.max(tallies?.print_events || 0, row?.print_events || 0),
      };
      // On a phone the page going to the background is often the last word.
      if (event === 'session_pause' && row) await tellIfHot(last, attribution);
      if (event === 'session_end' && sanitisedTimeOnSite > 30 && !leftByMachine && (await shouldFireTelegram('session_end', who))) {
        const client = row?.contact_id ? await helmRequestOf(row.contact_id) : null;
        const earlier = row?.visitor_id ? (await priorSessions(row.visitor_id)).filter((r) => r.session_id !== sessionId) : [];
        const result = scoreOf(last, earlier);
        await sendTelegram(testLabel + leftCard({
          client, score: result, flag, country, city: decodedCity, region: decodedRegion, anon,
          relay: isPrivateRelay({ network: row?.ip_company, browser: uaParsed.browser }),
          seconds: last.active_seconds || sanitisedTimeOnSite, pages: body.pagesVisited || 1, yachts: yachtsViewed || [],
          source: row?.referrer, attribution: { utm_source: row?.utm_source, utm_campaign: row?.utm_campaign },
          trail: row?.pages_visited || [], lastCta: row?.last_cta, history: earlier, sourceOf: (r) => r.referrer,
        }), 'HTML');
      }
    }

    return Response.json({ ok: true }, { headers });
  } catch (error) {
    console.error('Track API error:', error);
    return Response.json({ error: 'Internal error' }, { status: 500, headers });
  }
}

export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    },
  });
}
