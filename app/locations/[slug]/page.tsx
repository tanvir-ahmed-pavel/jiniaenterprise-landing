import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo/metadata";
import { ContentPageShell } from "@/components/seo/ContentPageShell";
import { linkLabel } from "@/lib/seo/internal-links";
import { getLocationBySlug, locations } from "@/content/locations";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return { title: "Location not found" };
  return createMetadata({
    title: loc.title,
    description: loc.description,
    path: `/locations/${loc.slug}`,
  });
}

export default async function LocationDetailPage({ params }: Props) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  // The next four areas in the list, so every area page is linked from others and not only from /locations.
  const at = locations.indexOf(loc);
  const nextAreas = [1, 2, 3, 4]
    .map((step) => locations[(at + step) % locations.length])
    .filter((l) => !loc.relatedPaths.includes(`/locations/${l.slug}`));

  return (
    <ContentPageShell
      title={`Rent a car in ${loc.name}.`}
      subtitle="Local pickup guide"
      description={loc.description}
      path={`/locations/${loc.slug}`}
      breadcrumbLabel={loc.name}
      breadcrumbs={[
        { label: "Locations", href: "/locations" },
        { label: loc.name },
      ]}
      answer={loc.answer}
      serviceName={`Car Rental in ${loc.name}`}
      sections={[
        { heading: "Coverage", body: loc.coverageNotes },
        { heading: "Pickup tips", body: loc.pickupTips },
        { heading: "Airport notes", body: loc.airportNotes },
        {
          heading: "Nearby landmarks",
          body: loc.landmarks.map((l) => `• ${l}`).join("\n"),
        },
        {
          heading: "Popular trips from here",
          body: loc.popularTrips.map((t) => `• ${t}`).join("\n"),
        },
      ]}
      faqs={loc.faqs}
      related={[
        ...loc.relatedPaths.map((href) => ({
          href,
          label: linkLabel(href),
        })),
        ...nextAreas.map((l) => ({ href: `/locations/${l.slug}`, label: l.name })),
        { href: "/locations", label: "All locations" },
        { href: "/pricing", label: "Price list" },
      ]}
      updatedAt="2026-08-21"
    />
  );
}
