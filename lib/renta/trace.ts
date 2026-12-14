import type { Attribution } from "./renta-store";

/** The cookie RentaTracker keeps with the visit's attribution, so forms posted to this server carry it to Renta. */
export const TRACE_COOKIE = "rs_trace";

/** The visit's attribution from the request's cookie, or none. */
export function traceFrom(cookieHeader: string | null): Attribution | undefined {
  if (!cookieHeader) return undefined;
  const raw = cookieHeader
    .split(/;\s*/)
    .find((c) => c.startsWith(`${TRACE_COOKIE}=`))
    ?.slice(TRACE_COOKIE.length + 1);
  if (!raw) return undefined;
  try {
    const value = JSON.parse(decodeURIComponent(raw)) as unknown;
    return value && typeof value === "object" && !Array.isArray(value) ? (value as Attribution) : undefined;
  } catch {
    return undefined;
  }
}
