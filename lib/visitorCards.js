// lib/visitorCards.js
// The Telegram cards about visitors (2026-12-03, George). To George only: no
// path in this file leads to a client, a supplier or any page. HTML for
// Telegram, every value escaped. Pure text, so it can be tested.

import { tellVisits, yachtCounts, yachtLabel } from "./visitHistory";
import { HOT_FROM, scoreLabel, scoreReasons } from "./visitScore";

const ATHENS = "Europe/Athens";
export const HELM_URL = "https://gy-command.vercel.app/dashboard/helm/";
const VISITORS_URL = "https://gy-command.vercel.app/dashboard/visitors";

export const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const clip = (v, n = 160) => { const s = String(v ?? "").trim(); return s.length > n ? `${s.slice(0, n - 1)}…` : s; };

function clock(ms, tz) {
  try { return new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(ms); } catch { return ""; }
}
export function day(ms) {
  try { return new Intl.DateTimeFormat("el-GR", { timeZone: ATHENS, day: "numeric", month: "numeric" }).format(ms); } catch { return ""; }
}

const PLACES = [
  [/^\/yachts\/([a-z0-9-]+)/i, (m) => `το σκάφος ${yachtLabel(m[1])}`],
  [/^\/$/, () => "την αρχική"],
  [/^\/(charter-yacht-greece|fleet)/, () => "τον στόλο"],
  [/^\/compare/, () => "τη σύγκριση σκαφών"],
  [/^\/(cost-calculator|tools\/charter-cost-calculator)/, () => "τον υπολογιστή κόστους"],
  [/^\/pricing-calendar/, () => "το ημερολόγιο τιμών"],
  [/^\/yacht-finder/, () => "το yacht finder"],
  [/^\/itinerary-builder/, () => "το itinerary builder"],
  [/^\/inquiry/, () => "τη φόρμα αιτήματος"],
  [/^\/blog\/(.+)/, (m) => `το άρθρο «${clip(m[1].replace(/-/g, " "), 60)}»`],
];
/** What a page is, in George's words. */
export function pageName(path) {
  const p = String(path || "/").split(/[?#]/)[0];
  for (const [re, fn] of PLACES) { const m = p.match(re); if (m) return fn(m); }
  return `τη σελίδα ${clip(p, 80)}`;
}

export function duration(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  if (s < 60) return `${s} δευτ.`;
  const m = Math.floor(s / 60);
  return s % 60 ? `${m} λ. ${s % 60} δ.` : `${m} λ.`;
}

export function placeLine({ flag = "", country = "", city = "", region = "", relay = false, anon = false }) {
  const bits = [country || "Άγνωστη χώρα"];
  if (relay) bits.push("η πόλη κρύβεται από το Private Relay");
  else if (!anon) { if (city) bits.push(city); if (region && region !== city) bits.push(region); }
  return `${flag} ${esc(bits.join(" · "))}`.trim();
}

/** Their own clock from the device, never from the IP: behind a relay the IP's
 *  time zone is the relay's. */
export function clockLine(now, tz) {
  const athens = clock(now, ATHENS);
  if (!tz || tz === ATHENS || !clock(now, tz)) return `🕐 Αθήνα ${athens}`;
  return `🕐 Η ώρα τους ${clock(now, tz)} (${esc(tz.split("/").pop().replace(/_/g, " "))}) · Αθήνα ${athens}`;
}

export function sourceLine(source, attribution) {
  const a = attribution && typeof attribution === "object" ? attribution : {};
  const tags = ["utm_source", "utm_medium", "utm_campaign"].map((k) => a[k]).filter(Boolean).map((v) => clip(v, 60));
  const ads = ["gclid", "fbclid", "msclkid", "li_fat_id"].some((k) => a[k]) ? " · από διαφήμιση ή κοινοποίηση" : "";
  return `🔗 Από: <b>${esc(source)}</b>${tags.length ? ` (${esc(tags.join(", "))})` : ""}${ads}`;
}

const bar = (n) => "▰".repeat(Math.round(n / 10)) + "▱".repeat(10 - Math.round(n / 10));
/** The score out of 100, and what it is made of. */
export function scoreLines(r) {
  if (!r) return [];
  const why = scoreReasons(r);
  return [`🎯 <b>${esc(scoreLabel(r))}</b> ${bar(r.score)}`, ...(why.length ? [`   ${esc(why.join(" · "))}`] : [])];
}
/** The way through the site, in words, without saying a page twice in a row. */
export function trailLine(trail, n = 6) {
  const names = (Array.isArray(trail) ? trail : []).filter((p) => typeof p === "string").map((p) => pageName(p).replace(/^(το|την|τη|τον|τις) /, ""));
  const steps = names.filter((x, i) => x !== names[i - 1]);
  if (!steps.length) return null;
  const shown = steps.length > n ? [...steps.slice(0, 1), "…", ...steps.slice(1 - n)] : steps;
  return `🧭 ${shown.map(esc).join(" → ")}`;
}

const times = (n) => (n === 1 ? "1 φορά" : `${n} φορές`);

/** The visits before this one, in two lines. `rows` excludes today's session. */
export function historyLines(rows, { sourceOf = (r) => r.referrer, now = Date.now() } = {}) {
  const visits = tellVisits(rows);
  if (!visits.length) return ["👤 Πρώτη επίσκεψη"];
  const first = visits[0];
  const last = visits[visits.length - 1];
  const src = sourceOf(first.rows[0]);
  // Another tab of a visit that is still going is the same visit.
  const same = now - last.end <= 30 * 60 * 1000;
  const nth = visits.length + (same ? 0 : 1);
  const lines = [
    nth === 1
      ? `👤 Πρώτη επίσκεψη (άνοιξε κι άλλη καρτέλα)`
      : `👤 <b>${nth}η επίσκεψη</b> · πρώτη ${day(first.start)}${src ? `, από ${esc(src)}` : ""} · τελευταία ${day(last.start)}`,
  ];
  const y = yachtCounts(visits).slice(0, 5);
  if (y.length) lines.push(`🛥 Έχει δει: ${y.map((x) => `${esc(yachtLabel(x.slug))}${x.times > 1 ? ` (${times(x.times)})` : ""}`).join(", ")}`);
  return lines;
}

const STATUS = {
  new: "νέο αίτημα", drafted: "η πρόταση ετοιμάζεται", sent: "πρόταση σταλμένη",
  in_conversation: "σε συζήτηση", negotiating: "σε διαπραγμάτευση", won: "έκλεισε ναύλο", lost: "χαμένο αίτημα",
};
export function clientName(r) {
  const whole = [r?.client_name, r?.client_surname].map((x) => String(x || "").trim());
  const name = whole[1] && !whole[0].toLowerCase().includes(whole[1].toLowerCase()) ? whole.filter(Boolean).join(" ") : whole[0] || whole[1];
  return clip(name || "πελάτης από το Helm", 80);
}
export function clientLine(r) {
  const when = Date.parse(r?.created_at || "");
  return [Number.isFinite(when) ? `αίτημα ${day(when)}` : "", STATUS[r?.status] || ""].filter(Boolean).join(", ");
}
export const helmLink = (r) => (r?.id ? `👉 <a href="${HELM_URL}${encodeURIComponent(r.id)}">Άνοιξε την κάρτα στο Helm</a>` : "");

const network = (n) => (n ? ` · ${esc(clip(n, 60))}` : "");

/** Someone arrived. With `client`, someone George already knows came back. */
export function arrivalCard(d) {
  const { client, history = [], now = Date.now() } = d;
  return [
    client ? `🔔 <b>Γύρισε: ${esc(clientName(client))}</b>${clientLine(client) ? ` (${esc(clientLine(client))})` : ""}` : `👤 <b>Νέος επισκέπτης</b>`,
    `📄 Κοιτάζει ${esc(pageName(d.page))}`,
    "",
    placeLine(d),
    clockLine(now, d.anon ? null : d.tz),
    sourceLine(d.source, d.attribution),
    `${d.icon || "💻"} ${esc([d.device, d.browser].filter(Boolean).join(" · "))}${network(d.network)}`,
    ...(d.anon ? ["🔒 Χωρίς συγκατάθεση: μετράμε την επίσκεψη, δεν τη θυμόμαστε"] : historyLines(history, { sourceOf: d.sourceOf, now })),
    !d.anon && d.best ? `🎯 Η πιο δυνατή επίσκεψη ως τώρα: <b>${esc(scoreLabel(d.best))}</b>${d.best.at ? ` (${day(d.best.at)})` : ""}` : null,
    client ? "" : null,
    client ? helmLink(client) : null,
  ].filter((l) => l !== null).join("\n").trim();
}

/** Reading seriously. */
export function hotCard(d) {
  const yachts = (d.yachts || []).slice(0, 8);
  return [
    d.client ? `🔥 <b>${esc(clientName(d.client))} διαβάζει σοβαρά</b> (${esc(clientLine(d.client))})` : `🔥 <b>${d.score?.score >= 75 ? "Πολύ ζεστός επισκέπτης" : d.score?.score >= HOT_FROM ? "Ζεστός επισκέπτης" : "Επισκέπτης που διαβάζει"}</b>`,
    ...scoreLines(d.score),
    "",
    placeLine(d),
    clockLine(d.now || Date.now(), d.anon ? null : d.tz),
    sourceLine(d.source, d.attribution),
    `⏱ ${duration(d.seconds)} μπροστά στο site`,
    yachts.length ? `🛥 Σκάφη: <b>${yachts.map((y) => esc(yachtLabel(y))).join(", ")}</b>${d.premium ? ` · ${d.premium} πάνω από 100.000 €` : ""}` : null,
    trailLine(d.trail),
    ...(d.anon || !(d.history || []).length ? [] : historyLines(d.history, { sourceOf: d.sourceOf, now: d.now })),
    "",
    d.client ? helmLink(d.client) : `Αν έρθει φόρμα ή WhatsApp στα επόμενα λεπτά, πιθανότατα είναι αυτός ο επισκέπτης. <a href="${VISITORS_URL}">Δες τον ζωντανά</a>`,
  ].filter((l) => l !== null).join("\n").trim();
}

/** Gone. */
export function leftCard(d) {
  const yachts = (d.yachts || []).slice(0, 8);
  return [
    d.client ? `👋 <b>Έφυγε: ${esc(clientName(d.client))}</b>` : `👋 <b>Έφυγε ο επισκέπτης</b>`,
    ...scoreLines(d.score),
    placeLine(d),
    `⏱ ${duration(d.seconds)} · ${d.pages === 1 ? "1 σελίδα" : `${d.pages} σελίδες`}`,
    d.source ? sourceLine(d.source, d.attribution) : null,
    yachts.length ? `🛥 ${yachts.map((y) => esc(yachtLabel(y))).join(", ")}` : null,
    trailLine(d.trail),
    ...(d.anon || !(d.history || []).length ? [] : historyLines(d.history, { sourceOf: d.sourceOf, now: d.now })),
    CTA[d.lastCta] || null,
    d.client ? helmLink(d.client) : null,
  ].filter((l) => l !== null && l !== "").join("\n");
}

const CTA = { whatsapp: "💬 Πάτησε WhatsApp", phone_call: "📞 Πάτησε το τηλέφωνο", email_click: "✉️ Πάτησε το email" };
export const CONTACT_CTAS = Object.keys(CTA);
/** A tap on a way to reach George, so the message that follows has a story. */
export function contactCard(d) {
  return [
    `<b>${CTA[d.cta] || "Πάτησε επικοινωνία"}</b> από ${esc(pageName(d.page).replace(/^(το|την|τη|τον) /, ""))}`,
    d.client ? `👤 ${esc(clientName(d.client))}${clientLine(d.client) ? ` (${esc(clientLine(d.client))})` : ""}` : null,
    placeLine(d),
    d.source ? sourceLine(d.source, d.attribution) : null,
    d.seconds ? `⏱ ${duration(d.seconds)} μπροστά στο site` : null,
    ...scoreLines(d.score),
    (d.yachts || []).length ? `🛥 ${d.yachts.slice(0, 6).map((y) => esc(yachtLabel(y))).join(", ")}` : null,
    d.client ? helmLink(d.client) : "Αν σου γράψει τώρα κάποιος, πιθανότατα είναι αυτός ο επισκέπτης (όχι σίγουρο).",
  ].filter((l) => l !== null && l !== "").join("\n");
}
