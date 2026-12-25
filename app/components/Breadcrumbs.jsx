import React from "react";
import Link from "next/link";

// A.6 + A.13 (Roberto brief): breadcrumb contrast bumped — separators
// /20 → /45, links /40 → /65, current page /60 → /85 — so Google
// + 50+ visitors can actually read the trail. Gold separator angle
// "›" replaces the slash for a more luxe feel that matches the
// brand register.
// 2026-12-21: `className` lets a page add a layout class of its own (the
// Journal article uses it to clear the Back pill on a phone, see
// .gy-breadcrumbs--below-back in globals.css). Text, links and order are
// not affected.
export default function Breadcrumbs({ items, className = "" }) {
  if (!Array.isArray(items) || items.length === 0) return null;
  return (
    <nav
      aria-label="Breadcrumb"
      className={["px-8 md:px-20 py-4 text-[10px] tracking-[0.32em] uppercase", className].filter(Boolean).join(" ")}
      style={{ fontFamily: "var(--gy-font-ui)" }}
    >
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && (
            <span
              className="mx-2 text-[#DAA110]/55"
              aria-hidden="true"
            >
              ›
            </span>
          )}
          {item.url ? (
            <Link
              href={item.url}
              className="text-white/65 hover:text-[#DAA110] transition-colors duration-300"
            >
              {item.name}
            </Link>
          ) : (
            <span className="text-white/85" aria-current="page">
              {item.name}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
