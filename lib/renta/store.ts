import { createStore, type Store } from "./renta-store";
import { serverStore } from "./config";
import { storeFetch } from "./media";

/**
 * The Renta Online Store this site reads its content from and books into (Renta > Online store).
 *
 * The address and keys come from lib/renta/config: the API address and publishable key are built in; RENTA_STORE_KEY (a
 * secret key, server only) adds the visitor's own address on forwarded forms and blog writes.
 *
 * If Renta does not answer, pages fall back to the site's built-in content.
 */
export const RENTA_TAG = "renta";

let cached: Store | null | undefined;

export function rentaStore(): Store | null {
  if (cached !== undefined) return cached;
  const { baseUrl, key } = serverStore();
  cached = createStore({ baseUrl, key, fetch: storeFetch(baseUrl), fetchOptions: { next: { revalidate: 300, tags: [RENTA_TAG] } } });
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
