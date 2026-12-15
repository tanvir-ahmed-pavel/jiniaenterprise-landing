"use client";

import { useEffect } from "react";
import { createStore } from "@/lib/renta/renta-store";

/**
 * A missed address: tells Renta (Online store > SEO tools > Not found), and when the office has made a redirect for it,
 * goes there. Renders nothing.
 */
export function NotFoundReport() {
  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_RENTA_STORE_URL;
    const key = process.env.NEXT_PUBLIC_RENTA_STORE_KEY;
    if (!baseUrl || !key) return;
    createStore({ baseUrl, key })
      .notFound(window.location.pathname, document.referrer || undefined)
      .then((hit) => {
        if (hit?.url && hit.code !== 410) window.location.replace(hit.url);
      })
      .catch(() => undefined);
  }, []);
  return null;
}
