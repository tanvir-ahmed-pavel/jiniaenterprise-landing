import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { createMetadata } from "@/lib/seo/metadata";
import { companyHistory, teamMembers } from "@/lib/config";
import { getClients } from "@/lib/data/clients";
import { getGuideCars } from "@/lib/vehicles/price-guide";
import { businessIdentity as b, getFormattedAddress, getMapHref, getWhatsAppHref } from "@/lib/business/identity";
import { getAboutPageSchema } from "@/lib/seo/schema";
import { Facts } from "@/components/seo/Facts";
import { JsonLd } from "@/components/seo/JsonLd";
import { CountUp } from "@/components/trip/CountUp";
import { QuickContact } from "@/components/contact/QuickContact";
import { WhatsAppIcon } from "@/components/brand/WhatsApp";

export const revalidate = 60;

export const metadata = createMetadata({
  title: "About Us: Car Rental with Driver in Dhaka",
  description:
    "Jinia Enterprise has provided chauffeur-driven car and bus rental in Dhaka since 2014. Learn our story, fleet, and how we serve corporates and embassies.",
  path: "/about",
});

const stats = [
  { v: "10+", l: "Years in service" },
  { v: "50+", l: "Vehicles in fleet" },
  { v: "100%", l: "Verified drivers" },
];

/** The worries people bring to a car rental, each answered with what the site already promises elsewhere. */
const WORRIES = [
  {
    q: "Will the price change later?",
    a: "No hidden charges. Fuel, tolls, waiting and overtime are either included or written on your quote, so you see them before you say yes.",
  },
  {
    q: "What if my flight is late?",
    a: "Give us the flight number and we track it. Your driver waits at arrivals with your name on a board.",
  },
  {
    q: "Is the car really clean and working?",
    a: "We check the AC, tyres, engine and cleanliness every day. All our vehicles are bought first-hand.",
  },
  {
    q: "Who is the driver?",
    a: "A licensed, verified driver who knows the roads. Got on well with one? Ask for the same driver next time and we will match it when the roster allows.",
  },
  {
    q: "What if the car breaks down?",
    a: "Call the desk. We sort it out at the roadside and send another car as quickly as one is available.",
  },
];

const TRIPS = [
  { title: "Airport", body: "Met at arrivals, dropped at the door.", image: "/images/services/airport.webp", href: "/airport-car-rental", bg: "bg-tile-sand" },
  { title: "Company cars", body: "One car and driver for the working day.", image: "/images/services/executive.webp", href: "/corporate-car-rental", bg: "bg-tile-mist" },
  { title: "Every month", body: "Your own car and driver, billed monthly.", image: "/images/services/monthly.webp", href: "/monthly-car-rental", bg: "bg-tile-sage" },
  { title: "Out of Dhaka", body: "Sylhet, Cox’s Bazar, Chattogram and more.", image: "/images/services/outstation.webp", href: "/routes", bg: "bg-tile-butter" },
];

const director = teamMembers[0];

export default async function AboutPage() {
  const [clients, cars] = await Promise.all([getClients(), getGuideCars()]);

  return (
    <div className="overflow-x-clip bg-white text-ink">
      <JsonLd data={getAboutPageSchema(b.description, director)} />
      {/* What we do for you, and a way to start, before any history. */}
      <section className="-mt-16 pt-20 md:pt-32">
        <div className="container grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-sm font-semibold text-gold-deep">Jinia Enterprise, Gulshan. Since 2014</p>
            <h1 className="type-display mt-4 font-heading text-[clamp(2.3rem,7vw,5.6rem)]">
              Your car in Dhaka, <span className="type-accent text-gold-deep">handled.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/70 sm:text-lg">
              One message to our desk gets you a clean car and a driver who knows the roads. Embassies, companies and families have asked us for more than 10 years.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppHref("Hi Jinia, I need a car with a driver.")}
                target="_blank"
                rel="noopener noreferrer"
                data-renta-cta="about_whatsapp"
                className="inline-flex min-h-14 items-center gap-3 rounded-full bg-ink px-6 text-base font-semibold text-paper transition-colors hover:bg-forest-soft"
              >
                <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
              </a>
              <a href="#closing" data-renta-cta="about_see_prices" className="inline-flex min-h-14 items-center gap-2 rounded-full px-6 text-base font-semibold ring-1 ring-ink/20 transition-colors hover:bg-paper-deep">
                See prices <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="relative -mx-4 aspect-[1304/514] lg:col-span-6 lg:mx-0">
            <Image src="/images/cutout/chauffeur-clean.webp" alt="A driver opening the car door for a passenger" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" />
          </div>
        </div>

        {clients.length > 0 && (
          <div className="container mt-8 pb-12 sm:pb-16">
            <h2 className="text-sm font-semibold text-ink/65">They travel with us</h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-heading text-lg font-semibold tracking-[-0.02em] sm:text-xl">
              {clients.slice(0, 8).map((c) => <li key={c.id}>{c.name}</li>)}
              <li>
                <Link href="/clients" className="-my-2 inline-flex min-h-11 items-center gap-1.5 text-gold-deep underline decoration-gold decoration-2 underline-offset-[6px]">
                  See all <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </div>
        )}
      </section>

      {/* The worries, and the person who answers for them. */}
      <section className="border-y border-ink/10 bg-paper py-14 sm:py-24">
        <div className="container grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="type-display font-heading text-[clamp(2.2rem,4.6vw,3.8rem)]">
              What are you <span className="type-accent text-gold-deep">worried about?</span>
            </h2>
            <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {WORRIES.map((w, i) => (
                <details key={w.q} name="worry" open={i === 0} className="group">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 font-heading text-lg font-semibold tracking-[-0.02em] sm:text-xl [&::-webkit-details-marker]:hidden">
                    {w.q}
                    <Plus aria-hidden className="h-5 w-5 shrink-0 text-gold-deep transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="pb-6 pr-8 text-base leading-relaxed text-ink/70">{w.a}</p>
                </details>
              ))}
            </div>
          </div>

          <aside className="overflow-hidden rounded-[2rem] bg-tile-sand lg:col-span-5">
            <div className="flex items-end gap-5 p-6 pb-0 sm:p-8 sm:pb-0">
              {/* The photo is 300px wide, so it stays small enough to be sharp. */}
              <Image src={director.image} alt={director.name} width={300} height={419} className="aspect-[3/4] w-32 shrink-0 rounded-[1.2rem] object-cover object-top sm:w-40" />
              <div className="min-w-0 pb-1">
                <p className="font-heading text-xl font-semibold tracking-[-0.03em]">{director.name}</p>
                <p className="mt-1 text-sm text-ink/70">Founder and {director.role}</p>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="type-heading font-heading text-2xl sm:text-3xl">Not happy? Speak to him directly.</h3>
              <p className="mt-3 text-base leading-relaxed text-ink/70">
                We are a local company. If we do not keep our promise, you talk to the person who runs it, not to a call centre.
              </p>
              <a
                href={getWhatsAppHref("Hi Jinia, I have a question before I book.")}
                target="_blank"
                rel="noopener noreferrer"
                data-renta-cta="about_question"
                className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold transition-colors hover:bg-paper-deep"
              >
                <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" /> Ask us anything <ArrowUpRight className="h-3.5 w-3.5 text-ink/50" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* A next step for everyone still deciding. */}
      <section className="py-14 sm:py-24">
        <div className="container">
          <h2 className="type-display font-heading text-[clamp(2.2rem,4.6vw,3.8rem)]">
            Where are you <span className="type-accent text-gold-deep">going?</span>
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {TRIPS.map((trip) => (
              <li key={trip.href}>
                <Link href={trip.href} className={`group flex h-full flex-col rounded-[1.6rem] p-4 sm:p-6 ${trip.bg}`}>
                  <span className="relative block aspect-[3/2]">
                    <Image src={trip.image} alt="" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-contain object-bottom transition-transform duration-500 group-hover:-translate-y-1" />
                  </span>
                  <span className="mt-4 flex items-center justify-between gap-2 font-heading text-lg font-semibold tracking-[-0.03em] sm:text-2xl">
                    {trip.title} <ArrowRight aria-hidden className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1 text-sm leading-relaxed text-ink/70">{trip.body}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-8 border-t border-ink/15 pt-8 lg:grid-cols-12 lg:gap-14">
            <dl className="grid grid-cols-3 gap-4 lg:col-span-6">
              {stats.map((s) => (
                <div key={s.l} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-sm text-ink/70">{s.l}</dt>
                  <dd className="font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-none tracking-[-0.05em]"><CountUp value={s.v} /></dd>
                </div>
              ))}
            </dl>
            <details className="group lg:col-span-6">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-heading text-xl font-semibold tracking-[-0.03em] [&::-webkit-details-marker]:hidden">
                Read our full story
                <Plus aria-hidden className="h-5 w-5 shrink-0 text-gold-deep transition-transform group-open:rotate-45" />
              </summary>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-ink/70">
                {companyHistory.story.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <p><strong className="text-ink">Our mission.</strong> {companyHistory.mission}</p>
                <p><strong className="text-ink">Our vision.</strong> {companyHistory.vision}</p>
                <p><strong className="text-ink">Our values.</strong> {companyHistory.values.join(", ")}.</p>
                <p><strong className="text-ink">Our promise.</strong> {companyHistory.promise}</p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* End on the easiest possible way to write to us. */}
      <section className="pb-14 sm:pb-24">
        <div className="container max-w-4xl">
          <Facts
            title="The company in facts"
            items={[
              { k: "Name", v: <>{b.brandName} (<span lang="bn">{b.banglaName}</span>)</> },
              { k: "Business", v: "Cars, microbuses and buses with a driver, by the day or month" },
              { k: "Since", v: String(b.foundingYear) },
              { k: "Founder", v: `${director.name}, ${director.role}` },
              { k: "Office", v: <a href={getMapHref()} target="_blank" rel="noopener noreferrer" className="underline decoration-gold decoration-2 underline-offset-4">{getFormattedAddress()}</a> },
              { k: "Open", v: "Every day, 9am to 10pm" },
              { k: "Phone and WhatsApp", v: b.phone },
              { k: "Email", v: b.email },
              { k: "Works in", v: "Dhaka and every district of Bangladesh" },
              { k: "Payment", v: b.paymentMethods.join(", ") },
            ]}
          />
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="container grid gap-6 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 lg:pt-6">
            <h2 className="type-display font-heading text-[clamp(2rem,5vw,4.2rem)]">
              Tell us the trip. <span className="type-accent text-gold-deep">We do the rest.</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">Tap what you need. See the cars and their prices, then send it.</p>
          </div>
          <div className="min-w-0 lg:col-span-7"><QuickContact page="about" cars={cars} /></div>
        </div>
      </section>
    </div>
  );
}
