// The clients' list follows the Helm (George, 19/12/2026).
//
// "Connect it with the Helm." Until now a Helm client joined the clients'
// list only when a proposal was sent from the Helm itself. Before every
// episode letter this reads the Helm's requests (read only) and adds the
// clients we are working with, or have worked with, to the clients' list.
//
// Who is added: direct clients with at least one request in one of the
// allowed states (ASK_GEORGE_LETTER.helmStatuses, or the KV key
// podcast_letter:helm_statuses as a comma list, so the choice can change
// without a deploy).
//
// Who is never added, whatever the Helm says:
//   - anyone who unsubscribed (profile.unsubscribed_lists / newsletter_opt_out)
//   - anyone on the suppression list (bounce or complaint)
//   - travel advisors (they have their own list) and our own addresses
//
// Nothing is written to the Helm. Nothing here sends an email.

import { getCabinDb } from "@/lib/cabin/supabase";
import { kvGet, kvSet, kvSadd, kvSismember } from "@/lib/kv";
import { isSuppressed } from "./resend";

export const HELM_STATUSES_DEFAULT = ["sent", "in_conversation", "won"];
const KNOWN = new Set(["new", "drafted", "sent", "in_conversation", "won", "lost"]);
const SETS = { bridge: "subscribers:bridge", wake: "subscribers:wake" };
const LEGACY_SET = "newsletter:subscribers";

function usable(email) {
  const e = String(email || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || e.length > 254) return null;
  const domain = e.slice(e.indexOf("@") + 1);
  if (domain === "georgeyachts.com" || domain === "example.com" || domain === "example.org") return null;
  if (domain.endsWith(".invalid") || domain.endsWith(".test") || domain.endsWith(".localhost")) return null;
  return e;
}

/** Which Helm addresses qualify. Pure: rows in, sorted list out. */
export function eligibleHelmEmails(rows, statuses = HELM_STATUSES_DEFAULT) {
  const allow = new Set(statuses);
  const byEmail = new Map();
  for (const r of rows ?? []) {
    const e = usable(r?.client_email);
    if (!e) continue;
    const cur = byEmail.get(e) ?? { advisor: false, ok: false };
    if (r.request_type && r.request_type !== "direct_client") cur.advisor = true;
    if (allow.has(r.status)) cur.ok = true;
    byEmail.set(e, cur);
  }
  return [...byEmail.entries()].filter(([, v]) => v.ok && !v.advisor).map(([e]) => e).sort();
}

export async function helmStatuses(fallback = HELM_STATUSES_DEFAULT) {
  try {
    const raw = await kvGet("podcast_letter:helm_statuses");
    const list = String(raw ?? "").split(",").map((s) => s.trim().toLowerCase()).filter((s) => KNOWN.has(s));
    if (list.length) return list;
  } catch {
    /* fall through */
  }
  return fallback;
}

async function readProfile(email) {
  try {
    const raw = await kvGet(`profile:${email}`);
    return raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : null;
  } catch {
    return null;
  }
}

export async function syncHelmClients({ stream = "bridge", statuses, dryRun = false } = {}) {
  const allow = statuses ?? (await helmStatuses());
  const { data, error } = await getCabinDb().from("helm_requests").select("client_email,status,request_type").limit(5000);
  if (error) throw new Error(`helm read failed: ${error.message}`);

  const out = { ok: true, stream, statuses: allow, helm_clients: 0, already_on_list: 0, added: 0, left_out_unsubscribed: 0, left_out_suppressed: 0, left_out_advisor_list: 0, dry_run: dryRun };
  const now = new Date().toISOString();
  for (const email of eligibleHelmEmails(data, allow)) {
    out.helm_clients += 1;
    const on = await kvSismember(SETS[stream], email).catch(() => 0);
    if (on === 1 || on === "1") { out.already_on_list += 1; continue; }
    if (stream === "bridge") {
      const adv = await kvSismember(SETS.wake, email).catch(() => 0);
      if (adv === 1 || adv === "1") { out.left_out_advisor_list += 1; continue; }
    }
    if (await isSuppressed(email)) { out.left_out_suppressed += 1; continue; }
    const profile = await readProfile(email);
    const unsub = Array.isArray(profile?.unsubscribed_lists) ? profile.unsubscribed_lists : [];
    if (profile?.newsletter_opt_out === true || unsub.includes(stream)) { out.left_out_unsubscribed += 1; continue; }

    out.added += 1;
    if (dryRun) continue;
    await kvSadd(SETS[stream], email);
    await kvSadd(LEGACY_SET, email).catch(() => {});
    const consent = { list: stream, method: "helm_client", timestamp: now, ip_address: null, user_agent: "helm-sync" };
    const next = profile
      ? { ...profile, lists: [...new Set([...(Array.isArray(profile.lists) ? profile.lists : []), stream])], last_engaged_at: now, consent_record: [...(Array.isArray(profile.consent_record) ? profile.consent_record : []), consent] }
      : { email, lists: [stream], source: "helm", subscribed_at: now, last_engaged_at: now, unsubscribed_lists: [], language: "en", notes: "", gy_command_contact_id: null, consent_record: [consent] };
    await kvSet(`profile:${email}`, JSON.stringify(next));
  }
  return out;
}
