"use client";

import { useEffect } from "react";
import { trackCta, trackShare, watchPost, type StoreEvent } from "@/lib/renta/renta-store";
import { isUncounted, onTracker } from "@/lib/renta/tracker";

type Channel = NonNullable<StoreEvent["name"]>;

type Watch = { slug: string; end: () => void; leave?: ReturnType<typeof setTimeout> };

/** The post being watched. React's development double run (mount, clean up, mount) must not count a view twice. */
let active: Watch | null = null;

function begin(slug: string, locale: string | undefined): Watch | null {
  if (isUncounted()) return null;
  let cancelled = false;
  let stopPost: () => void = () => undefined;
  let stopClicks: () => void = () => undefined;
  const cancelWait = onTracker((t) => {
    if (cancelled) return;
    t.pageview({ entry: slug, ...(locale ? { locale } : {}) } as Partial<StoreEvent>);
    stopPost = watchPost(t.track, slug, { locale });
    const onClick = (ev: MouseEvent) => {
      const el = (ev.target as Element | null)?.closest?.("[data-renta-share],[data-renta-cta],a[href^='/booking']") as HTMLElement | null;
      if (!el) return;
      if (el.dataset.rentaShare) trackShare(t.track, slug, el.dataset.rentaShare as Channel);
      else if (el.dataset.rentaCta) trackCta(t.track, slug, el.dataset.rentaCta.slice(0, 64));
      else trackCta(t.track, slug, (el.textContent ?? "").trim().slice(0, 64) || "Request a quote");
    };
    document.addEventListener("click", onClick);
    stopClicks = () => document.removeEventListener("click", onClick);
  });
  return {
    slug,
    end: () => {
      cancelled = true;
      cancelWait();
      stopClicks();
      stopPost(); // sends the final read
    },
  };
}

/**
 * Renta's blog insights for one post page (renders nothing). It sends the post's page view (with the post), how far the
 * reader scrolled (25, 50, 75, 90), the seconds read (only while the tab is visible), the share buttons
 * (`data-renta-share="whatsapp"`) and the calls to action (`data-renta-cta="Request a car"`, and links to the booking page).
 * Once per post, also when the reader moves from one post to another (the effect is keyed by the slug).
 */
export function BlogPostTracking({ slug, locale }: { slug: string; locale?: string }) {
  useEffect(() => {
    if (active && active.slug === slug && active.leave) {
      // React's development double run: keep the watch that was just left
      clearTimeout(active.leave);
      active.leave = undefined;
    } else {
      active?.end();
      active = begin(slug, locale);
    }
    const mine = active;
    return () => {
      if (!mine) return;
      mine.leave = setTimeout(() => {
        mine.end();
        if (active === mine) active = null;
      }, 0);
    };
  }, [slug, locale]);

  return null;
}
