import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { createMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getItemListSchema } from "@/lib/seo/schema";
import { routes } from "@/content/routes";
import { ArrowRight } from "lucide-react";

export const metadata = createMetadata({
  title: "Rent a Car from Dhaka to Other Cities, with Driver",
  description:
    "Rent a car with driver from Dhaka to Cox’s Bazar, Sylhet, Sreemangal, Rajshahi, Khulna and other cities. Travel times, car choices and booking steps for each trip.",
  path: "/routes",
});

export default function RoutesIndexPage() {
  return (
    <div className="bg-white pb-20 text-ink sm:pb-28">
      <JsonLd
        data={[
          getBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Routes", path: "/routes" }]),
          getItemListSchema("Car rental routes from Dhaka", routes.map((r) => ({ name: `Dhaka to ${r.name}`, path: `/routes/${r.slug}` }))),
        ]}
      />
      <PageHeader
        title="Car rental from Dhaka to other cities."
        subtitle="Dhaka departures"
        description="One way or round trip, with a driver. Open your route to see the usual travel time, the cars that suit it and what to send us for a price."
        breadcrumbs={[{ label: "Routes" }]}
        path="/routes"
      />
      <div className="container grid gap-3 pt-10 sm:grid-cols-2 sm:pt-14">
        {routes.map((route) => (
          <Link
            key={route.slug}
            href={`/routes/${route.slug}`}
            className="group flex min-h-full flex-col rounded-[1.6rem] bg-paper-deep p-6 transition-colors hover:bg-tile-sand sm:p-7"
          >
            <h2 className="type-heading font-heading text-xl text-ink sm:text-2xl">
              Dhaka to {route.name}
            </h2>
            <p className="mt-2 text-sm font-semibold text-gold-deep">About {route.km} km · {route.hours[0]} to {route.hours[1]} hours</p>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/60">{route.answer}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ink">
              Route guide <ArrowRight className="h-4 w-4 text-gold-deep transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
