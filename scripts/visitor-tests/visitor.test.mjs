// node scripts/visitor-tests/visitor.test.mjs : pure checks, no network, sends nothing.
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
registerHooks({ resolve(spec, ctx, next) {
  if (spec.startsWith("./") && ctx.parentURL) { const u = new URL(spec + ".js", ctx.parentURL); if (existsSync(fileURLToPath(u))) return next(u.href, ctx); }
  return next(spec, ctx);
} });

function store() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), get size() { return m.size; }, m }; }
let country = "US"; let geoFails = false;
function browser() {
  const w = new EventTarget();
  Object.assign(w, { localStorage: store(), sessionStorage: store(), location: { pathname: "/yachts/azul", search: "" } });
  globalThis.window = w; globalThis.localStorage = w.localStorage; globalThis.sessionStorage = w.sessionStorage;
  globalThis.fetch = async () => { if (geoFails) throw new Error("down"); return { ok: true, json: async () => ({ country }) }; };
}
let n = 0;
async function fresh() { // a new page load: new module instances over the same window
  const tag = `?v=${++n}`;
  const base = new URL("../../lib/", import.meta.url);
  // all three must share one consent/mode instance per load
  const src = {};
  const { readFileSync, writeFileSync, mkdtempSync } = await import("node:fs");
  const { tmpdir } = await import("node:os"); const { join } = await import("node:path");
  const dir = mkdtempSync(join(tmpdir(), "gyv-"));
  writeFileSync(join(dir, "package.json"), '{"type":"module"}');
  for (const f of ["consent", "visitMode", "visitorContext", "visitor-signals"]) writeFileSync(join(dir, f + ".js"), readFileSync(new URL(f + ".js", base)));
  const u = (f) => new URL("file://" + join(dir, f + ".js") + tag).href.replace(tag, "");
  src.consent = await import(u("consent")); src.mode = await import(u("visitMode")); src.ctx = await import(u("visitorContext")); src.sig = await import(u("visitor-signals"));
  return src;
}
const ok = (name) => console.log("ok  " + name);

{ // the table of modes
  const { modeFor, ASK_FIRST } = (await (browser(), fresh())).mode;
  assert.equal(modeFor({ country: "US" }), "full");
  assert.equal(modeFor({ country: "us" }), "full");
  for (const c of ["GR", "DE", "GB", "CH", "NO", "FR", "RE"]) assert.equal(modeFor({ country: c }), "anon", c);
  for (const c of ["", "??", undefined, "USA"]) assert.equal(modeFor({ country: c }), "anon");
  assert.equal(modeFor({ country: "US", gpc: true }), "anon");
  assert.equal(modeFor({ country: "US", declined: true }), "anon");
  assert.equal(modeFor({ country: "GR", consent: { memory: true } }), "full");
  assert.equal(modeFor({ country: "US", consent: { memory: false, analytics: true } }), "anon");
  assert.equal(["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE"].every((c) => ASK_FIRST.has(c)), true);
  ok("who is asked first");
}
{ // Greece, no answer: nothing touches the device
  browser(); country = "GR"; const b = await fresh();
  assert.equal(await b.mode.resolveVisitMode(), "anon");
  b.mode.visitSet("gy-tracker-session", JSON.stringify({ id: "s1", startTime: Date.now(), pages: ["/"], yachtsViewed: ["azul"], referrer: "", attribution: { utm_source: "x", gclid: "SECRET" } }), "sessionStorage");
  b.ctx.recordPageInTrail("/yachts/azul"); b.ctx.recordYachtInHistory("azul", "azul");
  assert.equal(b.mode.visitorId(), null);
  assert.equal(window.localStorage.size + window.sessionStorage.size, 0);
  const c = b.ctx.collectVisitorContext();
  assert.equal(c.visitor_id, undefined); assert.equal(c.session_id, undefined); assert.equal(c.timezone, undefined);
  assert.deepEqual(c.attribution, { utm_source: "x" });
  assert.deepEqual(c.yachts_this_visit, ["azul"]); assert.equal(c.pages.length, 1);
  assert.deepEqual(Object.keys(b.sig.collectClientSignals()), ["webdriver"].filter(() => typeof navigator !== "undefined") );
  ok("EU without an answer: device untouched, form carries this visit only");
  // then Accept: what the page knew moves to the device, id appears
  let seen = null; b.mode.onVisitMode((x, y) => { seen = [x, y]; });
  b.consent.setConsent({ analytics: true, memory: true });
  assert.deepEqual(seen, ["full", "anon"]);
  assert.match(b.mode.visitorId(), /^[0-9a-f-]{36}$/);
  assert.ok(window.localStorage.getItem("gy-page-trail")); assert.ok(window.sessionStorage.getItem("gy-tracker-session"));
  const c2 = b.ctx.collectVisitorContext(); assert.equal(c2.visitor_id, b.mode.visitorId()); assert.equal(c2.session_id, "s1");
  ok("Accept: the same visit is remembered from here on");
  // then withdraw
  b.consent.setConsent({ analytics: false, memory: false });
  for (const k of b.mode.VISIT_KEYS.localStorage) assert.equal(window.localStorage.getItem(k), null, k);
  for (const k of b.mode.VISIT_KEYS.sessionStorage) assert.equal(window.sessionStorage.getItem(k), null, k);
  assert.equal(b.mode.visitorId(), null);
  const c3 = b.ctx.collectVisitorContext(); assert.deepEqual(Object.keys(c3), ["submitted_on"]);
  assert.ok(b.mode.visitGet("gy-tracker-session", "sessionStorage"), "the page goes on counting in memory");
  ok("Decline: device cleaned at once, form carries only its page");
}
{ // the US, no answer: remembered, same id on the next load; Decline stops it
  browser(); country = "US"; const b = await fresh();
  assert.equal(await b.mode.resolveVisitMode(), "full"); const id = b.mode.visitorId(); assert.ok(id);
  const again = await fresh(); await again.mode.resolveVisitMode(); assert.equal(again.mode.visitorId(), id);
  ok("outside Europe: the same browser is recognised");
  window.localStorage.setItem("gy-visitor-since", new Date(Date.now() - 430 * 864e5).toISOString());
  assert.notEqual(again.mode.visitorId(), id); ok("the id lasts 14 months at most");
  again.consent.setConsent({ analytics: false, memory: false });
  const third = await fresh(); assert.equal(await third.mode.resolveVisitMode(), "anon"); assert.equal(third.mode.visitorId(), null); ok("Decline holds on the next visit");
}
{ // answers given to the old banner
  browser(); country = "US"; window.localStorage.setItem("gy_cookie_consent", JSON.stringify({ analytics: false, version: 1 })); window.localStorage.setItem("gy-visitor-id", "old-id-123456");
  let b = await fresh(); assert.equal(await b.mode.resolveVisitMode(), "anon"); assert.equal(window.localStorage.getItem("gy-visitor-id"), null); assert.equal(b.consent.getConsent(), null);
  ok("an old Decline is still a no, and is asked again");
  browser(); country = "GR"; window.localStorage.setItem("gy_cookie_consent", JSON.stringify({ analytics: true, version: 1 }));
  b = await fresh(); assert.equal(await b.mode.resolveVisitMode(), "anon"); assert.equal(b.consent.analyticsAllowed(), true);
  ok("an old Accept covers analytics only");
}
{ // the edge does not answer; storage is blocked
  browser(); geoFails = true; let b = await fresh(); assert.equal(await b.mode.resolveVisitMode(), "anon"); geoFails = false; ok("country unknown: the stricter mode");
  browser(); country = "US"; Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } }); Object.defineProperty(window, "sessionStorage", { get() { throw new Error("blocked"); } });
  b = await fresh(); await b.mode.resolveVisitMode(); b.ctx.recordPageInTrail("/"); const c = b.ctx.collectVisitorContext();
  assert.equal(typeof c, "object"); assert.equal(c.visitor_id, undefined); ok("blocked storage never breaks a form");
}
// ── cards ──
const cards = await import("../../lib/visitorCards.js"); const hist = await import("../../lib/visitHistory.js");
const sc = await import("../../lib/visitScore.js"); const S = (x) => sc.visitScore(x); const some = S({ time_on_site: 301, pages_visited: ["/", "/yachts/azul"] });
const now = Date.parse("2026-12-03T14:10:00Z");
const row = (at, pages, extra = {}) => ({ session_id: at, started_at: at, pages_visited: pages, referrer: "Google Search", ...extra });
{
  const rows = [row("2026-11-04T10:00:00Z", ["/yachts/azul"]), row("2026-11-04T10:02:00Z", ["/yachts/azul", "/"]), row("2026-11-20T10:00:00Z", ["/yachts/azul", "/yachts/genny"], { contact_id: "c1" })];
  assert.equal(hist.tellVisits(rows).length, 2); assert.deepEqual(hist.yachtCounts(hist.tellVisits(rows)), [{ slug: "azul", times: 2 }, { slug: "genny", times: 1 }]); assert.equal(hist.linkedContact(rows), "c1");
  const client = { id: "abc", client_name: "Bob <b>&_*", client_surname: "Smith", status: "sent", created_at: "2026-11-12T10:00:00Z" };
  const card = cards.arrivalCard({ client, page: "/yachts/azul", flag: "🇺🇸", country: "United States", city: "Dallas", region: "Texas", tz: "America/Chicago", source: "Google Search", device: "iPhone", browser: "Safari", icon: "📱", history: rows, sourceOf: (r) => r.referrer, now });
  assert.ok(card.includes("Γύρισε: Bob &lt;b&gt;&amp;_* Smith")); assert.ok(card.includes("αίτημα 12/11, πρόταση σταλμένη")); assert.ok(card.includes("3η επίσκεψη")); assert.ok(card.includes("Η ώρα τους 08:10 (Chicago) · Αθήνα 16:10")); assert.ok(card.includes("dashboard/helm/abc")); assert.ok(card.includes("AZUL (2 φορές)"));
  console.log("\n" + card + "\n"); ok("the client who came back");
  const anon = cards.arrivalCard({ page: "/", flag: "🇬🇷", country: "Greece", city: "Athens", tz: "Europe/Athens", source: "Direct / Bookmark", anon: true, device: "Mac", now });
  assert.ok(!anon.includes("Athens ·")); assert.ok(!/Athens/.test(anon.replace("Αθήνα", ""))); ok("no consent, no city");
  const relay = cards.arrivalCard({ page: "/", country: "United States", city: "Dallas", relay: true, source: "x", device: "iPhone", now }); assert.ok(!relay.includes("Dallas")); ok("relay city hidden");
  for (const t of [card, anon, relay, cards.hotCard({ score: some, history: rows, now, country: "US", source: "x", seconds: 301, yachts: ["azul"], trail: ["/", "/yachts/azul", "/x<b>"] }), cards.leftCard({ score: S({}), lastCta: "whatsapp", history: rows, now, trail: ["/"], source: "Google", country: "US", seconds: 90, pages: 2, yachts: [] }), cards.contactCard({ score: some, seconds: 300, cta: "whatsapp", page: "/yachts/azul", country: "US", source: "Google" })]) {
    const opened = (t.match(/<b>/g) || []).length, closed = (t.match(/<\/b>/g) || []).length; assert.equal(opened, closed); assert.ok(!/undefined|null|NaN|—/.test(t), t); assert.ok(!/<(?!\/?b>|a href="https:\/\/[^"]+">|\/a>)/.test(t), t);
  }
  ok("every card is valid for Telegram");
}
// ── the score out of 100 ──
{
  for (const x of [{}, null, undefined, { pages_visited: "x", yachts_viewed: 4, time_on_site: "a" }, { active_seconds: -5 }, { last_cta: "__proto__" }]) { const r = S(x ?? undefined); assert.ok(r.score >= 0 && r.score <= 100 && Number.isInteger(r.score)); }
  assert.equal(S({ device_tier: "premium", is_return_visitor: true, pages_visited: ["/"], time_on_site: 2 }).score, 0); ok("a device and a bare return are worth nothing");
  assert.ok(S({ time_on_site: 5400, active_seconds: 20, pages_visited: ["/"] }).score < 10); ok("a tab left open is not reading");
  assert.equal(S({ time_on_site: 5400, active_seconds: 24311, pages_visited: ["/"] }).score, 32); ok("time is capped");
  const reader = { time_on_site: 320, active_seconds: 320, pages_visited: ["/", "/yachts/azul", "/yachts/genny", "/blog/x"], yachts_viewed: ["azul", "genny"] };
  assert.ok(S(reader).score >= sc.HOT_FROM); ok("five minutes, two yachts: hot");
  let before = 0; for (const t of [0, 10, 40, 90, 200, 400, 900]) { const v = S({ ...reader, time_on_site: t, active_seconds: t }).score; assert.ok(v >= before); before = v; } ok("more reading never lowers it");
  const all = S({ ...reader, time_on_site: 900, active_seconds: 900, last_cta: "whatsapp", cta_clicks: 3, scroll_deep: true, copy_events: 1, print_events: 1, cost_calc_used: true, yachts_again: 2 });
  assert.equal(all.score, 100); assert.equal(all.word, "πολύ ζεστός"); ok("never over 100");
  assert.equal(S({ pages_visited: ["/cabin/brief", "/cabin/brief/guests"] }).score, 0); ok("a booked client filling the brief is not a lead");
  assert.equal(sc.yachtsSeenBefore({ session_id: "b", pages_visited: ["/yachts/azul"] }, [{ session_id: "a", pages_visited: ["/yachts/azul/"] }, { session_id: "b", pages_visited: ["/yachts/azul"] }]), 1);
  assert.equal(sc.bestVisit([{ session_id: "z", started_at: "2026-11-12T10:00:00Z", ...reader }, {}]).score, S(reader).score); ok("the earlier visits");
  const { readFileSync } = await import("node:fs");
  const src = readFileSync(new URL("../../lib/premium-yachts.js", import.meta.url), "utf8"); const weeklyFrom = new Function("return " + src.match(/function weeklyFrom[\s\S]*?\n}/)[0])();
  assert.equal(weeklyFrom("€56,000 - €79,000 | plus expenses VAT & APA"), 56000); assert.equal(weeklyFrom("From €120,500 | plus"), 120500); assert.equal(weeklyFrom(null), 0); assert.equal(weeklyFrom(20500), 20500); assert.equal(weeklyFrom("€ 235.000"), 235000); ok("the weekly rate is read from the text");
}
console.log("\nall passed"); process.exit(0);
