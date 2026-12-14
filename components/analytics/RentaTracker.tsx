"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { attribution, startTracking } from "@/lib/renta/renta-store";
import { TRACE_COOKIE } from "@/lib/renta/trace";

/**
 * Renta's first-party visit tracking (page views, calls, WhatsApp, emails, outbound links, forms, reading to the end),
 * and the visit's attribution kept in a small cookie so the booking and inquiry forms carry it to the office.
 * Renders nothing; needs NEXT_PUBLIC_RENTA_STORE_URL and NEXT_PUBLIC_RENTA_STORE_KEY (a publishable key).
 */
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
    const baseUrl = process.env.NEXT_PUBLIC_RENTA_STORE_URL;
    const key = process.env.NEXT_PUBLIC_RENTA_STORE_KEY;
    if (!baseUrl || !key) return;
    if (!tracker.current) tracker.current = startTracking({ baseUrl, key });
    else tracker.current.pageview();
  }, [pathname]);

  return null;
}
