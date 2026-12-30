import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo/metadata";
import { ContentPageShell } from "@/components/seo/ContentPageShell";
import { Facts } from "@/components/seo/Facts";
import { RateTable } from "@/components/seo/RateTable";
import { getRouteBySlug, routes } from "@/content/routes";
import { getRateRows, taka } from "@/lib/vehicles/rates";

// Prices follow the office's list, so a changed rate shows without a deploy.
export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const route = getRouteBySlug(slug);
  if (!route) return { title: "Route not found" };
  return createMetadata({
    title: `Dhaka to ${route.name} Rent a Car: Price, Time`,
    description: route.description,
    path: `/routes/${route.slug}`,
  });
}

export default async function RouteDetailPage({ params }: Props) {
  const { slug } = await params;
  const route = getRouteBySlug(slug);
  if (!route) notFound();

  // The next four routes in the list, so every route page is linked from others and not only from /routes.
  const at = routes.indexOf(route);
  const nextRoutes = [1, 2, 3, 4].map((step) => routes[(at + step) % routes.length]);

  const trip = `Dhaka to ${route.name}`;
  // Nobody books a pickup truck to carry people; the four cars people choose between are enough here.
  const rows = (await getRateRows()).filter((r) => !/pick-?up/i.test(r.name));
  const cheapest = (match: RegExp) => rows.find((r) => r.price && match.test(r.name));
  const shown = [
    cheapest(/premio|allion|axio/i),
    cheapest(/noah/i),
    cheapest(/hiace|h-?1\b/i),
    cheapest(/x-?trail|prado/i),
    cheapest(/civilian|coaster/i),
  ].filter((r) => r !== undefined);
  const example = shown.find((r) => /noah/i.test(r.name)) ?? shown[0];
  const time = `${route.hours[0]} to ${route.hours[1]} hours`;
  const dayWord = route.days === 1 ? "1 day" : `${route.days} days`;

  return (
    <ContentPageShell
      title={`${trip} rent a car.`}
      subtitle="With driver, one way or round trip"
      description={route.description}
      path={`/routes/${route.slug}`}
      breadcrumbLabel={trip}
      breadcrumbs={[{ label: "Routes", href: "/routes" }, { label: trip }]}
      answer={route.answer}
      serviceName={`${trip} car rental with driver`}
      areaServed={["Dhaka", route.name.replace(/\s*\(.*\)/, "")]}
      sections={[
        { heading: "How long it takes", body: route.typicalDuration },
        { heading: "Which car to take", body: route.vehicleSuggestions.map((v) => `• ${v}`).join("\n") },
        { heading: "Luggage", body: route.luggageNotes },
        { heading: "One way or round trip", body: route.oneWayVsRoundTrip },
        { heading: "Nights and driver rest", body: route.overnightPolicy },
        { heading: "Stops on the way", body: route.stopsConsiderations },
        { heading: "How to book", body: route.bookingSteps.map((s, i) => `${i + 1}. ${s}`).join("\n") },
      ]}
      faqs={[
        ...(example?.price
          ? [
              {
                question: `How much does it cost to rent a car from ${trip}?`,
                answer: `The price is the car’s day rate for each day you keep it, plus fuel for about ${route.km} km each way, tolls and the driver’s stay on overnight trips. Our day rates inside Dhaka start from ${taka(example.price)} for a ${example.name}. Send your dates and you get one written price for the whole trip.`,
              },
            ]
          : []),
        ...route.faqs,
      ]}
      related={[
        ...nextRoutes.map((r) => ({ href: `/routes/${r.slug}`, label: `Dhaka to ${r.name}` })),
        { href: "/routes", label: "All routes" },
        { href: "/fleet/noah", label: "Noah rental" },
        { href: "/fleet/hiace-microbus", label: "Hiace and microbus rental" },
        { href: "/pricing", label: "Full price list" },
        { href: "/how-to-book", label: "How booking works" },
      ]}
      updatedAt="2026-12-30"
    >
      <Facts
        title="The trip at a glance"
        items={[
          { k: "Distance", v: `About ${route.km} km by road, each way` },
          { k: "Usual driving time", v: `${time} each way, with traffic and stops` },
          { k: "Most people book", v: route.days === 1 ? "The car for the day, there and back" : `The car and driver for ${dayWord}` },
          { k: "Driver", v: "Always included" },
          { k: "Pickup", v: "Your home, hotel or office in Dhaka, or the airport" },
        ]}
      />
      <section>
        <h2 className="type-display font-heading text-[clamp(1.8rem,4.5vw,2.6rem)] text-ink">
          What goes into <span className="type-accent text-gold-deep">the price.</span>
        </h2>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink/70">
          Start with the day rate of the car, for each day you keep it. Then add fuel for the distance, bridge and highway tolls, and the driver’s meals and room when you stay overnight. We put all of it in one written price before you travel.
        </p>
        <div className="mt-6">
          <RateTable rows={shown} caption={`Starting day rates for cars used from ${trip}`} />
        </div>
        {example?.price && (
          <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-ink/65">
            Example, not an offer: a {example.name} for {dayWord} starts at {route.days} × {taka(example.price)} = {taka(route.days * example.price)} for the car and driver. Fuel, tolls and the driver’s stay come on top. Rates outside Dhaka can differ, so ask for the price of your own trip.
          </p>
        )}
      </section>
    </ContentPageShell>
  );
}
