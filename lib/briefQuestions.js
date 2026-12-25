// lib/briefQuestions.js
//
// The questions of "Brief George" (/inquiry), in one place.
//
// 2026-12-21: the client app shows the same brief, and until now it carried
// a hand copy of these questions that had to be retyped whenever one changed
// here. Two readers now share this file:
//   - app/inquiry/InquiryClient.jsx, the form the visitor sees;
//   - app/api/brief-questions/route.js, a read-only JSON list for the app.
// Change a question here and both follow.
//
// Only the questions live here. What happens to the answers (the checks on
// name, email and phone, the send to /api/lead-gate, the rescue net) stays in
// InquiryClient.jsx and in lib/requiredContact.js, untouched.

import { YACHT_IN_MIND } from "./yachtInMind.js";
import { REQUIRED_NOTE, REQUIRED_MESSAGES } from "./requiredContact.js";

/* ─── Question set ─────────────────────────────────────────────── */
// Phase 24 (luxury rebuild, 2026-05-05) — Boss spec: SIX brief fields
// only, plus contact. The earlier 13-step funnel had grown over time
// to capture every conversion micro-signal; for the Forbes-launch
// audience that's overkill — UHNW guests brief in six lines, not
// thirteen. Removed: fleet (broker asks), yacht_of_interest (broker
// asks if visitor came from a yacht page), duration (broker infers
// from "when"). Kept the six Boss-confirmed fields:
//   1. When · 2. Who · 3. Where · 4. What excites · 5. Budget · 6. Special
export const BUDGET_BANDS = [
  { key: "20-30", lo: 20, hi: 30, label: "€20,000 - €30,000" },
  { key: "30-40", lo: 30, hi: 40, label: "€30,000 - €40,000" },
  { key: "40-50", lo: 40, hi: 50, label: "€40,000 - €50,000" },
  { key: "50-60", lo: 50, hi: 60, label: "€50,000 - €60,000" },
  { key: "60-70", lo: 60, hi: 70, label: "€60,000 - €70,000" },
  { key: "70-80", lo: 70, hi: 80, label: "€70,000 - €80,000" },
  { key: "80-90", lo: 80, hi: 90, label: "€80,000 - €90,000" },
  { key: "90-100", lo: 90, hi: 100, label: "€90,000 - €100,000" },
  { key: "100+", lo: 100, hi: null, label: "€100,000+" },
];

export const BRIEF_STEPS = [
  {
    key: "when",
    label: "Roughly when would you like to sail?",
    type: "choice",
    options: [
      { value: "may", label: "May" },
      { value: "june", label: "June" },
      { value: "july", label: "July" },
      { value: "august", label: "August" },
      { value: "september", label: "September" },
      { value: "october", label: "October" },
      { value: "flexible", label: "I'm flexible / other month" },
    ],
  },
  {
    key: "guests",
    label: "How many guests on board?",
    type: "number",
    min: 2,
    max: 30,
    placeholder: "e.g. 6",
  },
  {
    key: "region",
    label: "Which waters call you?",
    type: "choice",
    options: [
      { value: "cyclades", label: "Cyclades - Mykonos, Santorini, Paros" },
      { value: "ionian", label: "Ionian - Corfu, Lefkada, Kefalonia" },
      { value: "saronic", label: "Saronic Gulf - Hydra, Spetses" },
      { value: "mix", label: "A mix / I'd like a recommendation" },
    ],
  },
  {
    key: "style",
    label: "Describe this charter in three words.",
    type: "text",
    placeholder: "e.g. quiet, scenic, unhurried",
  },
  // 2026-11-30 (George): the budget is required, in steps of EUR 10,000,
  // and the guest may tap more than one step to show a range (80, 90 and
  // 100 reads as EUR 70,000 to 100,000). Requests that arrived with a
  // budget booked about four times as often as those without.
  {
    key: "budget",
    label: "What's your weekly budget, all in?",
    type: "multi",
    required: true,
    // George 30/11: say what all in means, beautifully, for someone who
    // has never chartered: MYBA, VAT, the APA and what it covers.
    note: [
      "All in means the whole week in one figure: the charter fee for the yacht and her crew, VAT, and the APA.",
      "The APA, the Advance Provisioning Allowance, covers your food and drinks, fuel, and marina and port fees. The captain spends it at cost, with receipts, and whatever is left comes back to you. It works much like all-inclusive.",
      "Every charter is written on a MYBA contract, the standard of the yachting world. The crew gratuity sits outside, at your discretion.",
      "Tap one or more ranges.",
    ],
    requiredMessage: "Tap at least one range, so I can bring you the right yachts.",
    options: BUDGET_BANDS.map((b) => ({ value: b.key, label: b.label })),
  },
  {
    key: "occasion",
    label: "Is there a special occasion?",
    type: "choice",
    options: [
      { value: "none",        label: "Just a wonderful week" },
      { value: "anniversary", label: "Anniversary" },
      { value: "birthday",    label: "Birthday" },
      { value: "honeymoon",   label: "Honeymoon" },
      { value: "family",      label: "Family reunion" },
      { value: "corporate",   label: "Corporate / private group" },
      { value: "other",       label: "Other - we'll tell George" },
    ],
  },
  {
    key: "name",
    label: "What's your name?",
    type: "text",
    placeholder: "First and last name",
    required: true,
  },
  {
    key: "email",
    label: "Where should George write back?",
    type: "email",
    placeholder: "you@example.com",
    required: true,
  },
  {
    key: "phone",
    label: "And a phone number we can reach you on?",
    type: "tel",
    // 2026-12-25: the country code is picked beside the field (PhoneField),
    // so the example no longer carries one.
    placeholder: "Phone number",
    required: true,
  },
  // 2026-11-19 (Instagram research): the house could not say which
  // channel a brief came from unless the visitor happened to mention it.
  // One tap, not required ("Continue" passes it), Instagram first.
  {
    key: "found",
    label: "Where did you first come across George Yachts?",
    type: "choice",
    options: [
      { value: "Instagram", label: "Instagram" },
      { value: "Google", label: "Google" },
      { value: "An AI assistant", label: "ChatGPT or another AI assistant" },
      { value: "A friend or a travel advisor", label: "A friend or a travel advisor" },
      { value: "The press", label: "The press" },
      { value: "Somewhere else", label: "Somewhere else" },
    ],
  },
  // 2026-12-01 (George): first charter, or chartered before. Optional:
  // the visitor can tap Skip, and nothing on the server asks for it.
  {
    key: "charter_history",
    label: "Have you chartered a yacht before?",
    type: "choice",
    skippable: true,
    options: [
      { value: "first", label: "This will be our first charter" },
      { value: "before", label: "Yes, we have chartered before" },
    ],
  },
  // 2026-12-03 (George): the yacht they already have in mind, in their own
  // words. Optional, never pre-filled.
  {
    key: "yacht_in_mind",
    label: YACHT_IN_MIND.label,
    note: YACHT_IN_MIND.helper,
    type: "text",
    maxLength: YACHT_IN_MIND.max,
    placeholder: YACHT_IN_MIND.placeholder,
  },
  {
    key: "notes",
    label: "Anything else we should know?",
    type: "textarea",
    placeholder: "Optional - birthdays, dietary needs, destinations already shortlisted…",
  },
];

// Shown when a required answer is left empty and the question has no
// message of its own.
export const DEFAULT_REQUIRED_MESSAGE = "This one is required to send the inquiry.";

/* ─── The same list, as the app reads it ────────────────────────── */
// The form's input types under the names the app uses.
const KIND = {
  choice: "choice",
  multi: "multi",
  text: "text",
  number: "number",
  email: "email",
  tel: "phone",
  textarea: "longText",
};

// Which of the three contact rules of lib/requiredContact.js the form
// applies to a step, exactly as InquiryClient's advance() decides it.
function contactRule(step) {
  if (step.key === "name") return "name";
  if (step.type === "email") return "email";
  if (step.type === "tel") return "phone";
  return null;
}

// The lines the visitor reads under the question: the step's own note, or,
// on a required step without one, the shared "required" note.
function notesOf(step) {
  if (Array.isArray(step.note)) return step.note;
  if (step.note) return [step.note];
  if (step.required) return [REQUIRED_NOTE];
  return [];
}

// The version of the SHAPE of the list below, for whoever reads it (the app).
// Raise it only when a field is renamed, removed or changes meaning, so an
// older reader can tell it no longer understands the answer and fall back to
// the copy it carries. A reworded or added question does not change it:
// `count` and the questions themselves say that.
export const BRIEF_QUESTIONS_VERSION = 1;

/** Every question, in order, as plain data. Read-only; nothing is sent. */
export function briefQuestionsForApp() {
  return {
    form: "brief-george",
    // Check both before trusting the list: a version you know, and as many
    // questions as `count` says.
    version: BRIEF_QUESTIONS_VERSION,
    page: "https://georgeyachts.com/inquiry",
    count: BRIEF_STEPS.length,
    requiredNote: REQUIRED_NOTE,
    questions: BRIEF_STEPS.map((step, i) => {
      const rule = contactRule(step);
      return {
        position: i + 1,
        key: step.key,
        label: step.label,
        kind: KIND[step.type] || step.type,
        options: (step.options || []).map((o) => ({ value: o.value, label: o.label })),
        placeholder: step.placeholder || "",
        notes: notesOf(step),
        required: Boolean(step.required),
        // Shown when a required answer is empty.
        requiredMessage: step.requiredMessage || DEFAULT_REQUIRED_MESSAGE,
        // name, email or phone: the answer must also pass that rule of
        // lib/requiredContact.js, and this is the message when it does not.
        validation: rule,
        invalidMessage: rule ? REQUIRED_MESSAGES[rule] : null,
        // A choice question the visitor may pass with "Skip".
        skippable: Boolean(step.skippable),
        min: step.min ?? null,
        max: step.max ?? null,
        maxLength: step.maxLength ?? null,
      };
    }),
  };
}
