// The episode letter (George, 19/12/2026).
//
// "Every full episode goes to our clients as a newsletter, by itself."
// A daily cron calls runPodcastSend(). It looks at the episodes that are
// live on the site (lib/askGeorgeEpisodes.js) and, for each list in
// ASK_GEORGE_LETTER.streams, sends the newest one that has not had its
// letter yet. One episode, one letter, once: the mark is written before the
// first email leaves, so a second run can never repeat it.
//
// The clients' list follows the Helm: before the letter is composed, the
// clients we are working with in the Helm join the list (helm-sync.js).
//
// It stays out of the way of the other letters:
//   Tuesday   the clients' letter of the month has its day
//   Thursday  the advisors' monthly letter has its day (and the Resend
//             free plan carries about 95 emails a day)
// so an episode published on a Thursday evening goes out on Friday at
// 13:10 UTC, nine in the morning in New York.
//
// Same safety as the other automatic letters: the body is assembled from
// the episode's own entry, the validator can hold it back, and George gets
// an email after every send, every hold and every preview.

import { ASK_GEORGE_EPISODES, ASK_GEORGE_LETTER } from "@/lib/askGeorgeEpisodes";
import { sendDraftAuto } from "./send-draft";
import { sendOpsEmail } from "./ops-email";
import { listInFlight } from "./quota";
import { buildNewsletterEmail } from "./email-template";
import { unsubscribeUrlFor } from "./resend";
import { kvGet, kvSet } from "@/lib/kv";
import { syncHelmClients, helmStatuses } from "./helm-sync";

const LABEL = { bridge: "Bridge (clients)", wake: "Wake (travel agents)" };
const DAY_MS = 86400000;

export const sentKey = (stream, videoId) => `podcast_letter_sent:${stream}:${videoId}`;

function athensWeekday(now) {
  return new Date(now.toLocaleString("en-US", { timeZone: "Europe/Athens" })).getDay();
}

/** Live episodes that may still get a letter, newest first. Pure. */
export function episodesDue(now = new Date(), cfg = ASK_GEORGE_LETTER, episodes = ASK_GEORGE_EPISODES) {
  return Object.entries(episodes)
    .map(([slug, ep]) => ({ slug, ...ep }))
    .filter((ep) => ep.live && ep.videoId && Number(ep.number) >= (cfg.fromEpisode ?? 1))
    .filter((ep) => {
      const up = Date.parse(ep.uploadDate);
      if (Number.isNaN(up)) return false;
      const age = now.getTime() - up;
      // `letterFrom` holds one letter until its own day (George, 29/12/2026:
      // episode 3 goes to the clients on Monday 4 January, not on New Year's Day).
      if (ep.letterFrom && now.getTime() < Date.parse(ep.letterFrom)) return false;
      return age >= 0 && age <= (cfg.maxAgeDays ?? 10) * DAY_MS;
    })
    .sort((a, b) => b.number - a.number);
}

/** Tuesday and Thursday belong to the other letters. Pure. */
export function quietDay(now = new Date()) {
  const d = athensWeekday(now);
  return d === 2 || d === 4;
}

async function stillSending(stream) {
  const inflight = (await listInFlight()) ?? [];
  for (const id of Array.isArray(inflight) ? inflight : []) {
    try {
      const raw = await kvGet(`draft:${id}`);
      const d = raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : null;
      if (d?.stream === stream && d.status !== "sent" && d.status !== "aborted") return d;
    } catch {
      /* skip */
    }
  }
  return null;
}

async function compose(stream, slug) {
  const secret = process.env.NEWSLETTER_PROXY_SECRET || process.env.NEWSLETTER_UNSUB_SECRET || process.env.CRON_SECRET;
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://georgeyachts.com";
  const r = await fetch(`${base}/api/admin/newsletter-compose?key=${encodeURIComponent(secret)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content_type: "podcast", audience: [stream], suppress_telegram: true, episode_slug: slug }),
    cache: "no-store",
  });
  return r.json();
}

export async function runPodcastSend({ now = new Date(), force = false } = {}) {
  const cfg = ASK_GEORGE_LETTER;
  const flag = String(process.env.AUTO_SEND_ENABLED ?? "true").trim().toLowerCase();
  const sendingOn = !["false", "0", "off", "no"].includes(flag) && cfg.live === true;

  if (quietDay(now) && !force) return { ok: true, action: "skipped", reason: "Tuesday and Thursday belong to the other letters" };
  const due = episodesDue(now, cfg);
  if (due.length === 0) return { ok: true, action: "skipped", reason: "no live episode waiting for its letter" };

  const out = [];
  for (const stream of cfg.streams ?? ["bridge"]) {
    const label = LABEL[stream] ?? stream;
    // The newest episode that has not gone to this list. Older ones that
    // were missed are left alone: one letter a run, never a backlog.
    let ep = null;
    for (const cand of due) {
      if (!(await kvGet(sentKey(stream, cand.videoId)))) { ep = cand; break; }
      break; // the newest already went: nothing to do for this list
    }
    if (!ep) { out.push({ stream, action: "skipped", reason: "the newest episode already has its letter" }); continue; }

    const busy = await stillSending(stream);
    if (busy && !force) { out.push({ stream, action: "deferred", reason: `issue #${busy.issue_number ?? "?"} is still sending` }); continue; }

    // The Helm link, clients' list only. A failed read never stops the
    // letter: it goes to the list as it stands and George is told.
    let helm = null;
    if (stream === "bridge") {
      try {
        helm = await syncHelmClients({ stream, statuses: await helmStatuses(cfg.helmStatuses), dryRun: !sendingOn });
      } catch (err) {
        helm = { ok: false, error: String(err?.message || err) };
      }
    }
    const helmLine = !helm
      ? null
      : helm.ok === false
        ? `Helm: could not be read (${helm.error}). The letter used the list as it was.`
        : `Helm: ${helm.added} client${helm.added === 1 ? "" : "s"} ${helm.dry_run ? "would join" : "joined"} the list for this letter, ${helm.already_on_list} already on it, ${helm.left_out_unsubscribed + helm.left_out_suppressed} left out (unsubscribed or bounced).`;

    let res;
    try {
      res = await compose(stream, ep.slug);
    } catch (err) {
      await sendOpsEmail({ subject: `Episode letter - compose failed (${label})`, lines: [`Episode ${ep.number}: ${ep.cardTitle}`, `Error: ${String(err?.message || err)}`] });
      out.push({ stream, action: "compose_failed", error: String(err?.message || err) });
      continue;
    }
    const draft = res?.results?.[0];
    if (!draft?.draft_id || draft.status === "blocked") {
      await sendOpsEmail({
        subject: `Episode letter - HELD BACK by validator (${label})`,
        lines: [
          `Episode ${ep.number}: ${ep.cardTitle}`,
          `Status: ${draft?.status || "no draft created"}`,
          ...(res?.error ? [`Composer said: ${res.error}`] : []),
          `Violations: ${(draft?.violations || []).map((v) => v.rule).join("; ") || "-"}`,
          ``,
          `Nothing was sent. It will be tried again on the next sending day.`,
        ],
      });
      out.push({ stream, action: "blocked", draft });
      continue;
    }

    if (!sendingOn) {
      const raw = await kvGet(`draft:${draft.draft_id}`);
      const d = raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : {};
      const built = buildNewsletterEmail({
        stream,
        subject: d.subject,
        preheader: d.preheader,
        body_text: d.body_text,
        hero_image_url: d.hero_image_url,
        unsubscribe_url: unsubscribeUrlFor("george@georgeyachts.com", { list: stream }),
      });
      await sendOpsEmail({
        subject: `[PREVIEW · not sent] ${d.subject || "Episode letter"} - ${label} → ${draft.audience_size ?? "?"} subscribers`,
        html: built.html,
        lines: [`PREVIEW. This exact email would go to ${draft.audience_size ?? "?"} ${label} subscribers. Nothing was sent.`, ...(helmLine ? [helmLine] : []), ``, built.text || d.body_text || ""],
      });
      out.push({ stream, action: "preview", draftId: draft.draft_id, episode: ep.number, helm });
      continue;
    }

    // The mark goes first. If the send then fails, George hears it by email
    // and the episode is not sent twice by a later run.
    await kvSet(sentKey(stream, ep.videoId), new Date().toISOString());
    const send = await sendDraftAuto(draft.draft_id);
    const lines = [
      `Stream: ${label}`,
      `Episode ${ep.number}: ${ep.cardTitle}`,
      `Status: ${send.status || (send.ok ? "sent" : "error")}`,
      `Delivered: ${send.sent ?? 0} / ${send.recipients ?? 0}`,
      `Suppressed / already-received: ${send.suppressed ?? 0}`,
      `Failed: ${send.failed ?? 0}`,
      ...(helmLine ? [helmLine] : []),
    ];
    if (send.queued) lines.push(`Queued for tomorrow's 00:30 UTC flush (Resend daily cap): ${send.queued}`);
    if (send.failures?.length) lines.push("", ...send.failures.map((f) => `• ${f.email}: ${f.error}`));
    if (!send.ok) lines.push("", `Error: ${send.error || "unknown"}. The episode is marked as sent so it cannot go twice; send it by hand if needed.`);
    await sendOpsEmail({
      subject: send.ok ? `Episode letter sent - ${label} (${send.sent ?? 0} delivered)` : `Episode letter ERROR - ${label}`,
      lines,
    });
    out.push({ stream, action: send.ok ? "sent" : "send_error", draftId: draft.draft_id, episode: ep.number, send, helm });
  }
  return { ok: out.every((r) => r.action !== "send_error" && r.action !== "compose_failed"), results: out };
}
