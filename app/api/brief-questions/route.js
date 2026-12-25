// /api/brief-questions — the questions of "Brief George", read-only.
//
// 2026-12-21: the client app shows the same brief as /inquiry. It used to
// carry a hand copy of the questions; it now reads them here, so a question
// changed on the site changes in the app with the next deploy and nobody
// retypes anything. The list itself lives in lib/briefQuestions.js, the same
// file the form on /inquiry reads.
//
// GET only. Nothing is received, stored or sent: a brief still goes to
// George through /api/lead-gate, exactly as before.
//
// Not a page. /api/ is already closed to crawlers in robots.js and no
// sitemap lists it; X-Robots-Tag covers any crawler that arrives anyway.

import { NextResponse } from "next/server";
import { briefQuestionsForApp } from "@/lib/briefQuestions";

// Built once per deploy: the answer can only change when the code does.
export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(briefQuestionsForApp(), {
    headers: {
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=300",
    },
  });
}
