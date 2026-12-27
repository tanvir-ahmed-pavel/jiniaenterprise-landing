"use client";

import { useSyncExternalStore } from "react";
import { deskState, type DeskState } from "@/lib/business/hours";

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
};

/** Null while the server renders: the page is cached, so only the browser knows the time. */
export function useDesk(): DeskState | null {
  const raw = useSyncExternalStore(subscribe, () => JSON.stringify(deskState()), () => "");
  return raw ? (JSON.parse(raw) as DeskState) : null;
}

export function DeskStatus({ className = "" }: { className?: string }) {
  const desk = useDesk();
  return (
    <p className={`inline-flex min-h-9 items-center gap-2.5 rounded-full bg-paper-deep px-4 text-sm font-semibold ${className}`}>
      <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${!desk || desk.open ? "bg-[#1FAF5A]" : "bg-gold"}`} />
      {!desk ? "Sat–Thu 9am–8pm, Fri 10am–6pm" : desk.open ? `Office open now, until ${desk.closes}` : `Office opens ${desk.opens}. Message us now`}
    </p>
  );
}
