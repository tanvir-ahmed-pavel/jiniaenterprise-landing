import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { routes } from "@/content/routes";

const PLANS = [
  { title: "Airport", body: "Met at arrivals", image: "/images/services/airport.webp", href: "/airport-car-rental", bg: "bg-tile-sand" },
  { title: "Company", body: "Day, month or staff", image: "/images/services/executive.webp", href: "/corporate-car-rental", bg: "bg-tile-mist" },
  { title: "Monthly", body: "Your car and driver", image: "/images/services/monthly.webp", href: "/monthly-car-rental", bg: "bg-tile-sage" },
  { title: "Out of Dhaka", body: "Every division", image: "/images/services/outstation.webp", href: "/routes", bg: "bg-tile-butter" },
  { title: "Wedding", body: "Couple and guests", image: "/images/vehicles/photos/toyota-alphard-2017-19-side.webp", href: "/services/wedding-car-rental", bg: "bg-tile-stone" },
  { title: "Bus, 29 seats", body: "Picnic and events", image: "/images/vehicles/photos/nissan-civilian-29-seater-side.webp", href: "/fleet/bus", bg: "bg-tile-sand" },
];

/** What people come for, two to a row. Every tile is a page. Phones only: the desktop home has its own rail. */
export function PhonePlans() {
  return (
    <section className="bg-white pt-8 md:hidden">
      <div className="container">
        <h2 className="font-heading text-[1.7rem] font-semibold tracking-[-0.04em]">What do you need it for?</h2>
        <ul className="mt-4 grid grid-cols-2 gap-2.5">
          {PLANS.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className={`flex h-full flex-col rounded-[1.4rem] p-4 transition-transform active:scale-[0.98] ${p.bg}`}>
                <span className="font-heading text-lg font-semibold leading-tight tracking-[-0.03em]">{p.title}</span>
                <span className="mt-0.5 text-sm text-ink/70">{p.body}</span>
                <span className="relative mt-2 block aspect-[2/1]">
                  <Image src={p.image} alt="" fill sizes="44vw" className="object-contain object-bottom" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const POPULAR = ["dhaka-to-coxs-bazar", "dhaka-to-sylhet", "dhaka-to-chattogram", "dhaka-to-cumilla", "dhaka-to-mymensingh", "dhaka-to-rangpur"];

/** Trips people ask about most, with distance and time. A plain list on phones, a grid on larger screens. */
export function PopularTrips() {
  const list = POPULAR.map((slug) => routes.find((r) => r.slug === slug)).filter((r) => r !== undefined);
  return (
    <section className="bg-white py-10 md:py-24">
      <div className="container">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-heading text-[1.7rem] font-semibold tracking-[-0.04em] md:text-[clamp(2.6rem,5.5vw,5rem)] md:leading-[0.95]">
            Leaving Dhaka <span className="type-accent text-gold-deep">by car.</span>
          </h2>
          <Link href="/routes" className="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold underline decoration-gold decoration-2 underline-offset-[6px]">All routes</Link>
        </div>
        <ul className="mt-3 divide-y divide-ink/10 md:mt-10 md:grid md:grid-cols-3 md:gap-4 md:divide-y-0">
          {list.map((r) => (
            <li key={r.slug}>
              <Link href={`/routes/${r.slug}`} className="group flex min-h-16 items-center justify-between gap-4 py-2 active:bg-paper-deep md:h-full md:rounded-[1.4rem] md:bg-paper-deep md:p-6 md:transition-colors md:hover:bg-tile-sand">
                <span>
                  <span className="block font-heading text-lg font-semibold tracking-[-0.02em] md:text-2xl">Dhaka to {r.name}</span>
                  <span className="mt-0.5 block text-sm text-ink/65">{r.km} km, {r.hours[0]} to {r.hours[1]} hours</span>
                </span>
                <ChevronRight aria-hidden className="h-4 w-4 shrink-0 text-ink/35 md:hidden" />
                <ArrowRight aria-hidden className="hidden h-5 w-5 shrink-0 text-gold-deep transition-transform group-hover:translate-x-1 md:block" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The storyboard's four steps as a list you can read in ten seconds. */
export function PhoneSteps({ steps }: { steps: ReadonlyArray<{ title: string; body: string }> }) {
  return (
    <ol className="mt-5 md:hidden">
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-4 pb-6 last:pb-0">
          {i < steps.length - 1 && <span aria-hidden className="absolute bottom-0 left-4 top-9 w-px bg-ink/15" />}
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-paper">{i + 1}</span>
          <span>
            <span className="block font-heading text-lg font-semibold leading-8 tracking-[-0.02em]">{s.title}</span>
            <span className="block text-base leading-relaxed text-ink/70">{s.body}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
