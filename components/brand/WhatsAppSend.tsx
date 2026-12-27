"use client";

import type { AnchorHTMLAttributes } from "react";

/**
 * A WhatsApp link whose message holds what the visitor typed. The message is added at the tap and never sits in the page's link:
 * analytics, tag managers and session replays all read links, and a customer's name or address is none of their business.
 */
export function WhatsAppSend({ number, message, onSend, children, ...rest }: { number: string; message: string; onSend?: () => void } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel" | "onClick">) {
  const bare = `https://wa.me/${number}`;
  return (
    <a
      {...rest}
      href={bare}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        e.preventDefault();
        onSend?.();
        const url = `${bare}?text=${encodeURIComponent(message)}`;
        const opened = window.open(url, "_blank");
        if (opened) opened.opener = null;
        else window.location.href = url; // new tabs are blocked in some in-app browsers
      }}
    >
      {children}
    </a>
  );
}
