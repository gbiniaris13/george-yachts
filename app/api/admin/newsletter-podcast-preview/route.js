// What the episode letter would be (19/12/2026). The same assembler,
// validator and template as the send, but no draft, no issue number, no
// mark and no email.
//
//   GET ?episode=<slug>            JSON: subject, preheader, body, validation
//   GET ?episode=<slug>&html=1     the rendered email itself
//   &stream=bridge|wake            default bridge
//
// Auth: NEWSLETTER_PROXY_SECRET / NEWSLETTER_UNSUB_SECRET / CRON_SECRET.

import { NextResponse } from "next/server";
import { ASK_GEORGE_EPISODES, ASK_GEORGE_LETTER } from "@/lib/askGeorgeEpisodes";
import { assembleBody } from "@/lib/newsletter/body-assembler";
import { validateNewsletterContent } from "@/lib/newsletter/validator";
import { buildNewsletterEmail } from "@/lib/newsletter/email-template";
import { unsubscribeUrlFor } from "@/lib/newsletter/resend";
import { episodesDue, quietDay } from "@/lib/newsletter/podcast-send";
import { syncHelmClients, helmStatuses } from "@/lib/newsletter/helm-sync";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function isAuthorized(request) {
  const url = new URL(request.url);
  const provided = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") || url.searchParams.get("key") || "";
  return [process.env.NEWSLETTER_PROXY_SECRET, process.env.NEWSLETTER_UNSUB_SECRET, process.env.CRON_SECRET]
    .filter(Boolean)
    .some((s) => provided === s);
}

export async function GET(request) {
  if (!isAuthorized(request)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const url = new URL(request.url);
  const stream = String(url.searchParams.get("stream") ?? "bridge").toLowerCase();
  if (!["bridge", "wake"].includes(stream)) return NextResponse.json({ error: "stream must be bridge or wake" }, { status: 400 });
  const slug = String(url.searchParams.get("episode") ?? "").trim() ||
    Object.entries(ASK_GEORGE_EPISODES).filter(([, e]) => e.live).sort((a, b) => b[1].number - a[1].number)[0]?.[0];
  const ep = slug ? ASK_GEORGE_EPISODES[slug] : null;
  if (!ep || !ep.live) return NextResponse.json({ error: "no live episode with that slug" }, { status: 404 });

  const built = assembleBody({ content_type: "podcast", stream, episode: { slug, ...ep } });
  const validation = validateNewsletterContent({ body_text: built.body_text, subject: built.subject, stream, content_type: "podcast" });
  const email = buildNewsletterEmail({
    stream,
    subject: built.subject,
    preheader: built.preheader,
    body_text: built.body_text,
    hero_image_url: built.hero_image_url,
    unsubscribe_url: unsubscribeUrlFor("george@georgeyachts.com", { list: stream }),
  });
  if (url.searchParams.get("html") === "1") {
    return new NextResponse(email.html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
  }
  // What the Helm link would do today. Counts only, nothing is written.
  let helm = null;
  if (stream === "bridge") {
    try {
      helm = await syncHelmClients({ stream, statuses: await helmStatuses(ASK_GEORGE_LETTER.helmStatuses), dryRun: true });
    } catch (err) {
      helm = { ok: false, error: String(err?.message || err) };
    }
  }
  return NextResponse.json({
    ok: validation.ok,
    helm,
    stream,
    episode: slug,
    subject: built.subject,
    preheader: built.preheader,
    body_text: built.body_text,
    hero_image_url: built.hero_image_url,
    validation,
    letter: ASK_GEORGE_LETTER,
    due_now: episodesDue(new Date()).map((e) => e.number),
    quiet_day_today: quietDay(new Date()),
  });
}
