"use client";

import { useEffect, useRef } from "react";
import { watchCards, type StorePlacement } from "@/lib/renta/renta-store";
import { firstImpression, isUncounted, onTracker } from "@/lib/renta/tracker";

/**
 * Put inside the element that holds post cards (renders a hidden marker, the layout is untouched). Every card or card
 * link in it that carries `data-renta-post="<slug>"` is counted as an impression once it has been half on screen for a
 * second (once per visit, post and place), and a tap on it as a click, both tagged with `placement`.
 */
export function TrackCards({ placement }: { placement: StorePlacement }) {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = marker.current?.parentElement;
    if (!root || isUncounted()) return;
    let stop: (() => void) | undefined;
    const cancel = onTracker((t) => {
      stop = watchCards(
        (e) => {
          if (e.type === "impression" && e.entry && !firstImpression(placement, e.entry)) return;
          t.track(e);
        },
        placement,
        root,
      );
    });
    return () => {
      cancel();
      stop?.();
    };
  }, [placement]);

  return <span ref={marker} hidden aria-hidden="true" />;
}
