import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";
import { kvGet, kvSet } from "@/lib/kv";
import { upsertFormContact } from "@/lib/crmContact";
import { cleanYachtInMind } from "@/lib/yachtInMind";

export const dynamic = "force-dynamic";

// 2026-08-23, the rescue net, narrowed on 2026-12-03 (see BROKEN_SEND): a
// brief the client sent and that did not go through reaches George anyway.
// Never called on a completed submission.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function phoneDigits(v) {
  return (v || "").replace(/\D/g, "");
}

// 2026-12-03 (George): we keep only what a client sends. A form that was never
// sent is not collected any more. The one case left is the client who DID press
// Send and the send broke on the way (server error, no network): that brief is
// theirs to us, and forms never lose leads. Pages cached before this change
// still beacon unfinished forms; they end here, unread and unstored.
const BROKEN_SEND = /^(http_\d{3}|network_error|in_flight|recaptcha_(timeout|error))$/;

export async function POST(request) {
  const headers = { "Cache-Control": "no-cache, no-store, must-revalidate" };

  // Tighter than the main form: this fires from a beacon, not a click.
  const rl = checkRateLimit(request, { max: 3, windowMs: 60000 });
  if (!rl.ok) {
    return NextResponse.json({ ok: true }, { status: 200, headers });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: true }, { status: 200, headers });
  }

  try {
    // Honeypot: bots that autofill the hidden field get a silent 200
    if (payload.website && payload.website.trim() !== "") {
      return NextResponse.json({ ok: true }, { status: 200, headers });
    }

    if (!(Number(payload.submit_attempts) > 0) || !BROKEN_SEND.test(String(payload.last_submit_error || ""))) {
      return NextResponse.json({ ok: true }, { status: 200, headers });
    }

    const name = (payload.name || "").trim().slice(0, 200);
    const email = (payload.email || "").trim().slice(0, 200);
    const phone = (payload.phone || "").trim().slice(0, 50);
    const validEmail = EMAIL_RE.test(email);
    const validPhone = phoneDigits(phone).length >= 7;

    // Only worth rescuing if George can actually reach them
    if (!validEmail && !validPhone) {
      return NextResponse.json({ ok: true }, { status: 200, headers });
    }

    // Dedupe for 24h per reachable identity, across tabs and repeat
    // visits, so George never gets the same half-brief twice.
    const identity = (validEmail ? email : phoneDigits(phone)).toLowerCase();
    const dedupeKey = `partial_brief:${identity}`;
    try {
      const seen = await kvGet(dedupeKey);
      if (seen) return NextResponse.json({ ok: true }, { status: 200, headers });
      await kvSet(dedupeKey, "1", 86400);
    } catch {}

    const fields = [
      name ? `Name: ${name}` : null,
      validEmail ? `Email: ${email}` : null,
      phone ? `Phone: ${phone}` : null,
      payload.country ? `Country: ${String(payload.country).slice(0, 100)}` : null,
      payload.yacht_type ? `Type: ${String(payload.yacht_type).slice(0, 100)}` : null,
      payload.guests ? `Guests: ${String(payload.guests).slice(0, 20)}` : null,
      payload.budget ? `Budget: ${String(payload.budget).slice(0, 100)}` : null,
      payload.check_in ? `Dates: ${String(payload.check_in).slice(0, 20)} -> ${String(payload.check_out || "?").slice(0, 20)}` : null,
      payload.timing && payload.timing !== "Exact dates" ? `When: ${String(payload.timing).slice(0, 40)}` : null,
      cleanYachtInMind(payload.yacht_in_mind) ? `Yacht in mind: ${cleanYachtInMind(payload.yacht_in_mind)}` : null,
      payload.message ? `Message: ${String(payload.message).slice(0, 2000)}` : null,
    ].filter(Boolean);

    // George's #2 also applies to rescued briefs: what they viewed
    // tells George how to open the conversation. Client-supplied,
    // so type-checked and clipped.
    const ctx = payload.visitor_context;
    if (ctx && typeof ctx === "object") {
      const seen = [
        ...new Set([
          ...(Array.isArray(ctx.yachts_this_visit) ? ctx.yachts_this_visit : []),
          ...(Array.isArray(ctx.yachts_history) ? ctx.yachts_history : []),
        ]),
      ].filter((v) => typeof v === "string").slice(0, 8).map((s) => s.slice(0, 60));
      if (seen.length) fields.push(`Viewed: ${seen.join(", ")}`);
      if (Number.isFinite(ctx.session_minutes) && ctx.session_minutes > 0 && ctx.session_minutes < 600) {
        fields.push(`${ctx.session_minutes} min on site`);
      }
    }

    // 2026-08-28: did they press the button? Until now nobody could
    // say, because GA4 and Clarity are consent gated and the two lost
    // briefs had not consented. This line answers it without asking
    // anyone's permission, because it rides the beacon George already
    // receives.
    const attempts = Number(payload.submit_attempts) || 0;
    if (attempts > 0) {
      const why = String(payload.last_submit_error || "unknown").slice(0, 40);
      fields.push(`PRESSED SUBMIT ${attempts} time(s) and it did not go through (${why})`);
    }

    const brief = fields.join("\n");

    const telegramText = [
      `⚠️ *A brief that failed to send*`,
      `_The client pressed Send and it did not go through. What they wrote:_`,
      ``,
      brief,
      ``,
      `_Reach out personally, they asked for a yacht and the form let them down._`,
    ].join("\n");

    const results = await Promise.allSettled([
      (async () => {
        const { telegramGeorgeFull } = await import("@/lib/notifyGeorge");
        await telegramGeorgeFull(telegramText);
      })(),
      (async () => {
        const { emailGeorge } = await import("@/lib/notifyGeorge");
        await emailGeorge({
          subject: `[Failed Send] ${name || email || phone} pressed Send and it did not go through`,
          html: `
            <h3>A brief that failed to send</h3>
            <p>The client pressed Send and it did not go through. What they wrote:</p>
            <p style="white-space: pre-line;">${brief.replace(/</g, "&lt;")}</p>
            <p><em>They asked for a yacht. A personal note from George is due.</em></p>
          `,
          replyTo: validEmail ? email : undefined,
        });
      })(),
      upsertFormContact({
        name: name || (validEmail ? email.split("@")[0] : "Unknown"),
        email: validEmail ? email : null,
        phone: phone || null,
        country: payload.country ? String(payload.country).slice(0, 100) : null,
        source: "website_form_partial",
        description: `Contact form brief that failed to send (rescued)\n${brief}`,
        metadata: { rescued: true },
      }),
    ]);
    void results;

    return NextResponse.json({ ok: true }, { status: 200, headers });
  } catch {
    // A rescue must never surface an error to the leaving visitor
    return NextResponse.json({ ok: true }, { status: 200, headers });
  }
}
