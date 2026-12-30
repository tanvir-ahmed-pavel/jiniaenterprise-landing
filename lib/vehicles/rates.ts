import { cache } from "react";
import { getVehicles } from "@/lib/data/vehicles";
import { vehiclePhotos } from "./photos";

/** One line of a price list. `passengers` leaves the driver's seat out. */
export type RateRow = {
  slug: string;
  name: string;
  seats: number;
  passengers: number;
  price: number | null;
  photo: string | null;
};

/** "Toyota X-Noah (2015-18) " → "Toyota X-Noah 2015-18" */
const tidy = (name: string) => name.replace(/\s*\(([^)]*)\)\s*$/, " $1").trim();

/** Every car on the site with its published day rate, cheapest first; cars without a rate come last. */
export const getRateRows = cache(async (): Promise<RateRow[]> =>
  (await getVehicles())
    .map((v) => {
      const { photos, fallback } = vehiclePhotos(v.images, v.image_url, v.name);
      return {
        slug: v.slug,
        name: /bus\b/i.test(v.name) ? v.name.trim() : tidy(v.name),
        seats: v.seats,
        passengers: Math.max(1, v.seats - 1),
        price: v.starting_price && v.starting_price > 0 ? v.starting_price : null,
        photo: photos?.side ?? fallback,
      };
    })
    .sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity) || a.passengers - b.passengers),
);

export const taka = (n: number) => `৳${n.toLocaleString("en-US")}`;

export type RateSpan = { low: number; high: number; count: number };

/** The lowest and highest published rate in a list, or null when none has one. */
export function rateSpan(rows: RateRow[]): RateSpan | null {
  const prices = rows.map((r) => r.price).filter((p): p is number => p !== null);
  return prices.length ? { low: Math.min(...prices), high: Math.max(...prices), count: prices.length } : null;
}

/** "৳3,500 to ৳4,000", or one figure when they are the same. */
export const spanText = (s: RateSpan) => (s.low === s.high ? taka(s.low) : `${taka(s.low)} to ${taka(s.high)}`);
