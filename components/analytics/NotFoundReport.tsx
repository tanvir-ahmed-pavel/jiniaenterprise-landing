"use client";

import { useEffect } from "react";
import { createStore } from "@/lib/renta/renta-store";
import { browserStore } from "@/lib/renta/config";

/**
 * A missed address: tells Renta (Online store > SEO tools > Not found), and when the office has made a redirect for it,
 * goes there. Renders nothing.
 */
export function NotFoundReport() {
  useEffect(() => {
    const { baseUrl, key } = browserStore();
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
