"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { attribution, startTracking } from "@/lib/renta/renta-store";
import { TRACE_COOKIE } from "@/lib/renta/trace";
import { browserStore } from "@/lib/renta/config";

/**
 * Renta's first-party visit tracking (page views, calls, WhatsApp, emails, outbound links, forms, reading to the end),
 * and the visit's attribution kept in a small cookie so the booking and inquiry forms carry it to the office.
 * Renders nothing; uses the publishable key (lib/renta/config).
 */
/** A developer's own machine or a preview is not a visitor: nothing is counted there (set NEXT_PUBLIC_RENTA_TRACK_LOCAL=1 to test the tracker). */
const isLocal = () => /^(localhost|127\.|0\.0\.0\.0|\[::1\]|.*\.local)/.test(location.hostname) && process.env.NEXT_PUBLIC_RENTA_TRACK_LOCAL !== "1";

export function RentaTracker() {
  const pathname = usePathname();
  const tracker = useRef<ReturnType<typeof startTracking> | null>(null);

  useEffect(() => {
    try {
      const a = attribution();
      document.cookie = `${TRACE_COOKIE}=${encodeURIComponent(JSON.stringify(a))}; Path=/; Max-Age=2592000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    } catch {
      /* storage blocked: the visit is still counted below */
    }
    const { baseUrl, key } = browserStore();
    if (!baseUrl || !key || isLocal()) return;
    if (!tracker.current) tracker.current = startTracking({ baseUrl, key });
    else tracker.current.pageview();
  }, [pathname]);

  return null;
}
