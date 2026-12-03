'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// Counts one arrival per page load (2026-12-03). It writes nothing on the
// device, reads nothing from it and carries no id: the page, and the website
// the visitor came from. A page opened from inside the site is not an arrival.
//
// The "third yacht" ping that used to live here is gone: /api/hot-lead has
// sent nothing since 6/11, the alert comes from the tracker (/api/track).
export default function VisitorBeacon() {
  const pathname = usePathname();
  const pinged = useRef(false);

  useEffect(() => {
    if (pinged.current) return;
    pinged.current = true;

    const timer = setTimeout(() => {
      const referrer = document.referrer
        ? (() => { try { return new URL(document.referrer).hostname; } catch { return 'Direct'; } })()
        : 'Direct';
      if (referrer === window.location.hostname) return;

      fetch('/api/visitor-ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page: pathname, referrer }),
        keepalive: true,
      }).catch(() => {});
    }, 3000);

    return () => clearTimeout(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}
