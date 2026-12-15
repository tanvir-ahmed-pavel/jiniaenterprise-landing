/**
 * Where this site's Renta Online Store lives, and the keys it uses.
 *
 * The API address and the publishable key (pk_…) are public by design (they ship to every browser), so they are built in
 * and the site works with no setup. Environment variables override them. The secret key (sk_…) is never built in: set
 * RENTA_STORE_KEY on the host to let Renta see each visitor's own address on forwarded bookings (and to write blog posts);
 * until then the server uses the publishable key.
 */
export const RENTA_STORE_URL_DEFAULT = "https://server.rentabd.com/api/store/v1";
export const RENTA_PUBLISHABLE_KEY_DEFAULT = "pk_live_8q26UOPfuQwMT1fg8C0odbqv1bIiEmwo1ttzWvRY";

/** The API address and key the browser uses (visit tracking, 404 reports). */
export function browserStore(): { baseUrl: string; key: string } {
  return {
    baseUrl: process.env.NEXT_PUBLIC_RENTA_STORE_URL || RENTA_STORE_URL_DEFAULT,
    key: process.env.NEXT_PUBLIC_RENTA_STORE_KEY || RENTA_PUBLISHABLE_KEY_DEFAULT,
  };
}

/** The API address and key this site's server uses: the secret key when set, else the publishable one. */
export function serverStore(): { baseUrl: string; key: string; secret: boolean } {
  const secretKey = process.env.RENTA_STORE_KEY;
  return {
    baseUrl: process.env.RENTA_STORE_URL || process.env.NEXT_PUBLIC_RENTA_STORE_URL || RENTA_STORE_URL_DEFAULT,
    key: secretKey || process.env.NEXT_PUBLIC_RENTA_STORE_KEY || RENTA_PUBLISHABLE_KEY_DEFAULT,
    secret: Boolean(secretKey?.startsWith("sk_")),
  };
}
