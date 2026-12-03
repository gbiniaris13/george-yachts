// 2026-12-03 (George): "Any yacht you already have your eye on?", the one
// optional question shared by the three charter request forms (/inquiry,
// the micro brief, the full contact form). The visitor's own words only:
// never pre-filled from the page they are on. It travels to George and to
// the Helm, and never into the acknowledgement email.
export const YACHT_IN_MIND = {
  label: "Any yacht you already have your eye on?",
  helper: "Optional. A name or model, one you've seen online or chartered before.",
  placeholder: "e.g. Lagoon 50, or the yacht you chartered last summer",
  max: 120,
};

/** One clean line, at most 120 characters. Never throws, never rejects. */
export function cleanYachtInMind(v) {
  return typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, YACHT_IN_MIND.max) : "";
}

export function escapeHtml(v) {
  return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
