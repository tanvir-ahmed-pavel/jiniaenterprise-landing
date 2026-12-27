import { getVehicles } from "@/lib/data/vehicles";
import { vehiclePhotos } from "./photos";

/** A car as the price guide shows it. `carries` is passengers: the driver has a seat too. */
export type GuideCar = { id: string; name: string; carries: number; price: number; photo: string | null };

/** The cars with a published day rate, cheapest first. Work vehicles are left out: nobody books a pickup to carry people. */
export async function getGuideCars(): Promise<GuideCar[]> {
  return (await getVehicles())
    .filter((v) => (v.starting_price ?? 0) > 0 && !/pick-?up/i.test(v.name))
    .map((v) => {
      const { photos, fallback } = vehiclePhotos(v.images, v.image_url, v.name);
      return { id: v.id, name: v.name.replace(/\s*\([^)]*\)\s*$/, (years) => ` ${years.trim()}`), carries: v.seats - 1, price: v.starting_price as number, photo: photos?.side ?? fallback };
    })
    .sort((a, b) => a.price - b.price || a.carries - b.carries);
}
