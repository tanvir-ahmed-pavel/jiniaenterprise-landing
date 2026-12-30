import Link from "next/link";
import { createMetadata } from "@/lib/seo/metadata";
import { ContentPageShell } from "@/components/seo/ContentPageShell";
import { RATE_NOTE, RateTable } from "@/components/seo/RateTable";
import { fleetTypes } from "@/content/fleet-types";
import { pricingPage, pricingFaqs } from "@/content/pricing";
import { getRateRows, rateSpan, spanText, taka } from "@/lib/vehicles/rates";

// The list follows the office's prices, so a changed rate shows without a deploy.
export const revalidate = 300;

export const metadata = createMetadata({
  title: "Rent a Car Price List in Dhaka, with Driver",
  description: pricingPage.description,
  path: "/pricing",
});

export default async function PricingPage() {
  const all = await getRateRows();
  const span = rateSpan(all);
  // Each car once, under the first type it belongs to.
  const taken = new Set<string>();
  const groups = fleetTypes
    .filter((t) => t.slug !== "luxury" && t.slug !== "prado")
    .map((t) => {
      const rows = all.filter((r) => t.match.test(r.name) && !taken.has(r.slug));
      rows.forEach((r) => taken.add(r.slug));
      return { type: t, rows, span: rateSpan(rows) };
    })
    .filter((g) => g.rows.length);
  const others = all.filter((r) => !taken.has(r.slug));

  const answer = span
    ? `Renting a car in Dhaka with a driver starts from ${taka(span.low)} a day. ${groups
        .filter((g) => g.span)
        .map((g) => `${g.type.label}: from ${taka(g.span!.low)}`)
        .join(". ")}. These rates are for the car and driver inside Dhaka.`
    : "Prices depend on the car, the hours and the distance. Send your date and route, and you get one written price before the trip.";

  return (
    <ContentPageShell
      title="Rent a car price list."
      subtitle="Dhaka · with driver"
      description="Every car we rent, with its starting day rate. What fuel, hours and distance add is explained below the list."
      path="/pricing"
      breadcrumbLabel="Price list"
      answer={answer}
      serviceName="Car rental in Dhaka with driver"
      rates={span}
      sections={[
        { heading: "What changes the price", body: pricingPage.factors.map((f) => `• ${f}`).join("\n") },
        { heading: "How to get your exact price", body: pricingPage.steps.map((s, i) => `${i + 1}. ${s}`).join("\n") },
      ]}
      faqs={[
        ...(span
          ? [
              {
                question: "How much does it cost to rent a car in Dhaka per day?",
                answer: `With Jinia Enterprise, day rates with a driver run from ${spanText(span)} inside Dhaka, depending on the car. Fuel, overtime and trips outside the city are priced in the written quote.`,
              },
            ]
          : []),
        ...pricingFaqs,
      ]}
      related={[
        ...fleetTypes.map((t) => ({ href: `/fleet/${t.slug}`, label: t.label })),
        { href: "/monthly-car-rental", label: "Monthly rental" },
        { href: "/routes", label: "Trips outside Dhaka" },
        { href: "/policies/overtime-and-fuel", label: "Overtime, fuel and waiting" },
        { href: "/how-to-book", label: "How booking works" },
      ]}
      updatedAt="2026-12-30"
    >
      <section className="space-y-10">
        {groups.map((g) => (
          <div key={g.type.slug}>
            <h2 className="type-heading font-heading text-2xl text-ink sm:text-3xl">
              <Link href={`/fleet/${g.type.slug}`} className="underline decoration-gold decoration-2 underline-offset-[6px] hover:text-gold-deep">{g.type.label}</Link>
            </h2>
            <div className="mt-4"><RateTable rows={g.rows} caption={`${g.type.label}: starting day rates with driver in Dhaka`} /></div>
          </div>
        ))}
        {others.length > 0 && (
          <div>
            <h2 className="type-heading font-heading text-2xl text-ink sm:text-3xl">Other cars</h2>
            <div className="mt-4"><RateTable rows={others} caption="Other cars: starting day rates with driver in Dhaka" /></div>
          </div>
        )}
        {!all.length && <RateTable rows={[]} caption="Price list" />}
        <p className="max-w-[60ch] text-sm leading-relaxed text-ink/65">{RATE_NOTE}</p>
      </section>
    </ContentPageShell>
  );
}
