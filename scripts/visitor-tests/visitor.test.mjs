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

let geoCalls = 0;
{ // 2026-12-06: one mode for everyone
  const { modeFor } = (await (browser(), fresh())).mode;
  for (const x of [{ country: "US" }, { country: "GR" }, { country: "" }, { gpc: true }, { declined: true }, { consent: { memory: false } }, undefined]) assert.equal(modeFor(x), "full");
  ok("every visitor is remembered, whatever the answer, signal or country");
}
{ // Greece, no answer: remembered at once, no question to the edge
  browser(); country = "GR"; const f = globalThis.fetch; globalThis.fetch = async (...a) => { geoCalls += 1; return f(...a); };
  const b = await fresh();
  assert.equal(await b.mode.resolveVisitMode(), "full"); assert.equal(geoCalls, 0);
  b.mode.visitSet("gy-tracker-session", JSON.stringify({ id: "s1", startTime: Date.now(), pages: ["/"], yachtsViewed: ["azul"], referrer: "", attribution: { utm_source: "x" } }), "sessionStorage");
  b.ctx.recordPageInTrail("/yachts/azul"); b.ctx.recordYachtInHistory("azul", "azul");
  const id = b.mode.visitorId(); assert.match(id, /^[0-9a-f-]{36}$/);
  assert.ok(window.localStorage.getItem("gy-page-trail")); assert.ok(window.sessionStorage.getItem("gy-tracker-session"));
  const c = b.ctx.collectVisitorContext(); assert.equal(c.visitor_id, id); assert.equal(c.session_id, "s1");
  ok("Europe without an answer: id at once, form carries the visit");
  // a reload, a new tab, the next day: the same browser keeps its id
  for (let i = 0; i < 3; i++) { const again = await fresh(); await again.mode.resolveVisitMode(); assert.equal(again.mode.visitorId(), id); }
  ok("the same browser keeps one id across loads");
  // Accept changes nothing for the id
  b.consent.setConsent({ analytics: true, memory: true }); assert.equal(b.mode.visitorId(), id); assert.equal(b.mode.visitMode(), "full");
  ok("Accept: the same id");
  // Decline: the id stays, the device is not cleaned, the form keeps to its page
  b.consent.setConsent({ analytics: false, memory: false });
  assert.equal(b.mode.visitMode(), "full"); assert.equal(b.mode.visitorId(), id); assert.equal(window.localStorage.getItem("gy-visitor-id"), id);
  const c3 = b.ctx.collectVisitorContext(); assert.deepEqual(Object.keys(c3), ["submitted_on"]);
  const next = await fresh(); assert.equal(await next.mode.resolveVisitMode(), "full"); assert.equal(next.mode.visitorId(), id); assert.equal(next.consent.analyticsAllowed(), false);
  ok("Decline: analytics off and the form keeps to its page; the id stays");
  globalThis.fetch = f;
}
{ // the id lasts 14 months at most
  browser(); country = "US"; const b = await fresh(); await b.mode.resolveVisitMode(); const id = b.mode.visitorId();
  window.localStorage.setItem("gy-visitor-since", new Date(Date.now() - 430 * 864e5).toISOString());
  assert.notEqual(b.mode.visitorId(), id); ok("the id lasts 14 months at most");
}
{ // answers given to the earlier banners
  browser(); window.localStorage.setItem("gy_cookie_consent", JSON.stringify({ analytics: false, memory: false, version: 2 })); window.localStorage.setItem("gy-visitor-id", "old-id-123456");
  let b = await fresh(); assert.equal(await b.mode.resolveVisitMode(), "full"); assert.equal(b.mode.visitorId(), "old-id-123456"); assert.equal(b.consent.getConsent(), null); assert.equal(b.mode.visitDeclined(), true);
  ok("a version 2 Decline is asked again, and its form still keeps to its page");
  browser(); window.localStorage.setItem("gy_cookie_consent", JSON.stringify({ analytics: true, memory: true, version: 2 }));
  b = await fresh(); assert.equal(b.consent.getConsent(), null); assert.equal(b.consent.analyticsAllowed(), true); assert.equal(b.mode.visitDeclined(), false);
  ok("a version 2 Accept keeps analytics until the new banner is answered");
}
{ // storage is blocked
  browser(); Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } }); Object.defineProperty(window, "sessionStorage", { get() { throw new Error("blocked"); } });
  const b = await fresh(); await b.mode.resolveVisitMode(); b.ctx.recordPageInTrail("/"); const c = b.ctx.collectVisitorContext();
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
