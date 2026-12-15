import { cache } from "react";
import { fromRenta } from "@/lib/renta/store";
import type { Vehicle as Listing } from "@/lib/renta/renta-store";
import type { Vehicle, VehicleCategory } from "./types";

const CATEGORIES: VehicleCategory[] = ["Economy", "Standard", "Premium", "SUV", "Microbus", "Bus"];

const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() !== "" && !Number.isNaN(Number(v)) ? Number(v) : null);
const str = (v: unknown): string | null => (typeof v === "string" && v.trim() !== "" ? v : null);
const list = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

/** The category the cards group by: the one set in Renta, else one guessed from the seats. */
function categoryOf(specs: Record<string, unknown>, seats: number): VehicleCategory {
  const set = str(specs.category);
  const match = set && CATEGORIES.find((c) => c.toLowerCase() === set.toLowerCase());
  if (match) return match;
  if (seats >= 15) return "Bus";
  if (seats >= 8) return "Microbus";
  if (seats >= 6) return "SUV";
  return "Standard";
}

/** A Renta vehicle listing as the car the design shows (the former Supabase row). */
export function toVehicle(l: Listing, index: number): Vehicle {
  const s = (l.specs ?? {}) as Record<string, unknown>;
  const seats = num(s.seats) ?? 4;
  const images = (l.images ?? []).map((i) => i.url).filter(Boolean);
  return {
    id: l.id,
    name: l.title,
    slug: l.slug,
    category: categoryOf(s, seats),
    seats,
    engine_cc: num(s.engine_cc),
    model_year: num(s.year),
    transmission: str(s.transmission),
    fuel_type: str(s.fuel),
    colour: str(s.colour),
    luggage_bags: num(s.bags),
    show_in_hero: s.hero === true,
    insurance: str(s.insurance),
    features: list(s.features),
    rental_types: list(s.rental_types),
    description: l.body ?? l.summary ?? "",
    images,
    starting_price: l.price_from ?? null,
    price_label: l.price_unit ? `per ${l.price_unit}` : "per day",
    is_active: true,
    sort_order: index,
    is_featured: s.featured === true,
    created_at: "",
    updated_at: null,
    image_url: images[0] ?? null,
  };
}

/** Every car the site shows, in the office's order. Empty when the store is not set up. */
export const getVehicles = cache(async (): Promise<Vehicle[]> =>
  fromRenta(async (store) => (await store.vehicles()).map(toVehicle), [], "vehicles"),
);

/** One car by its address (or its id), or null. */
export async function getVehicle(slugOrId: string): Promise<Vehicle | null> {
  return (await getVehicles()).find((v) => v.slug === slugOrId || v.id === slugOrId) ?? null;
}
