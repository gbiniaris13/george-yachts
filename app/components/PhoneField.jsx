"use client";

// Phone field with a country picker beside it.
//
// 2026-12-25 (George): "they pick the country themselves, the way most apps
// do it". Closed, the picker shows only the code ("+1"); open, it is the
// browser's own list ("United States +1"), which on a phone is the system
// picker. A real <select> sits, invisible, over the code: nothing of ours
// floats above the page, so nothing can cover a button or be cut off by the
// edge of the screen, and keyboard and screen readers work as they do on
// any select.
//
// The form still receives ONE value through onChange, one line of text such
// as "+1 212 555 0142" (lib/phoneCountries.js, composePhone). An empty field
// gives "", so "the phone is required" fires as before.
//
// A number typed, pasted or filled in by the browser WITH its code ("+30…",
// "0030…", "1 212…") is recognised: the picker follows and the code is not
// doubled. While the visitor is typing, the text is left alone; it is tidied
// when they leave the field or when it arrives in one piece.
//
// The look lives in app/globals.css (.gy-phone), not here, so the field is
// already dressed in the HTML the server sends.

import { useEffect, useRef, useState } from "react";
import {
  PHONE_COUNTRIES,
  PHONE_DEFAULT_COUNTRY,
  PHONE_TOP_COUNTRIES,
  composePhone,
  phoneCountry,
  readInternational,
  splitPhone,
} from "@/lib/phoneCountries";

const TOP = PHONE_TOP_COUNTRIES.map((iso) => phoneCountry(iso));

export default function PhoneField({
  value = "",
  onChange,
  country,
  onCountryChange,
  variant = "dark",
  placeholder = "Phone number",
  ariaLabel = "Phone number",
  required = false,
  inputRef,
  onKeyDown,
}) {
  const start = splitPhone(value, country || PHONE_DEFAULT_COUNTRY);
  const [iso, setIso] = useState(start.iso);
  const [text, setText] = useState(start.national);
  const sent = useRef(value);
  const pasted = useRef(false);

  // The full list of countries is drawn in the browser, a moment after the
  // page arrives, never in the HTML the server sends. Until then the picker
  // holds the one country it shows. So a page that carries this field (the
  // partner form is in the page's own HTML) gains no list of 239 country
  // names in its source: nothing for a search engine to read as new text.
  const [listReady, setListReady] = useState(false);
  useEffect(() => { setListReady(true); }, []);

  // The form changed the value itself (a reset, a restore): show that.
  useEffect(() => {
    if (value === sent.current) return;
    sent.current = value;
    const next = splitPhone(value, iso);
    setIso(next.iso);
    setText(next.national);
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  const publish = (nextIso, nextText) => {
    const out = composePhone(nextIso, nextText);
    if (nextIso !== iso) onCountryChange?.(nextIso);
    if (out !== sent.current) {
      sent.current = out;
      onChange?.(out);
    }
  };

  const onType = (e) => {
    const typed = e.target.value;
    // In one piece (a paste, the browser's autofill): tidy at once.
    const inOnePiece = pasted.current || typed.length - text.length > 3;
    pasted.current = false;
    if (inOnePiece) {
      const next = splitPhone(typed, iso);
      setIso(next.iso);
      setText(next.national);
      publish(next.iso, next.national);
      return;
    }
    // Key by key: leave the text alone, let the picker follow a typed code.
    const intl = readInternational(typed, iso);
    const nextIso = intl ? intl.iso : iso;
    setIso(nextIso);
    setText(typed);
    publish(nextIso, typed);
  };

  const tidy = () => {
    const next = splitPhone(text, iso);
    if (next.iso === iso && next.national === text) return;
    setIso(next.iso);
    setText(next.national);
    publish(next.iso, next.national);
  };

  const onPick = (e) => {
    const nextIso = phoneCountry(e.target.value).iso;
    setIso(nextIso);
    publish(nextIso, text);
  };

  const current = phoneCountry(iso);

  return (
    <div className={`gy-phone gy-phone--${variant}`}>
      <label className="gy-phone__code">
        <select
          className="gy-phone__select"
          aria-label="Country calling code"
          autoComplete="off"
          data-no-gy-focus=""
          value={iso}
          onChange={onPick}
        >
          {!listReady && (
            <option value={current.iso}>
              {current.name} +{current.dial}
            </option>
          )}
          {listReady && (
            <optgroup label="Most chosen">
              {TOP.map((c) => (
                <option key={`top-${c.iso}`} value={c.iso}>
                  {c.name} +{c.dial}
                </option>
              ))}
            </optgroup>
          )}
          {listReady && (
            <optgroup label="All countries">
              {PHONE_COUNTRIES.map((c) => (
                <option key={c.iso} value={c.iso}>
                  {c.name} +{c.dial}
                </option>
              ))}
            </optgroup>
          )}
        </select>
        <span className="gy-phone__ring" aria-hidden="true" />
        <span className="gy-phone__dial" aria-hidden="true">+{current.dial}</span>
        <svg className="gy-phone__chevron" aria-hidden="true" width="9" height="6" viewBox="0 0 9 6" fill="none">
          <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </label>
      <input
        ref={inputRef}
        className="gy-phone__input"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        data-no-gy-focus=""
        required={required}
        aria-required={required ? "true" : undefined}
        aria-label={ariaLabel}
        value={text}
        onChange={onType}
        onPaste={() => { pasted.current = true; }}
        onBlur={tidy}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
      />
    </div>
  );
}
