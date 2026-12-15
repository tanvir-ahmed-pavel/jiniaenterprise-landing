import { NextResponse, type NextRequest } from "next/server";
import { htmlToMarkdownResponse, wantsMarkdown } from "@/lib/markdown/negotiate";
import { createStore, matchRedirect, type Redirect } from "@/lib/renta/renta-store";

/** Where the site is managed now: Renta's office (Online store). The old /admin pages send people there. */
const OFFICE_URL = (process.env.RENTA_OFFICE_URL || "https://my.rentabd.com").replace(/\/+$/, "");

// The office's redirects (Online store > SEO tools > Redirects), read at most every five minutes; a change in the
// office also refreshes them through the webhook. The last good rules are kept if Renta does not answer.
const store =
  process.env.RENTA_STORE_URL && process.env.RENTA_STORE_KEY
    ? createStore({ baseUrl: process.env.RENTA_STORE_URL, key: process.env.RENTA_STORE_KEY })
    : null;
let rules: Redirect[] = [];
let indexNowKey: string | null = null;
let loadedAt = 0;

async function refresh() {
  if (!store || Date.now() - loadedAt < 300_000) return;
  loadedAt = Date.now();
  try {
    [rules, indexNowKey] = await Promise.all([store.redirects(), store.indexNowKey()]);
  } catch {
    /* keep the last known rules */
  }
}

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // The admin moved to Renta.
  if (path === "/admin" || path.startsWith("/admin/")) {
    return NextResponse.redirect(`${OFFICE_URL}/online-store`, 307);
  }

  await refresh();
  if (indexNowKey && path === `/${indexNowKey}.txt`) {
    return new NextResponse(indexNowKey, { headers: { "Content-Type": "text/plain; charset=UTF-8" } });
  }
  if (!path.startsWith("/api/")) {
    const hit = matchRedirect(rules, path);
    if (hit) {
      if (hit.code === 410 || !hit.to) return new NextResponse("Gone", { status: 410 });
      const to = hit.to.startsWith("http") ? hit.to : new URL(hit.to + request.nextUrl.search, request.url).toString();
      return NextResponse.redirect(to, hit.code);
    }
  }

  // Agents that ask for text/markdown get the page converted to markdown.
  // Browsers keep getting HTML.
  if (wantsMarkdown(request)) {
    const markdown = await htmlToMarkdownResponse(request);
    if (markdown) return markdown;
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
