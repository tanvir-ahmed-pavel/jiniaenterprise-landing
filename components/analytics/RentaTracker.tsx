"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { attribution, startTracking } from "@/lib/renta/renta-store";
import { TRACE_COOKIE } from "@/lib/renta/trace";
import { browserStore } from "@/lib/renta/config";
import { isUncounted, postSlugOf, setSiteTracker } from "@/lib/renta/tracker";

/**
 * Renta's first-party visit tracking (page views, calls, WhatsApp, emails, outbound links, forms, reading to the end),
 * and the visit's attribution kept in a small cookie so the booking and inquiry forms carry it to the office.
 * Renders nothing; uses the publishable key (lib/renta/config).
 */
export function RentaTracker() {
  const pathname = usePathname();
  const tracker = useRef<ReturnType<typeof startTracking> | null>(null);
  const counted = useRef<string | null>(null);

  useEffect(() => {
    try {
      const a = attribution();
      document.cookie = `${TRACE_COOKIE}=${encodeURIComponent(JSON.stringify(a))}; Path=/; Max-Age=2592000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    } catch {
      /* storage blocked: the visit is still counted below */
    }
    const { baseUrl, key } = browserStore();
    if (!baseUrl || !key) return;
    if (isUncounted()) return;
    if (!tracker.current) {
      // A post sends its own view (with the post); every other page is counted here, once per path (never twice in
      // React's development double run).
      tracker.current = startTracking({ baseUrl, key, autoPageview: false });
      setSiteTracker(tracker.current);
    }
    if (postSlugOf(pathname)) {
      counted.current = null;
      return;
    }
    if (counted.current === pathname) return;
    counted.current = pathname;
    tracker.current.pageview();
  }, [pathname]);

  return null;
}
