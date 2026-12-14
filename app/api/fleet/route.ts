import { getVehicles } from "@/lib/data/vehicles";

// The cars the request planner offers, from Renta. Refreshed every minute.
export const revalidate = 60;

/** GET /api/fleet: the planner's car list (id, address, name, seats, price, photos). */
export async function GET() {
  const rows = (await getVehicles()).map((v) => ({
    id: v.id,
    slug: v.slug,
    name: v.name,
    seats: v.seats,
    starting_price: v.starting_price,
    image_url: v.image_url,
    images: v.images,
    sort_order: v.sort_order,
  }));
  return Response.json(rows, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
}
