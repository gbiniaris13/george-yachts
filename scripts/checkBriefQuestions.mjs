#!/usr/bin/env node
/**
 * Is the "Brief George" question list still whole?
 *
 * Since 2026-12-21 the questions of /inquiry live in one file,
 * lib/briefQuestions.js, read by the form and by the client app
 * (/api/brief-questions). One list is safer than two copies, but it also
 * means one careless edit reaches both. This check stops the build when the
 * list is damaged in a way that would cost George a brief:
 *
 *   - a step is missing or added without anyone deciding so;
 *   - two steps share a key, or a key or a question is empty;
 *   - name, email or phone is gone, or no longer required;
 *   - a key the send to /api/lead-gate reads is gone, or a step is asked and
 *     never sent (that happened once: the occasion, until 2026-11-05);
 *   - a tapped question has no answers to tap, or two with the same value;
 *   - the budget steps no longer touch, which the "Your range" line needs;
 *   - what the app receives does not match the list it was built from.
 *
 * Changing the list on purpose? Change EXPECTED below in the same commit.
 * Exits 1 on a problem. No network, no build needed.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = new URL("..", import.meta.url).pathname;
const { BRIEF_STEPS, BUDGET_BANDS, BRIEF_QUESTIONS_VERSION, DEFAULT_REQUIRED_MESSAGE, briefQuestionsForApp } =
  await import(pathToFileURL(join(ROOT, "lib/briefQuestions.js")).href);

// The brief as George approved it, in order. The server reads these names:
// app/api/lead-gate/route.js (name, email, phone and the meta lines) and the
// Helm hook behind it.
const EXPECTED = [
  "when", "guests", "region", "style", "budget", "occasion",
  "name", "email", "phone",
  "found", "charter_history", "yacht_in_mind", "notes",
];
const CONTACT = { name: "text", email: "email", phone: "tel" };
const TYPES = ["choice", "multi", "text", "number", "email", "tel", "textarea"];

const problems = [];
const steps = Array.isArray(BRIEF_STEPS) ? BRIEF_STEPS : [];
const keys = steps.map((s) => s?.key);

if (steps.length !== EXPECTED.length) {
  problems.push(`The brief has ${steps.length} steps, ${EXPECTED.length} are expected.`);
}
for (const k of EXPECTED) {
  if (!keys.includes(k)) problems.push(`The step "${k}" is missing. The send to /api/lead-gate reads it.`);
}
for (const k of keys) {
  if (typeof k !== "string" || !k.trim()) problems.push("A step has an empty key.");
  else if (!EXPECTED.includes(k)) problems.push(`The step "${k}" is new. Add it to EXPECTED here, and to the send in InquiryClient.jsx.`);
}
const dup = keys.filter((k, i) => keys.indexOf(k) !== i);
if (dup.length) problems.push(`Keys used twice: ${[...new Set(dup)].join(", ")}.`);
if (keys.join() !== EXPECTED.join() && steps.length === EXPECTED.length && !dup.length && EXPECTED.every((k) => keys.includes(k))) {
  problems.push(`The order of the steps changed: ${keys.join(", ")}.`);
}

for (const s of steps) {
  const at = `Step "${s?.key}"`;
  if (typeof s?.label !== "string" || !s.label.trim()) problems.push(`${at} has no question.`);
  if (!TYPES.includes(s?.type)) problems.push(`${at} has the type "${s?.type}", which the form does not draw.`);
  if (s?.type === "choice" || s?.type === "multi") {
    const opts = Array.isArray(s.options) ? s.options : [];
    if (!opts.length) problems.push(`${at} has nothing to tap.`);
    const values = opts.map((o) => o?.value);
    if (opts.some((o) => typeof o?.value !== "string" || !o.value.trim() || typeof o?.label !== "string" || !o.label.trim())) {
      problems.push(`${at} has an answer with an empty value or label.`);
    }
    if (values.some((v, i) => values.indexOf(v) !== i)) problems.push(`${at} has two answers with the same value.`);
  }
  if (s?.required && s?.requiredMessage !== undefined && !String(s.requiredMessage).trim()) {
    problems.push(`${at} has an empty "required" message.`);
  }
}

for (const [k, type] of Object.entries(CONTACT)) {
  const s = steps.find((x) => x?.key === k);
  if (!s) continue; // already reported above
  if (!s.required) problems.push(`"${k}" is no longer required. George, 2026-11-02: name, email and phone are required on every request form.`);
  if (s.type !== type) problems.push(`"${k}" has the type "${s.type}", "${type}" is expected (the check on it depends on the type).`);
}
if (typeof DEFAULT_REQUIRED_MESSAGE !== "string" || !DEFAULT_REQUIRED_MESSAGE.trim()) {
  problems.push("The default \"required\" message is empty.");
}

// The budget: steps that touch, so "30-40" and "40-50" read as one range.
const bands = Array.isArray(BUDGET_BANDS) ? BUDGET_BANDS : [];
if (!bands.length) problems.push("The budget has no steps.");
bands.forEach((b, i) => {
  const next = bands[i + 1];
  if (next && b.hi !== next.lo) problems.push(`Budget steps "${b.key}" and "${next.key}" do not touch.`);
  if (!next && b.hi !== null) problems.push(`The last budget step "${b.key}" should be open ended.`);
});
const budget = steps.find((s) => s?.key === "budget");
if (budget && (budget.options || []).map((o) => o.value).join() !== bands.map((b) => b.key).join()) {
  problems.push("The budget question does not offer exactly the budget steps.");
}

// Asked and sent: every step's answer is read by the form's send.
let form = "";
try {
  form = readFileSync(join(ROOT, "app/inquiry/InquiryClient.jsx"), "utf8");
} catch {
  problems.push("app/inquiry/InquiryClient.jsx could not be read.");
}
if (form) {
  const send = form.slice(form.indexOf("const submit = async"), form.indexOf("const onKeyDown"));
  if (!send.includes('fetch("/api/lead-gate"')) problems.push("The send to /api/lead-gate was not found in InquiryClient.jsx.");
  for (const k of keys) {
    if (typeof k === "string" && k && !send.includes(`answers.${k}`)) {
      problems.push(`The step "${k}" is asked and never sent: the send in InquiryClient.jsx does not read answers.${k}.`);
    }
  }
  // The form draws the list at build time. It must never wait for the
  // network to know its own questions.
  if (/brief-questions/.test(form.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, ""))) {
    problems.push("InquiryClient.jsx mentions /api/brief-questions in code. The form must read lib/briefQuestions.js directly, never the endpoint.");
  }
}

// What the app receives.
const out = briefQuestionsForApp();
if (!Number.isInteger(BRIEF_QUESTIONS_VERSION) || BRIEF_QUESTIONS_VERSION < 1) problems.push("BRIEF_QUESTIONS_VERSION must be a whole number, 1 or more.");
if (out.version !== BRIEF_QUESTIONS_VERSION) problems.push("The JSON for the app does not carry the version.");
if (out.count !== steps.length || !Array.isArray(out.questions) || out.questions.length !== steps.length) {
  problems.push("The JSON for the app does not carry every question, or its count is wrong.");
} else {
  out.questions.forEach((q, i) => {
    if (q.key !== steps[i].key || q.label !== steps[i].label || q.position !== i + 1) {
      problems.push(`The JSON for the app differs from the list at question ${i + 1}.`);
    }
  });
}

if (problems.length) {
  console.error("Brief questions guard: FAILED");
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`Brief questions guard: clean (${steps.length} steps, version ${BRIEF_QUESTIONS_VERSION}).`);
