import { PageHeader } from "@/components/layout/PageHeader";
import { DarkPanel, GhostAction, PrimaryAction } from "@/components/layout/Section";
import { RequestProvider } from "@/components/trip/RequestProvider";
import { FleetStore } from "@/components/trip/FleetStore";
import { createMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/config";
import { fleetTypes } from "@/content/fleet-types";
import { JsonLd } from "@/components/seo/JsonLd";
import { PillLinks } from "@/components/seo/ContentPageShell";
import { getBreadcrumbSchema, getItemListSchema } from "@/lib/seo/schema";
import { getFleetRows, toStoreVehicles } from "@/lib/vehicles/store";

export const revalidate = 60;

export const metadata = createMetadata({
  title: "Cars for Rent in Dhaka: Sedan, Noah, Hiace, SUV, Bus",
  description:
    "See every car you can rent in Dhaka with a driver: Premio, Allion, Noah, Hiace, Hyundai H1, X-Trail, Prado, Alphard and a 29-seat bus, with seats and day rates.",
  path: "/vehicles",
});

export default async function VehiclesPage() {
  const rows = await getFleetRows();
  const vehicles = toStoreVehicles(rows);

  return (
    <RequestProvider>
      <div className="bg-white text-ink">
        <JsonLd
          data={[
            getBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Fleet", path: "/vehicles" }]),
            getItemListSchema("Cars for rent in Dhaka with driver", vehicles.map((v) => ({ name: v.name.trim(), path: `/vehicles/${v.slug}` }))),
          ]}
        />
        <PageHeader
          title="Every car, with a driver."
          subtitle={`The fleet · ${vehicles.length || 16} models`}
          description="Sedans for one, SUVs for protocol, vans and coaches for teams. Every car comes with a vetted driver, fuel plan and air-conditioning. Choose one and the desk quotes that exact car."
          breadcrumbs={[{ label: "Fleet" }]}
        />

        <section className="container pb-10 pt-0 sm:py-16">
          <h2 className="sr-only">All cars</h2>
          <FleetStore vehicles={vehicles} />
          <div className="mt-14">
            <PillLinks title="Browse by type" links={[...fleetTypes.map((t) => ({ href: `/fleet/${t.slug}`, label: t.label })), { href: "/pricing", label: "Price list" }]} />
          </div>
        </section>

        <DarkPanel className="mt-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Standing arrangements</p>
            <h2 className="type-display mt-4 font-heading text-[clamp(2.3rem,6vw,4rem)]">
              A fleet for months, <span className="type-accent text-gold">not a day.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/60">
              Companies, NGOs and embassies run monthly arrangements with us: a named coordinator,
              monthly billing, and a backup vehicle held for the days one is needed.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <PrimaryAction
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi Jinia Enterprise, I would like a quote for a long-term fleet arrangement.")}`}
                external
                tone="dark"
              >
                WhatsApp the desk
              </PrimaryAction>
              <GhostAction href="/monthly-car-rental" tone="dark">How monthly works</GhostAction>
            </div>
          </div>
        </DarkPanel>
      </div>
    </RequestProvider>
  );
}
