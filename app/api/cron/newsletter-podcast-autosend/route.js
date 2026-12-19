// The episode letter cron (George, 19/12/2026). Every day at 13:10 UTC.
// runPodcastSend() decides: it sends only when a live episode has not had
// its letter yet, never on a Tuesday or a Thursday, and once per episode.
// ?force=1 with the CRON_SECRET skips the day and in-flight gates.

import { NextResponse } from "next/server";
import { runPodcastSend } from "@/lib/newsletter/podcast-send";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

export async function GET(request) {
  const url = new URL(request.url);
  const auth = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") || url.searchParams.get("key");
  const vercelCron = request.headers.get("x-vercel-cron");
  if (auth !== process.env.CRON_SECRET && !vercelCron) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const result = await runPodcastSend({ force: url.searchParams.get("force") === "1" });
  return NextResponse.json(result);
}
