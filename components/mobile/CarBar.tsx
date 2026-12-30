"use client";

import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/WhatsApp";
import { getTelHref, getWhatsAppHref } from "@/lib/business/identity";
import { countWhatsApp } from "./TabBar";

/** The bar at the bottom of a car's page on phones: its price, one tap to WhatsApp about this exact car, and a call. */
export function CarBar({ name, price }: { name: string; price: number | null }) {
  return (
    <div className="jx-tabbar fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="mx-auto flex h-[4.5rem] max-w-lg items-center gap-2 px-4">
        <p className="mr-auto min-w-0 leading-tight">
          <span className="block text-xs text-ink/65">{price ? "Per day from" : "Price"}</span>
          <span className="block whitespace-nowrap font-heading text-xl font-semibold tabular-nums tracking-[-0.03em]">{price ? `৳${price.toLocaleString("en-US")}` : "Ask us"}</span>
        </p>
        <a href={getTelHref()} aria-label="Call the desk" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full ring-1 ring-ink/15 active:bg-paper-deep">
          <Phone className="h-[1.1rem] w-[1.1rem]" />
        </a>
        <a
          href={getWhatsAppHref(`Hi Jinia, I would like the ${name} with a driver.\n\nDate: \nPickup from: \nGoing to: \nHow many people: `)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => countWhatsApp("car_bar")}
          className="flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#0f7a41] px-5 text-base font-semibold text-white active:bg-[#0c6636]"
        >
          <WhatsAppIcon mono className="h-5 w-5" /> Ask for this car
        </a>
      </div>
    </div>
  );
}
