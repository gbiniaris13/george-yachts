// lib/phoneCountries.js
//
// 2026-12-25 (George): the phone field on a request form carries a country
// picker beside it, the way most apps do. The visitor taps "+1", sees
// "United States +1", "Greece +30" and so on, and types only the rest.
//
// What reaches George does not change: ONE phone value, one line of text,
// "+1 212 555 0142". The servers, the emails, the Helm and the 7 to 18 digit
// rule of lib/requiredContact.js read it exactly as before.
//
// Our own static list. No library, no third party, no network request, and
// no flag emoji (on Windows they render as two letters).
//
// Two decisions worth knowing before editing:
//   - Every country of the North American plan is listed as +1, not as
//     "+1 242". People there write ten digits, area code included, so a
//     longer code would be typed twice.
//   - Nothing the visitor types is thrown away or corrected. A leading 0
//     stays (some countries need it), brackets and dashes stay.
//
// scripts/checkPhoneCountries.mjs keeps this file honest (npm run guards).

// [ISO 3166-1 alpha-2, name as the visitor reads it, calling code].
// Alphabetical by name.
const ROWS = [
  ["AF", "Afghanistan", "93"],
  ["AX", "Åland Islands", "358"],
  ["AL", "Albania", "355"],
  ["DZ", "Algeria", "213"],
  ["AS", "American Samoa", "1"],
  ["AD", "Andorra", "376"],
  ["AO", "Angola", "244"],
  ["AI", "Anguilla", "1"],
  ["AG", "Antigua and Barbuda", "1"],
  ["AR", "Argentina", "54"],
  ["AM", "Armenia", "374"],
  ["AW", "Aruba", "297"],
  ["AU", "Australia", "61"],
  ["AT", "Austria", "43"],
  ["AZ", "Azerbaijan", "994"],
  ["BS", "Bahamas", "1"],
  ["BH", "Bahrain", "973"],
  ["BD", "Bangladesh", "880"],
  ["BB", "Barbados", "1"],
  ["BY", "Belarus", "375"],
  ["BE", "Belgium", "32"],
  ["BZ", "Belize", "501"],
  ["BJ", "Benin", "229"],
  ["BM", "Bermuda", "1"],
  ["BT", "Bhutan", "975"],
  ["BO", "Bolivia", "591"],
  ["BA", "Bosnia and Herzegovina", "387"],
  ["BW", "Botswana", "267"],
  ["BR", "Brazil", "55"],
  ["VG", "British Virgin Islands", "1"],
  ["BN", "Brunei", "673"],
  ["BG", "Bulgaria", "359"],
  ["BF", "Burkina Faso", "226"],
  ["BI", "Burundi", "257"],
  ["KH", "Cambodia", "855"],
  ["CM", "Cameroon", "237"],
  ["CA", "Canada", "1"],
  ["CV", "Cape Verde", "238"],
  ["BQ", "Caribbean Netherlands", "599"],
  ["KY", "Cayman Islands", "1"],
  ["CF", "Central African Republic", "236"],
  ["TD", "Chad", "235"],
  ["CL", "Chile", "56"],
  ["CN", "China", "86"],
  ["CO", "Colombia", "57"],
  ["KM", "Comoros", "269"],
  ["CG", "Congo (Brazzaville)", "242"],
  ["CD", "Congo (Kinshasa)", "243"],
  ["CK", "Cook Islands", "682"],
  ["CR", "Costa Rica", "506"],
  ["CI", "Côte d'Ivoire", "225"],
  ["HR", "Croatia", "385"],
  ["CU", "Cuba", "53"],
  ["CW", "Curaçao", "599"],
  ["CY", "Cyprus", "357"],
  ["CZ", "Czech Republic", "420"],
  ["DK", "Denmark", "45"],
  ["DJ", "Djibouti", "253"],
  ["DM", "Dominica", "1"],
  ["DO", "Dominican Republic", "1"],
  ["EC", "Ecuador", "593"],
  ["EG", "Egypt", "20"],
  ["SV", "El Salvador", "503"],
  ["GQ", "Equatorial Guinea", "240"],
  ["ER", "Eritrea", "291"],
  ["EE", "Estonia", "372"],
  ["SZ", "Eswatini", "268"],
  ["ET", "Ethiopia", "251"],
  ["FK", "Falkland Islands", "500"],
  ["FO", "Faroe Islands", "298"],
  ["FJ", "Fiji", "679"],
  ["FI", "Finland", "358"],
  ["FR", "France", "33"],
  ["GF", "French Guiana", "594"],
  ["PF", "French Polynesia", "689"],
  ["GA", "Gabon", "241"],
  ["GM", "Gambia", "220"],
  ["GE", "Georgia", "995"],
  ["DE", "Germany", "49"],
  ["GH", "Ghana", "233"],
  ["GI", "Gibraltar", "350"],
  ["GR", "Greece", "30"],
  ["GL", "Greenland", "299"],
  ["GD", "Grenada", "1"],
  ["GP", "Guadeloupe", "590"],
  ["GU", "Guam", "1"],
  ["GT", "Guatemala", "502"],
  ["GG", "Guernsey", "44"],
  ["GN", "Guinea", "224"],
  ["GW", "Guinea-Bissau", "245"],
  ["GY", "Guyana", "592"],
  ["HT", "Haiti", "509"],
  ["HN", "Honduras", "504"],
  ["HK", "Hong Kong", "852"],
  ["HU", "Hungary", "36"],
  ["IS", "Iceland", "354"],
  ["IN", "India", "91"],
  ["ID", "Indonesia", "62"],
  ["IR", "Iran", "98"],
  ["IQ", "Iraq", "964"],
  ["IE", "Ireland", "353"],
  ["IM", "Isle of Man", "44"],
  ["IL", "Israel", "972"],
  ["IT", "Italy", "39"],
  ["JM", "Jamaica", "1"],
  ["JP", "Japan", "81"],
  ["JE", "Jersey", "44"],
  ["JO", "Jordan", "962"],
  ["KZ", "Kazakhstan", "7"],
  ["KE", "Kenya", "254"],
  ["KI", "Kiribati", "686"],
  ["XK", "Kosovo", "383"],
  ["KW", "Kuwait", "965"],
  ["KG", "Kyrgyzstan", "996"],
  ["LA", "Laos", "856"],
  ["LV", "Latvia", "371"],
  ["LB", "Lebanon", "961"],
  ["LS", "Lesotho", "266"],
  ["LR", "Liberia", "231"],
  ["LY", "Libya", "218"],
  ["LI", "Liechtenstein", "423"],
  ["LT", "Lithuania", "370"],
  ["LU", "Luxembourg", "352"],
  ["MO", "Macau", "853"],
  ["MG", "Madagascar", "261"],
  ["MW", "Malawi", "265"],
  ["MY", "Malaysia", "60"],
  ["MV", "Maldives", "960"],
  ["ML", "Mali", "223"],
  ["MT", "Malta", "356"],
  ["MH", "Marshall Islands", "692"],
  ["MQ", "Martinique", "596"],
  ["MR", "Mauritania", "222"],
  ["MU", "Mauritius", "230"],
  ["YT", "Mayotte", "262"],
  ["MX", "Mexico", "52"],
  ["FM", "Micronesia", "691"],
  ["MD", "Moldova", "373"],
  ["MC", "Monaco", "377"],
  ["MN", "Mongolia", "976"],
  ["ME", "Montenegro", "382"],
  ["MS", "Montserrat", "1"],
  ["MA", "Morocco", "212"],
  ["MZ", "Mozambique", "258"],
  ["MM", "Myanmar", "95"],
  ["NA", "Namibia", "264"],
  ["NR", "Nauru", "674"],
  ["NP", "Nepal", "977"],
  ["NL", "Netherlands", "31"],
  ["NC", "New Caledonia", "687"],
  ["NZ", "New Zealand", "64"],
  ["NI", "Nicaragua", "505"],
  ["NE", "Niger", "227"],
  ["NG", "Nigeria", "234"],
  ["NU", "Niue", "683"],
  ["NF", "Norfolk Island", "672"],
  ["KP", "North Korea", "850"],
  ["MK", "North Macedonia", "389"],
  ["MP", "Northern Mariana Islands", "1"],
  ["NO", "Norway", "47"],
  ["OM", "Oman", "968"],
  ["PK", "Pakistan", "92"],
  ["PW", "Palau", "680"],
  ["PS", "Palestinian Territories", "970"],
  ["PA", "Panama", "507"],
  ["PG", "Papua New Guinea", "675"],
  ["PY", "Paraguay", "595"],
  ["PE", "Peru", "51"],
  ["PH", "Philippines", "63"],
  ["PL", "Poland", "48"],
  ["PT", "Portugal", "351"],
  ["PR", "Puerto Rico", "1"],
  ["QA", "Qatar", "974"],
  ["RE", "Réunion", "262"],
  ["RO", "Romania", "40"],
  ["RU", "Russia", "7"],
  ["RW", "Rwanda", "250"],
  ["BL", "Saint Barthélemy", "590"],
  ["SH", "Saint Helena", "290"],
  ["KN", "Saint Kitts and Nevis", "1"],
  ["LC", "Saint Lucia", "1"],
  ["MF", "Saint Martin", "590"],
  ["PM", "Saint Pierre and Miquelon", "508"],
  ["VC", "Saint Vincent and the Grenadines", "1"],
  ["WS", "Samoa", "685"],
  ["SM", "San Marino", "378"],
  ["ST", "São Tomé and Príncipe", "239"],
  ["SA", "Saudi Arabia", "966"],
  ["SN", "Senegal", "221"],
  ["RS", "Serbia", "381"],
  ["SC", "Seychelles", "248"],
  ["SL", "Sierra Leone", "232"],
  ["SG", "Singapore", "65"],
  ["SX", "Sint Maarten", "1"],
  ["SK", "Slovakia", "421"],
  ["SI", "Slovenia", "386"],
  ["SB", "Solomon Islands", "677"],
  ["SO", "Somalia", "252"],
  ["ZA", "South Africa", "27"],
  ["KR", "South Korea", "82"],
  ["SS", "South Sudan", "211"],
  ["ES", "Spain", "34"],
  ["LK", "Sri Lanka", "94"],
  ["SD", "Sudan", "249"],
  ["SR", "Suriname", "597"],
  ["SE", "Sweden", "46"],
  ["CH", "Switzerland", "41"],
  ["SY", "Syria", "963"],
  ["TW", "Taiwan", "886"],
  ["TJ", "Tajikistan", "992"],
  ["TZ", "Tanzania", "255"],
  ["TH", "Thailand", "66"],
  ["TL", "Timor-Leste", "670"],
  ["TG", "Togo", "228"],
  ["TK", "Tokelau", "690"],
  ["TO", "Tonga", "676"],
  ["TT", "Trinidad and Tobago", "1"],
  ["TN", "Tunisia", "216"],
  ["TR", "Turkey", "90"],
  ["TM", "Turkmenistan", "993"],
  ["TC", "Turks and Caicos Islands", "1"],
  ["TV", "Tuvalu", "688"],
  ["VI", "U.S. Virgin Islands", "1"],
  ["UG", "Uganda", "256"],
  ["UA", "Ukraine", "380"],
  ["AE", "United Arab Emirates", "971"],
  ["GB", "United Kingdom", "44"],
  ["US", "United States", "1"],
  ["UY", "Uruguay", "598"],
  ["UZ", "Uzbekistan", "998"],
  ["VU", "Vanuatu", "678"],
  ["VA", "Vatican City", "39"],
  ["VE", "Venezuela", "58"],
  ["VN", "Vietnam", "84"],
  ["WF", "Wallis and Futuna", "681"],
  ["EH", "Western Sahara", "212"],
  ["YE", "Yemen", "967"],
  ["ZM", "Zambia", "260"],
  ["ZW", "Zimbabwe", "263"],
];

/** Every country, alphabetical: { iso, name, dial }. */
export const PHONE_COUNTRIES = ROWS.map(([iso, name, dial]) => ({ iso, name, dial }));

/** George 25/12: about nine in ten clients are American. */
export const PHONE_DEFAULT_COUNTRY = "US";

/** Shown first in the list, in this order; the full list follows. */
export const PHONE_TOP_COUNTRIES = ["US", "GR", "GB", "CA", "AU"];

// When several countries share one calling code, the one a typed "+code"
// selects. The visitor can still pick any of the others by hand.
const MAIN_FOR_DIAL = {
  1: "US",
  7: "RU",
  39: "IT",
  44: "GB",
  47: "NO",
  61: "AU",
  212: "MA",
  262: "RE",
  358: "FI",
  590: "GP",
  599: "CW",
};

const BY_ISO = new Map(PHONE_COUNTRIES.map((c) => [c.iso, c]));
const DIALS = new Set(PHONE_COUNTRIES.map((c) => c.dial));

export function phoneCountry(iso) {
  return BY_ISO.get(iso) || BY_ISO.get(PHONE_DEFAULT_COUNTRY);
}

function countryForDial(dial, preferIso) {
  const preferred = BY_ISO.get(preferIso);
  if (preferred && preferred.dial === dial) return preferred.iso;
  if (MAIN_FOR_DIAL[dial]) return MAIN_FOR_DIAL[dial];
  const first = PHONE_COUNTRIES.find((c) => c.dial === dial);
  return first ? first.iso : null;
}

/**
 * A number written in full, with "+" or "00" in front: which country it
 * belongs to and what is left after the code. Calling codes never overlap
 * (no code is the start of another), so the first match is the only one.
 * Returns null when the text is not written that way or the code is unknown.
 */
export function readInternational(text, preferIso) {
  const m = /^\s*(?:\+|00)/.exec(String(text || ""));
  if (!m) return null;
  const body = String(text).slice(m[0].length);
  let digits = "";
  for (let i = 0; i < body.length && digits.length < 3; i++) {
    const ch = body[i];
    if (ch >= "0" && ch <= "9") {
      digits += ch;
      if (DIALS.has(digits)) {
        const iso = countryForDial(digits, preferIso);
        if (!iso) return null;
        return { iso, dial: digits, rest: body.slice(i + 1).replace(/^[\s.\-]+/, "").trimEnd() };
      }
    } else if (!/[\s.\-()]/.test(ch)) {
      return null;
    }
  }
  return null;
}

// A North American number written with its 1 in front ("1 212 555 0142")
// while a +1 country is picked: eleven digits starting with 1. No area code
// there starts with 1, so that 1 can only be the country code.
function withoutLeadingOne(text) {
  const t = String(text || "").trim();
  const digits = t.replace(/\D/g, "");
  if (digits.length !== 11 || digits[0] !== "1") return null;
  const at = t.indexOf("1");
  if (/\d/.test(t.slice(0, at))) return null;
  return (t.slice(0, at) + t.slice(at + 1)).replace(/^\(\s*\)/, "").replace(/^[\s.\-]+/, "");
}

/**
 * What the picker should show for a text the visitor typed, pasted or had
 * filled in by the browser: the country, and the number without its code.
 * A text that carries no code comes back as it is, under the same country.
 */
export function splitPhone(text, currentIso) {
  const t = String(text || "").trim();
  const iso = phoneCountry(currentIso).iso;
  if (!t) return { iso, national: "" };
  const intl = readInternational(t, iso);
  if (intl) return { iso: intl.iso, national: intl.rest };
  if (phoneCountry(iso).dial === "1") {
    const rest = withoutLeadingOne(t);
    if (rest !== null) return { iso, national: rest };
  }
  return { iso, national: t };
}

/**
 * The ONE phone value the form sends: "+1 212 555 0142".
 *   - nothing typed          -> "" (the form still says the phone is required);
 *   - typed with + or 00     -> that country's code, never doubled;
 *   - a code we do not know  -> exactly what was typed;
 *   - anything else          -> the picked code, a space, what was typed.
 */
export function composePhone(currentIso, text) {
  const t = String(text || "").trim();
  if (!t) return "";
  if (/^(?:\+|00)/.test(t)) {
    const intl = readInternational(t, currentIso);
    if (!intl) return t;
    return intl.rest ? `+${intl.dial} ${intl.rest}` : `+${intl.dial}`;
  }
  const { iso, national } = splitPhone(t, currentIso);
  return `+${phoneCountry(iso).dial} ${national}`;
}
