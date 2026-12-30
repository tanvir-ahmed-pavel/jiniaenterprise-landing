import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentPageShell } from "@/components/seo/ContentPageShell";
import { RATE_NOTE, RateTable } from "@/components/seo/RateTable";
import { fleetTypes, getFleetType } from "@/content/fleet-types";
import { getItemListSchema } from "@/lib/seo/schema";
import { createMetadata } from "@/lib/seo/metadata";
import { getRateRows, rateSpan, spanText, taka } from "@/lib/vehicles/rates";

// The cars and prices follow the office's list, so a changed rate shows without a deploy.
export const revalidate = 300;

type Props = { params: Promise<{ type: string }> };

export function generateStaticParams() {
  return fleetTypes.map((t) => ({ type: t.slug }));
}

export async function generateMetadata({ params }: Props) {
  const type = getFleetType((await params).type);
  if (!type) return { title: "Car type not found" };
  const span = rateSpan((await getRateRows()).filter((r) => type.match.test(r.name)));
  return createMetadata({
    title: type.metaTitle,
    description: span ? `${type.metaDescription} From ${taka(span.low)} a day.` : type.metaDescription,
    path: `/fleet/${type.slug}`,
  });
}

export default async function FleetTypePage({ params }: Props) {
  const type = getFleetType((await params).type);
  if (!type) notFound();

  const rows = (await getRateRows()).filter((r) => type.match.test(r.name));
  const span = rateSpan(rows);
  const path = `/fleet/${type.slug}`;
  const pictured = rows.filter((r) => r.photo).slice(0, 3);

  return (
    <ContentPageShell
      title={type.heading}
      subtitle="With driver, by the day or month"
      description={type.lede}
      path={path}
      breadcrumbLabel={type.label}
      breadcrumbs={[{ label: "Fleet", href: "/vehicles" }, { label: type.label }]}
      answer={span ? `${type.answer} Day rates start from ${spanText(span)}, with the driver, inside Dhaka.` : type.answer}
      serviceName={type.heading.replace(/\.$/, "")}
      rates={span}
      extraSchema={rows.length ? [getItemListSchema(type.heading.replace(/\.$/, ""), rows.map((r) => ({ name: r.name, path: `/vehicles/${r.slug}` })))] : []}
      sections={[
        { heading: "What it suits", body: type.suits.map((s) => `• ${s}`).join("\n") },
        { heading: "When to choose something else", body: type.notFor },
        { heading: "Luggage", body: type.luggage },
        ...type.goodToKnow,
        {
          heading: "How to book",
          body: "1. Send the date, the pickup point, where you are going and how many people.\n2. We confirm which car is free and send one written price.\n3. You say yes, and the driver’s name and phone number reach you before pickup.",
        },
      ]}
      faqs={[
        ...(span
          ? [
              {
                question: `How much does it cost to rent ${type.priceNoun} in Dhaka per day?`,
                answer: `Our published day rates for ${type.priceNoun} start from ${spanText(span)}, with the driver, inside Dhaka. Fuel, hours, overtime and trips out of the city are priced in your written quote.`,
              },
            ]
          : []),
        ...type.faqs,
      ]}
      related={[
        ...type.related,
        ...fleetTypes.filter((t) => t.slug !== type.slug).map((t) => ({ href: `/fleet/${t.slug}`, label: t.label })),
        { href: "/pricing", label: "Full price list" },
        { href: "/how-to-book", label: "How booking works" },
      ]}
    >
      <section>
        <h2 className="type-display font-heading text-[clamp(1.8rem,4.5vw,2.6rem)] text-ink">
          Cars and <span className="type-accent text-gold-deep">day rates.</span>
        </h2>
        {pictured.length > 0 && (
          <ul className={`mt-6 grid gap-3 ${pictured.length > 1 ? "grid-cols-2 sm:grid-cols-3" : ""}`}>
            {pictured.map((r) => (
              <li key={r.slug}>
                <Link href={`/vehicles/${r.slug}`} className="block rounded-[1.4rem] bg-paper-deep p-4 transition-colors hover:bg-tile-sand">
                  <span className={`relative block w-full ${pictured.length > 1 ? "aspect-[3/2]" : "mx-auto aspect-[2/1] max-w-xl"}`}>
                    <Image src={r.photo!} alt={`${r.name}, side view`} fill sizes="(max-width: 640px) 45vw, 18rem" className="object-contain" />
                  </span>
                  <span className="mt-2 block text-sm font-semibold">{r.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6">
          <RateTable rows={rows} caption={`${type.label}: cars, passengers and starting day rates in Dhaka`} />
        </div>
        <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink/65">{RATE_NOTE}</p>
      </section>
    </ContentPageShell>
  );
}
