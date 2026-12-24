import type { StoreEvent } from "./renta-store";

/**
 * The page's one Renta tracker (made by components/analytics/RentaTracker), shared with the blog components. A child's
 * effect runs before its parent's, so a blog component may ask for the tracker before it exists: `onTracker` waits for it.
 */
export type SiteTracker = {
  track: (e: StoreEvent) => void;
  pageview: (extra?: Partial<StoreEvent>) => void;
};

let current: SiteTracker | null = null;
const waiting = new Set<(t: SiteTracker) => void>();

export function setSiteTracker(t: SiteTracker) {
  current = t;
  waiting.forEach((cb) => cb(t));
  waiting.clear();
}

/** Run `cb` with the tracker now, or as soon as it starts. The returned function cancels a call still waiting. */
export function onTracker(cb: (t: SiteTracker) => void): () => void {
  if (current) {
    cb(current);
    return () => undefined;
  }
  waiting.add(cb);
  return () => {
    waiting.delete(cb);
  };
}

/** A post page's path (`/blog/<slug>`): its page view is sent by the post itself, with the post. */
export function postSlugOf(pathname: string | null): string | null {
  const m = /^\/blog\/([^/]+)\/?$/.exec(pathname ?? "");
  return m ? decodeURIComponent(m[1]) : null;
}

/** A visit that should not be counted: a Next.js draft/preview, or an admin page. */
export function isUncounted(): boolean {
  if (typeof document === "undefined") return true;
  if (document.cookie.includes("__prerender_bypass") || document.cookie.includes("__next_preview_data")) return true;
  const q = new URLSearchParams(window.location.search);
  return q.has("preview") || q.has("draft") || window.location.pathname.startsWith("/admin");
}

const impressed = new Set<string>();
/** True the first time this page load sees a post's card in a place (an impression is counted once per visit). */
export function firstImpression(placement: string, slug: string): boolean {
  const k = `${placement}:${slug}`;
  if (impressed.has(k)) return false;
  impressed.add(k);
  return true;
}
