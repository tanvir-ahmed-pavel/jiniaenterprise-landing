import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { ContentPageShell, WhatsAppButton } from "@/components/seo/ContentPageShell";
import { Facts } from "@/components/seo/Facts";
import { RATE_NOTE, RateTable } from "@/components/seo/RateTable";
import { conversationalFaqs } from "@/content/faqs";
import { corporateFaqs, corporatePackages, corporateStandards, type CorporatePackage } from "@/content/corporate";
import { getClients } from "@/lib/data/clients";
import { createMetadata } from "@/lib/seo/metadata";
import { getOfferCatalogSchema } from "@/lib/seo/schema";
import { getRateRows, rateSpan, taka, type RateRow } from "@/lib/vehicles/rates";

// The rates in the packages follow the office's price list.
export const revalidate = 300;

export const metadata = createMetadata({
  title: "Corporate Car Rental in Dhaka: Packages for Offices",
  description:
    "Corporate car rental in Dhaka with drivers: visitor cars, monthly office cars, staff pick and drop, events and field work. Written quotes and company invoices.",
  path: "/corporate-car-rental",
  keywords: ["corporate car rental Dhaka", "monthly car rental for office Dhaka", "staff pick and drop service Dhaka", "company car rental Bangladesh"],
});

function priceLine(p: CorporatePackage, rows: RateRow[]): string {
  if (p.billing === "month") return "Quoted for the month";
  const span = rateSpan(rows.filter((r) => p.cars.test(r.name)));
  if (p.billing === "project" || !span) return "One quote for the whole plan";
  return `From ${taka(span.low)} a day`;
}

function PackageCard({ p, rows }: { p: CorporatePackage; rows: RateRow[] }) {
  return (
    <li id={p.id} className={`flex scroll-mt-24 flex-col rounded-[1.6rem] p-5 sm:p-7 ${p.bg}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="type-heading font-heading text-2xl">{p.name}</h3>
          <p className="mt-1 text-base text-ink/70">{p.line}</p>
        </div>
        <span className="relative block h-16 w-28 shrink-0 sm:h-20 sm:w-36">
          <Image src={p.image} alt="" fill sizes="144px" className="object-contain object-right-top" />
        </span>
      </div>
      <ul className="mt-5 grid gap-2.5">
        {p.includes.map((item) => (
          <li key={item} className="flex gap-2.5 text-base leading-snug">
            <Check aria-hidden className="mt-0.5 h-[1.1rem] w-[1.1rem] shrink-0 text-gold-deep" /> {item}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <p className="text-sm text-ink/70">{p.carsText}</p>
        <p className="font-heading text-xl font-semibold tracking-[-0.02em]">{priceLine(p, rows)}</p>
        <WhatsAppButton
          label="Ask for this package"
          message={`Hi Jinia, ${p.ask}\n\nCompany: \nStart date: \nHow long: \nHow many people: `}
          className="mt-4 w-full"
        />
      </div>
    </li>
  );
}

export default async function CorporateCarRentalPage() {
  const [rows, clients] = await Promise.all([getRateRows(), getClients()]);
  const names = clients.map((c) => c.name).slice(0, 12);

  return (
    <ContentPageShell
      title="Corporate car rental."
      subtitle="Offices, NGOs and embassies in Dhaka"
      description="Cars with drivers for visitors, staff and projects. One contact, one written quote, one invoice."
      path="/corporate-car-rental"
      breadcrumbLabel="Corporate"
      serviceName="Corporate Car Rental"
      answer="Jinia Enterprise rents cars with drivers to companies, NGOs and embassies in Dhaka: a car for a visitor, a dedicated car by the month, staff pick and drop, or several vehicles for an event. You deal with one person, get the price in writing, and receive an invoice in the form your accounts team needs."
      areaServed={["Dhaka", "Bangladesh"]}
      extraSchema={[getOfferCatalogSchema("Corporate car rental packages", "/corporate-car-rental", corporatePackages.map((p) => ({ name: p.name, description: `${p.line} ${p.includes.join(". ")}.` })))]}
      sections={[
        {
          heading: "Day hire or a monthly car?",
          body: "Day hire suits visitors, audits, events and site trips. If your office needs a car on most working days, a monthly car is simpler to run: the driver learns your routes and there is one bill to check.",
        },
      ]}
      faqs={[...corporateFaqs, ...conversationalFaqs.filter((f) => f.question === "Can you invoice our NGO or embassy?")]}
      related={[
        { href: "/monthly-car-rental", label: "Monthly car rental" },
        { href: "/embassy-delegation-transport", label: "Embassies and delegations" },
        { href: "/fleet/hiace-microbus", label: "Microbus for staff" },
        { href: "/fleet/bus", label: "29-seat bus" },
        { href: "/services/event-transport", label: "Event transport" },
        { href: "/safety", label: "Safety and drivers" },
        { href: "/pricing", label: "Price list" },
        { href: "/clients", label: "Clients" },
      ]}
    >
      <section>
        <h2 className="type-heading font-heading text-[clamp(1.7rem,4.5vw,2.8rem)]">Six ways companies hire from us</h2>
        <p className="mt-2 max-w-[60ch] text-base text-ink/70">Pick the closest one. We fit the car, hours and billing to your office.</p>
        <ul className="mt-5 grid gap-3 md:mt-8 md:grid-cols-2 md:gap-4">
          {corporatePackages.map((p) => <PackageCard key={p.id} p={p} rows={rows} />)}
        </ul>
      </section>

      <Facts title="What every company gets" items={corporateStandards} />

      {names.length > 0 && (
        <section>
          <div className="flex items-end justify-between gap-4">
            <h2 className="type-heading font-heading text-[clamp(1.45rem,4.5vw,2.6rem)]">Who rides with us</h2>
            <Link href="/clients" className="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold underline decoration-gold decoration-2 underline-offset-[6px]">All clients</Link>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {names.map((n) => <li key={n} className="rounded-full bg-paper-deep px-4 py-2.5 text-sm font-semibold">{n}</li>)}
          </ul>
        </section>
      )}

      <section>
        <h2 className="type-heading font-heading text-[clamp(1.45rem,4.5vw,2.6rem)]">Day rates for single trips</h2>
        <p className="mb-5 mt-2 text-base text-ink/70">{RATE_NOTE}</p>
        <RateTable rows={rows} caption="Corporate day rates by car, with driver, in taka" />
      </section>

      <section>
        <h2 className="type-heading font-heading text-[clamp(1.45rem,4.5vw,2.6rem)]">How to start</h2>
        <ol className="mt-5 grid gap-5 sm:grid-cols-3">
          {[
            ["Tell us the need", "Dates, routes, working hours, people, and the billing name."],
            ["Get the quote", "In writing, usually within the hour. Send it to procurement as it is."],
            ["Meet the driver", "We send the driver’s name, phone number and plate before the first day."],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-4 sm:block">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-paper">{i + 1}</span>
              <span className="sm:mt-3 sm:block">
                <span className="block text-lg font-semibold">{t}</span>
                <span className="text-base text-ink/70">{d}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </ContentPageShell>
  );
}
