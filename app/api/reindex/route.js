import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import crypto from "crypto";

export const dynamic = "force-dynamic";

const SITE_URL = "https://georgeyachts.com";
const INDEXNOW_KEY = process.env.INDEXNOW_KEY;
const SANITY_WEBHOOK_SECRET = process.env.SANITY_WEBHOOK_SECRET;

/**
 * Verify Sanity HMAC webhook signature.
 * Sanity sends: sanity-webhook-signature: t=TIMESTAMP,v1=SIGNATURE
 * We compute: HMAC-SHA256(secret, "TIMESTAMP.BODY") and compare.
 */
function verifySanitySignature(rawBody, signatureHeader) {
  if (!signatureHeader || !SANITY_WEBHOOK_SECRET) return false;

  try {
    const parts = {};
    for (const pair of signatureHeader.split(",")) {
      const [key, val] = pair.split("=", 2);
      parts[key.trim()] = val;
    }

    const timestamp = parts["t"];
    const signature = parts["v1"];
    if (!timestamp || !signature) return false;

    const payloadToSign = `${timestamp}.${rawBody}`;
    const computed = crypto
      .createHmac("sha256", SANITY_WEBHOOK_SECRET)
      .update(payloadToSign)
      .digest("hex");

    return crypto.timingSafeEqual(
      Buffer.from(computed, "hex"),
      Buffer.from(signature, "hex")
    );
  } catch (err) {
    console.error("[reindex] Signature verification error:", err);
    return false;
  }
}

/**
 * Read the slug out of whatever the caller sent.
 *
 * ── The bug this closes ──────────────────────────────────────────────────
 *
 * The handlers took `slug` and dropped it straight into a template literal.
 * A string worked. An object did not: Sanity's slug field is
 * `{_type: "slug", current: "wombat"}`, and a webhook projection that
 * forwards the field rather than `slug.current` sends exactly that. The
 * template literal then stringified it, the route revalidated
 * "/yachts/[object Object]", which is a path that does not exist and which
 * revalidatePath accepts without complaint, and the response came back 200
 * with an "ok" for every service. Caught on 8 September while flushing two
 * yacht pages by hand: both reported success and neither page changed.
 *
 * A cache flush that silently does nothing is worse than one that fails,
 * because nobody goes looking. So this accepts either shape, and anything
 * that is not a plain slug is a 400 rather than a cheerful 200.
 */
function readSlug(raw) {
  const value =
    typeof raw === "string"
      ? raw
      : raw && typeof raw === "object" && typeof raw.current === "string"
        ? raw.current
        : null;
  if (!value) return null;
  const slug = value.trim().replace(/^\/+|\/+$/g, "");
  // A slug is one path segment. Anything with a slash, a space or a bracket
  // in it is a mistake somewhere upstream and must not reach revalidatePath.
  if (!slug || !/^[a-z0-9][a-z0-9-]*$/i.test(slug)) return null;
  return slug;
}

/**
 * Sanity Webhook → Full auto-SEO pipeline.
 *
 * Sanity sends a POST with:
 *   { _type: "post", slug: "my-article", operation: "create" | "update" | "delete" }
 *
 * We then:
 *   1. Revalidate affected Next.js pages (instant cache bust)
 *   2. Ping Google's sitemap endpoint
 *   3. Submit the specific URL to IndexNow (Bing, Yandex, Naver + Google)
 *   4. Ping Bing sitemap endpoint
 */
export async function POST(request) {
  try {
    const rawBody = await request.text();

    // ── Verify webhook signature (HMAC) or shared secret fallback ──
    const signatureHeader = request.headers.get("sanity-webhook-signature");
    const legacySecret = request.headers.get("x-sanity-webhook-secret");

    if (signatureHeader) {
      // Sanity HMAC signature verification (preferred)
      if (!verifySanitySignature(rawBody, signatureHeader)) {
        console.error("[reindex] HMAC signature verification failed");
        return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
      }
    } else if (SANITY_WEBHOOK_SECRET && legacySecret !== SANITY_WEBHOOK_SECRET) {
      // Fallback: shared secret header (for backward compatibility)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = JSON.parse(rawBody);
    const { _type, slug: rawSlug, operation } = body;

    if (!_type || !rawSlug) {
      return NextResponse.json(
        { error: "Missing _type or slug" },
        { status: 400 }
      );
    }

    const slug = readSlug(rawSlug);
    if (!slug) {
      return NextResponse.json(
        {
          error:
            "Unreadable slug. Send a string, or the Sanity slug object with a `current` field.",
          received: rawSlug,
        },
        { status: 400 }
      );
    }

    // ── Build the full URL based on content type ──
    const url = buildUrl(_type, slug);
    if (!url) {
      return NextResponse.json(
        { error: `Unknown content type: ${_type}` },
        { status: 400 }
      );
    }

    const results = { url, operation: operation || "update", actions: [] };

    // ── 0. Revalidate Next.js cache (instant page updates) ──
    const pathsToRevalidate = getRevalidationPaths(_type, slug);
    const tagsToRevalidate = getRevalidationTags(_type);

    for (const path of pathsToRevalidate) {
      try {
        revalidatePath(path);
      } catch (err) {
        console.error(`[reindex] Failed to revalidate path ${path}:`, err);
      }
    }
    for (const tag of tagsToRevalidate) {
      try {
        revalidateTag(tag);
      } catch (err) {
        console.error(`[reindex] Failed to revalidate tag ${tag}:`, err);
      }
    }
    results.actions.push({
      service: "next-revalidate",
      status: "ok",
      paths: pathsToRevalidate,
      tags: tagsToRevalidate,
    });

    // ── 1. Ping Google Sitemap ──
    try {
      const googlePing = `https://www.google.com/ping?sitemap=${encodeURIComponent(
        `${SITE_URL}/sitemap.xml`
      )}`;
      await fetch(googlePing, { method: "GET" });
      results.actions.push({ service: "google-ping", status: "ok" });
    } catch (err) {
      results.actions.push({
        service: "google-ping",
        status: "error",
        message: err.message,
      });
    }

    // ── 2. Submit to IndexNow ──
    if (INDEXNOW_KEY) {
      try {
        const urlsToPing = [url, `${SITE_URL}/blog`];
        const indexNowResponse = await fetch(
          "https://api.indexnow.org/indexnow",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              host: "georgeyachts.com",
              key: INDEXNOW_KEY,
              keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
              urlList: urlsToPing,
            }),
          }
        );
        results.actions.push({
          service: "indexnow",
          status: indexNowResponse.ok ? "ok" : "error",
          httpStatus: indexNowResponse.status,
        });
      } catch (err) {
        results.actions.push({
          service: "indexnow",
          status: "error",
          message: err.message,
        });
      }
    } else {
      results.actions.push({
        service: "indexnow",
        status: "skipped",
        message: "INDEXNOW_KEY not configured",
      });
    }

    // ── 3. Ping Bing Sitemap ──
    try {
      const bingPing = `https://www.bing.com/ping?sitemap=${encodeURIComponent(
        `${SITE_URL}/sitemap.xml`
      )}`;
      await fetch(bingPing, { method: "GET" });
      results.actions.push({ service: "bing-ping", status: "ok" });
    } catch (err) {
      results.actions.push({
        service: "bing-ping",
        status: "error",
        message: err.message,
      });
    }

    console.log("[reindex]", JSON.stringify(results));
    return NextResponse.json(results, { status: 200 });
  } catch (err) {
    console.error("[reindex] Error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * Determine which Next.js paths to revalidate based on content type
 */
function getRevalidationPaths(type, slug) {
  const paths = ["/"];  // Always revalidate homepage

  // 2026-12-21: the client app reads two lists straight from the site, the
  // articles from /feed.xml and the fleet from /api/fleet. Both keep their
  // answer for an hour, so a new article or a changed yacht reached the app
  // up to an hour late. They are refreshed here with the pages they mirror.
  if (type === "post") {
    paths.push(`/blog/${slug}`, "/blog", "/llms.txt", "/feed.xml");
  } else if (type === "yacht") {
    paths.push(`/yachts/${slug}`, "/private-fleet", "/explorer-fleet", "/api/fleet");
  } else if (type === "itinerary") {
    paths.push(`/yacht-itineraries-greece/${slug}`, "/yacht-itineraries-greece");
  } else if (type === "teamMember") {
    paths.push(`/team/${slug}`, "/team");
  } else if (type === "dataReport") {
    paths.push("/greek-charter-index-2026", "/sitemap.xml", "/llms.txt");
  }

  return paths;
}

/**
 * Determine which Next.js cache tags to revalidate
 */
function getRevalidationTags(type) {
  if (type === "post") return ["posts"];
  if (type === "yacht") return ["yachts"];
  return [];
}

/**
 * Map Sanity document types to their public URLs
 */
function buildUrl(type, slug) {
  const routes = {
    post: `/blog/${slug}`,
    yacht: `/yachts/${slug}`,
    // destination route retired 2026-04-21 — if Sanity still
    // sends destination docs they'll just no-op (path = null)
    itinerary: `/yacht-itineraries-greece/${slug}`,
    teamMember: `/team/${slug}`,
    // Stage 2 (Task 6) - fixed route for the current edition; ignores slug.
    dataReport: `/greek-charter-index-2026`,
  };

  const path = routes[type];
  if (!path) return null;
  return `${SITE_URL}${path}`;
}

/**
 * GET — Health check / manual trigger (no auth required)
 * Usage: /api/reindex?type=post&slug=my-article
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const rawSlug = searchParams.get("slug");

  if (!type || !rawSlug) {
    return NextResponse.json({
      status: "ready",
      message:
        "Reindex webhook is active. POST from Sanity or GET with ?type=post&slug=my-article",
      supportedTypes: ["post", "yacht", "destination", "itinerary", "teamMember"],
    });
  }

  // Manual trigger — run revalidation + pings directly (bypasses auth)
  const slug = readSlug(rawSlug);
  if (!slug) {
    return NextResponse.json(
      { error: "Unreadable slug.", received: rawSlug },
      { status: 400 }
    );
  }
  const url = buildUrl(type, slug);
  if (!url) {
    return NextResponse.json({ error: `Unknown content type: ${type}` }, { status: 400 });
  }

  const results = { url, operation: "manual", actions: [] };

  // Revalidate Next.js cache
  const pathsToRevalidate = getRevalidationPaths(type, slug);
  const tagsToRevalidate = getRevalidationTags(type);

  for (const path of pathsToRevalidate) {
    try { revalidatePath(path); } catch (err) {
      console.error(`[reindex] Failed to revalidate path ${path}:`, err);
    }
  }
  for (const tag of tagsToRevalidate) {
    try { revalidateTag(tag); } catch (err) {
      console.error(`[reindex] Failed to revalidate tag ${tag}:`, err);
    }
  }
  results.actions.push({
    service: "next-revalidate",
    status: "ok",
    paths: pathsToRevalidate,
    tags: tagsToRevalidate,
  });

  // Ping IndexNow
  if (INDEXNOW_KEY) {
    try {
      const indexNowResponse = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          host: "georgeyachts.com",
          key: INDEXNOW_KEY,
          keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
          urlList: [url],
        }),
      });
      results.actions.push({
        service: "indexnow",
        status: indexNowResponse.ok ? "ok" : "error",
        httpStatus: indexNowResponse.status,
      });
    } catch (err) {
      results.actions.push({ service: "indexnow", status: "error", message: err.message });
    }
  }

  console.log("[reindex] manual:", JSON.stringify(results));
  return NextResponse.json(results, { status: 200 });
}
