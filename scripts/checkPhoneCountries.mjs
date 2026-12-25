#!/usr/bin/env node
/**
 * Is the country list behind the phone field still sound, and does the one
 * phone value the forms send still come out right?
 *
 * 2026-12-25: /inquiry and /partners show a country picker beside the phone
 * (app/components/PhoneField.jsx, lib/phoneCountries.js). The list is ours
 * and typed by hand, so it is checked here: no country twice, codes that
 * cannot be mistaken for one another, the five George asked for on top, the
 * rest in alphabetical order. The second half replays the cases that matter
 * for a lead: a code typed, pasted or autofilled must never be doubled, and
 * nothing the visitor wrote may be lost.
 *
 * Exits 1 on a problem. No network, no build needed.
 */
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = new URL("..", import.meta.url).pathname;
const { PHONE_COUNTRIES, PHONE_DEFAULT_COUNTRY, PHONE_TOP_COUNTRIES, composePhone, splitPhone, phoneCountry } =
  await import(pathToFileURL(join(ROOT, "lib/phoneCountries.js")).href);
const { isValidPhone } = await import(pathToFileURL(join(ROOT, "lib/requiredContact.js")).href);

const problems = [];
const list = Array.isArray(PHONE_COUNTRIES) ? PHONE_COUNTRIES : [];

if (list.length < 200) problems.push(`Only ${list.length} countries. The list should hold every country.`);
const isos = list.map((c) => c.iso);
const names = list.map((c) => c.name);
for (const c of list) {
  if (!/^[A-Z]{2}$/.test(c.iso || "")) problems.push(`"${c.name}" has a bad country code "${c.iso}".`);
  if (typeof c.name !== "string" || !c.name.trim()) problems.push(`${c.iso} has no name.`);
  if (!/^[1-9]\d{0,2}$/.test(c.dial || "")) problems.push(`${c.name} has a bad calling code "${c.dial}".`);
  if (/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(c.name || "")) problems.push(`${c.name}: no emoji or flags in the list (Windows shows letters).`);
}
for (const [what, arr] of [["country code", isos], ["name", names]]) {
  const twice = arr.filter((v, i) => arr.indexOf(v) !== i);
  if (twice.length) problems.push(`The same ${what} twice: ${[...new Set(twice)].join(", ")}.`);
}
// No calling code may be the start of another, or a typed number could be
// read as two different countries.
const dials = [...new Set(list.map((c) => c.dial))];
for (const a of dials) for (const b of dials) {
  if (a !== b && b.startsWith(a)) problems.push(`Calling code +${a} is the start of +${b}.`);
}
const abc = new Intl.Collator("en", { sensitivity: "base" });
for (let i = 1; i < list.length; i++) {
  if (abc.compare(list[i - 1].name, list[i].name) > 0) problems.push(`Not alphabetical: "${list[i - 1].name}" comes before "${list[i].name}".`);
}
if (PHONE_DEFAULT_COUNTRY !== "US") problems.push(`The default country is ${PHONE_DEFAULT_COUNTRY}. George, 25/12: United States.`);
if ((PHONE_TOP_COUNTRIES || []).join() !== "US,GR,GB,CA,AU") problems.push(`The top of the list is ${PHONE_TOP_COUNTRIES}. George, 25/12: United States, Greece, United Kingdom, Canada, Australia.`);
for (const iso of PHONE_TOP_COUNTRIES || []) if (!isos.includes(iso)) problems.push(`Top country ${iso} is not in the list.`);
for (const [iso, dial] of [["US", "1"], ["GR", "30"], ["GB", "44"], ["CA", "1"], ["AU", "61"]]) {
  if (phoneCountry(iso)?.dial !== dial) problems.push(`${iso} should be +${dial}.`);
}

// What the form sends: [picked country, what the visitor typed, the value].
const SENDS = [
  ["US", "", ""],
  ["US", "   ", ""],
  ["US", "212 555 0142", "+1 212 555 0142"],
  ["US", "(212) 555-0142", "+1 (212) 555-0142"],
  ["US", "2125550142", "+1 2125550142"],
  ["US", "+1 212 555 0142", "+1 212 555 0142"],
  ["US", "+12125550142", "+1 2125550142"],
  ["US", "1 212 555 0142", "+1 212 555 0142"],
  ["US", "1-212-555-0142", "+1 212-555-0142"],
  ["US", "12125550142", "+1 2125550142"],
  ["CA", "+1 416 555 0142", "+1 416 555 0142"],
  ["US", "+30 697 000 0000", "+30 697 000 0000"],
  ["US", "+306970000000", "+30 6970000000"],
  ["US", "0030 697 000 0000", "+30 697 000 0000"],
  ["GR", "697 000 0000", "+30 697 000 0000"],
  ["GR", "+30 697 000 0000", "+30 697 000 0000"],
  ["GB", "07911 123456", "+44 07911 123456"],
  ["US", "+44 (0) 20 7946 0958", "+44 (0) 20 7946 0958"],
  ["US", "+358 40 123 4567", "+358 40 123 4567"],
  ["US", "+999 123 4567", "+999 123 4567"],
  ["GR", "30 697 000 0000", "+30 30 697 000 0000"], // no "+": left as typed, never guessed
];
for (const [iso, typed, want] of SENDS) {
  const got = composePhone(iso, typed);
  if (got !== want) problems.push(`${iso} + "${typed}" sends "${got}", expected "${want}".`);
}
// What the picker shows after a number arrives in one piece.
const SHOWS = [
  ["US", "+30 697 000 0000", "GR", "697 000 0000"],
  ["US", "0030 697 000 0000", "GR", "697 000 0000"],
  ["US", "+1 212 555 0142", "US", "212 555 0142"],
  ["CA", "+1 416 555 0142", "CA", "416 555 0142"],
  ["GR", "+1 212 555 0142", "US", "212 555 0142"],
  ["US", "1 212 555 0142", "US", "212 555 0142"],
  ["US", "+44 7911 123456", "GB", "7911 123456"],
  ["US", "+7 495 123 4567", "RU", "495 123 4567"],
  ["US", "212 555 0142", "US", "212 555 0142"],
  ["GR", "", "GR", ""],
];
for (const [iso, typed, wantIso, wantText] of SHOWS) {
  const got = splitPhone(typed, iso);
  if (got.iso !== wantIso || got.national !== wantText) {
    problems.push(`${iso} + "${typed}" shows ${got.iso} "${got.national}", expected ${wantIso} "${wantText}".`);
  }
}
// Tidying must never change what is sent, and never lose a digit.
const digits = (v) => String(v).replace(/\D/g, "");
for (const [iso, typed] of SENDS) {
  const before = composePhone(iso, typed);
  const shown = splitPhone(typed, iso);
  const after = composePhone(shown.iso, shown.national);
  if (before !== after) problems.push(`Tidying "${typed}" (${iso}) changes what is sent: "${before}" then "${after}".`);
  const kept = digits(typed).replace(/^00/, "");
  if (kept && !digits(before).endsWith(kept.replace(/^1(?=\d{10}$)/, "")) && !digits(before).endsWith(kept)) {
    problems.push(`"${typed}" (${iso}) loses digits: sends "${before}".`);
  }
}
// What was accepted before the picker is accepted with it (7 to 18 digits).
for (const typed of ["2125550142", "+1 212 555 0142", "+30 697 000 0000", "697 000 0000", "5550142"]) {
  if (isValidPhone(typed) && !isValidPhone(composePhone("US", typed))) problems.push(`"${typed}" was accepted before and is refused now.`);
}

if (problems.length) {
  console.error("Phone countries guard: FAILED");
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`Phone countries guard: clean (${list.length} countries, ${SENDS.length + SHOWS.length} cases).`);
