"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CarFront, House, Menu, ReceiptText } from "lucide-react";
import { posthog } from "@/lib/analytics/posthog";
import { WhatsAppIcon } from "@/components/brand/WhatsApp";
import { getWhatsAppHref } from "@/lib/business/identity";
import { whatsAppMessageFor } from "@/lib/business/wa-context";
import { pushEvent } from "@/lib/analytics/datalayer";

/** Counted the same way as every other WhatsApp button on the site. */
export function countWhatsApp(source: string) {
  pushEvent("whatsapp_click", { method: source, page_path: window.location.pathname });
  posthog.capture("whatsapp_clicked", { source });
}

/** A car's own page brings its own bar (price, WhatsApp, request), so the tabs step aside there. */
const ownBar = (path: string) => /^\/vehicles\/[^/]+/.test(path);

const tab = "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 text-[0.6875rem] font-semibold leading-none transition-colors active:scale-95";

/**
 * The phone's main navigation: five places under the thumb, with WhatsApp in the middle because that is how most
 * customers reach the desk. It replaces the floating request bar on small screens.
 */
export function TabBar() {
  const path = usePathname();
  if (ownBar(path)) return null;
  const bn = path === "/bn" || path.startsWith("/bn/");
  const is = (...starts: string[]) => starts.some((s) => (s === "/" ? path === "/" || path === "/bn" : path.startsWith(s)));
  const tone = (on: boolean) => (on ? "text-ink" : "text-ink/65");

  return (
    <nav aria-label="Quick links" className="jx-tabbar fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="mx-auto flex h-16 max-w-lg items-stretch px-1">
        <Link href={bn ? "/bn" : "/"} aria-current={is("/") ? "page" : undefined} className={`${tab} ${tone(is("/"))}`}>
          <House className="h-[1.35rem] w-[1.35rem]" strokeWidth={is("/") ? 2.4 : 1.9} /> {bn ? "হোম" : "Home"}
        </Link>
        <Link href="/vehicles" aria-current={is("/vehicles", "/fleet") ? "page" : undefined} className={`${tab} ${tone(is("/vehicles", "/fleet"))}`}>
          <CarFront className="h-[1.35rem] w-[1.35rem]" strokeWidth={is("/vehicles", "/fleet") ? 2.4 : 1.9} /> {bn ? "গাড়ি" : "Cars"}
        </Link>
        <a
          href={getWhatsAppHref(whatsAppMessageFor(path))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => countWhatsApp("tab_bar")}
          aria-label="Message us on WhatsApp"
          className={`${tab} text-ink`}
        >
          <span className="-mt-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#0f7a41] text-white shadow-[0_10px_24px_-10px_#0f7a41] ring-4 ring-white">
            <WhatsAppIcon mono className="h-7 w-7" />
          </span>
          WhatsApp
        </a>
        <Link href={bn ? "/bn/gari-vara-koto" : "/pricing"} aria-current={is("/pricing", "/bn/gari") ? "page" : undefined} className={`${tab} ${tone(is("/pricing", "/bn/gari"))}`}>
          <ReceiptText className="h-[1.35rem] w-[1.35rem]" strokeWidth={is("/pricing", "/bn/gari") ? 2.4 : 1.9} /> {bn ? "ভাড়া" : "Prices"}
        </Link>
        <button type="button" onClick={() => window.dispatchEvent(new Event("jinia:open-menu"))} aria-haspopup="dialog" className={`${tab} ${tone(false)}`}>
          <Menu className="h-[1.35rem] w-[1.35rem]" strokeWidth={1.9} /> {bn ? "মেনু" : "Menu"}
        </button>
      </div>
    </nav>
  );
}
