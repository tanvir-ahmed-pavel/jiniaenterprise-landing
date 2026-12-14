import { createStore, type Store } from "./renta-store";

/**
 * The Renta Online Store this site reads its content from and books into (Renta > Online store).
 *
 * - RENTA_STORE_URL: the store API, ending in /api/store/v1 (for example https://api.rentabd.com/api/store/v1)
 * - RENTA_STORE_KEY: the site's secret key (sk_…), server only: reads, bookings and leads forwarded for visitors, blog writes
 * - NEXT_PUBLIC_RENTA_STORE_URL and NEXT_PUBLIC_RENTA_STORE_KEY (pk_…): the browser's visit tracking and 404 reports
 *
 * Without them the site still builds and runs on its own content and built-in fallbacks, as it did without Supabase.
 */
export const RENTA_TAG = "renta";

let cached: Store | null | undefined;

export function rentaStore(): Store | null {
  if (cached !== undefined) return cached;
  const baseUrl = process.env.RENTA_STORE_URL;
  const key = process.env.RENTA_STORE_KEY;
  cached = baseUrl && key ? createStore({ baseUrl, key, fetchOptions: { next: { revalidate: 300, tags: [RENTA_TAG] } } }) : null;
  return cached;
}

/** A read that never breaks a page: the fallback when the store is not set up or does not answer. */
export async function fromRenta<T>(read: (store: Store) => Promise<T>, fallback: T, what: string): Promise<T> {
  const store = rentaStore();
  if (!store) return fallback;
  try {
    return await read(store);
  } catch (error) {
    console.error(`Renta store: ${what} failed`, error);
    return fallback;
  }
}

/** The visitor behind a request this server forwards (its address, browser and country), so Renta traces them. */
export function visitorOf(headers: Headers): { ip: string | null; userAgent: string | null; country: string | null } {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || null;
  return {
    ip: forwarded,
    userAgent: headers.get("user-agent"),
    country: headers.get("x-vercel-ip-country") || headers.get("cf-ipcountry") || null,
  };
}
