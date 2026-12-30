import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { services, groupTransportOptions, siteConfig } from "@/lib/config";
import { createMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { OpenWizardButton } from "@/components/wizard/OpenWizardButton";
import { WhatsAppIcon, whatsappDisplay } from "@/components/brand/WhatsApp";
import { PillLinks, ProseSections } from "@/components/seo/ContentPageShell";

export const metadata = createMetadata({
  title: "Car Rental Services in Dhaka",
  description:
    "Every way to rent a car or bus with driver in Dhaka: by the day, by the month, for the airport, for staff, for events and for trips across Bangladesh.",
  path: "/services",
});

/** Scene art for the services that have it. The other two lead with type. */
const serviceVisuals: Record<string, string> = {
  "Daily Car Rental with Driver": "/images/services/executive.webp",
  "Weekly Car Rental": "/images/services/outstation.webp",
  "Monthly Car Rental": "/images/services/monthly.webp",
  "Corporate Fleet Rental": "/images/services/delegation.webp",
  "Airport Pickup & Drop": "/images/services/airport.webp",
  "Microbus & AC Bus Rental": "/images/vehicles/photos/nissan-civilian-29-seater-side.webp",
};

const serviceLinks: Record<string, string> = {
  "Daily Car Rental with Driver": "/car-rental-with-driver",
  "Weekly Car Rental": "/car-rental-dhaka",
  "Monthly Car Rental": "/monthly-car-rental",
  "Corporate Fleet Rental": "/corporate-car-rental",
  "Driver-Only Service": "/car-rental-with-driver",
  "Airport Pickup & Drop": "/airport-car-rental",
  "Microbus & AC Bus Rental": "/fleet/hiace-microbus",
  "Help on the Road": "/safety",
};

/** The service guides. Without these links nothing on the site points to them. */
const serviceGuides = [
  { href: "/airport-car-rental", label: "Airport transfer" },
  { href: "/corporate-car-rental", label: "Corporate packages" },
  { href: "/embassy-delegation-transport", label: "Embassy and delegation transport" },
  { href: "/services/event-transport", label: "Event transport" },
  { href: "/services/tourist-transport", label: "Tourist trips" },
  { href: "/services/wedding-car-rental", label: "Wedding cars" },
  { href: "/fleet/bus", label: "29-seat bus" },
  { href: "/how-to-book", label: "How to book" },
];

/** Plain guidance for visitors who are not sure which service they need. */
const choosingSections = [
  {
    heading: "Which service fits your trip?",
    body: "For one busy day in the city, book a car with driver by the day. The car stays with you between stops. For a flight, book an airport pickup or drop and send the flight number so the driver can follow delays.\n\nIf you need a car on most working days, a monthly rental is simpler than booking each day. For a team, a conference or a wedding party, one microbus or coach often does the work of three cars.",
  },
  {
    heading: "What to send for a price",
    body: "The date, the pickup point, where you are going, how many people and how many bags. For a company booking, add the billing name. The quote sets out the car, the hours, fuel, tolls and overtime before you agree to anything.",
  },
];

const tints = ["bg-tile-sand", "bg-tile-mist", "bg-tile-sage", "bg-tile-stone", "bg-tile-butter"];

const advantages = [
  { title: "First-hand fleet", text: "Every vehicle is bought new and maintained on schedule, not sourced per booking." },
  { title: "Answered within the hour", text: "A person reads your request and replies with a real quote, not an auto-reply." },
  { title: "The whole country", text: "Dhaka daily, and outstation movement to every district in Bangladesh." },
  { title: "Drivers we vetted", text: "BRTA-licensed, police-verified, and briefed on the route before they arrive." },
];

const eyebrow = "text-xs font-semibold uppercase tracking-[0.16em] text-gold-text";

function RequestButton({ label }: { label: string }) {
  return (
    <OpenWizardButton className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-6 pr-1.5 text-sm font-semibold text-paper transition-colors hover:bg-forest-soft">
      {label}
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-ink transition-transform duration-300 group-hover:translate-x-0.5"><ArrowRight className="h-4 w-4" /></span>
    </OpenWizardButton>
  );
}

export default function ServicesPage() {
  const featured = services.filter((service) => serviceVisuals[service.title]);
  const rest = services.filter((service) => !serviceVisuals[service.title]);

  return (
    <div className="overflow-x-clip bg-white text-ink">
      <PageHeader
        title="Car rental services in Dhaka."
        subtitle="Services"
        description="Daily and monthly chauffeur hire, corporate fleets, airport movement, and group transport, arranged by a desk that answers."
        breadcrumbs={[{ label: "Services" }]}
      />

      {/* The catalogue: scene cards, then the two type-only services. */}
      <section className="bg-white pb-10 pt-2 sm:py-28">
        <div className="container">
          <div className="max-sm:sr-only sm:flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={eyebrow}>The catalogue</p>
              <h2 className="type-display mt-4 max-w-[16ch] font-heading text-[clamp(2.4rem,5vw,4.2rem)]">
                For every kind of <span className="type-accent text-gold-deep">important day.</span>
              </h2>
            </div>
            <p className="max-w-sm text-base text-ink/65">Eight ways to book us, for a day, a month or a whole event.</p>
          </div>

          <div className="grid gap-2.5 sm:mt-10 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((service, index) => (
              <Link
                key={service.id}
                href={serviceLinks[service.title] ?? "/booking"}
                className={`group grid grid-cols-[minmax(0,1fr)_6.5rem] items-center gap-x-3 overflow-hidden rounded-[1.4rem] p-4 active:opacity-80 sm:flex sm:flex-col sm:items-stretch sm:rounded-[2rem] sm:p-7 ${tints[index % tints.length]}`}
              >
                <div className="hidden items-start justify-between gap-4 sm:flex">
                  <span className="font-heading text-sm font-semibold tabular-nums text-gold-text">{String(index + 1).padStart(2, "0")}</span>
                  <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-ink/15 transition-colors group-hover:bg-ink group-hover:text-paper">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="font-heading text-[1.15rem] sm:mt-4 sm:text-[1.6rem] font-semibold leading-tight tracking-[-0.035em]">{service.title}</h3>
                <p className="col-start-1 mt-1 text-sm leading-snug sm:mt-3 sm:text-[0.95rem] sm:leading-relaxed text-ink/65">{service.description}</p>
                <div className="relative col-start-2 row-span-2 row-start-1 aspect-[4/3] w-full sm:mt-6 sm:aspect-[16/10]">
                  <Image
                    src={serviceVisuals[service.title]}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 104px, (max-width: 1024px) 45vw, 30vw"
                    className="object-contain object-bottom transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-[1.03]"
                  />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-2.5 grid gap-2.5 sm:mt-4 sm:gap-4 sm:grid-cols-2">
            {rest.map((service, index) => (
              <Link
                key={service.id}
                href={serviceLinks[service.title] ?? "/booking"}
                className="group flex items-start justify-between gap-6 rounded-[1.4rem] bg-paper-deep p-4 sm:rounded-[2rem] sm:p-7"
              >
                <div className="min-w-0">
                  <span className="hidden font-heading text-sm font-semibold tabular-nums text-gold-text sm:inline">{String(featured.length + index + 1).padStart(2, "0")}</span>
                  <h3 className="font-heading text-[1.15rem] sm:mt-3 sm:text-[1.6rem] font-semibold leading-tight tracking-[-0.035em]">{service.title}</h3>
                  <p className="mt-1 max-w-md text-sm leading-snug sm:mt-3 sm:text-[0.95rem] sm:leading-relaxed text-ink/65">{service.description}</p>
                </div>
                <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-ink/15 transition-colors group-hover:bg-ink group-hover:text-paper">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 sm:mt-16">
            <ProseSections sections={choosingSections} />
          </div>

          <div className="mt-8 sm:mt-14">
            <PillLinks links={serviceGuides} title="Service guides" />
          </div>
        </div>
      </section>

      {/* Group and corporate. */}
      <section className="border-y border-ink/10 bg-paper py-10 sm:py-28">
        <div className="container grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="min-w-0 lg:col-span-5">
            <p className={eyebrow}>Group &amp; corporate</p>
            <h2 className="type-display mt-4 font-heading text-[clamp(2.4rem,5vw,4.2rem)]">
              Moving a delegation, <span className="type-accent text-gold-deep">not a passenger.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/65 sm:text-lg">
              Companies, NGOs, and embassies run standing arrangements with us: monthly billing, a named coordinator, and a backup vehicle when your agreement includes one.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <RequestButton label="Request a quote" />
              <Link href="/corporate-car-rental" className="inline-flex h-14 items-center rounded-full px-6 text-sm font-semibold ring-1 ring-ink/20 transition-colors hover:bg-white">
                Corporate rental
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-[2rem] bg-tile-sage p-6 sm:p-8">
              <div className="relative aspect-[16/7] w-full">
                <Image
                  src="/images/vehicles/photos/toyota-hiace-2012-15-side.webp"
                  alt="Toyota Hiace microbus for group transport"
                  fill
                  sizes="(max-width: 1024px) 90vw, 50vw"
                  className="object-contain object-bottom"
                />
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {groupTransportOptions.map((option) => (
                  <li key={option} className="rounded-full bg-paper/70 px-3.5 py-2 text-sm font-semibold">{option}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why us. */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container">
          <p className={eyebrow}>Why Jinia</p>
          <h2 className="type-display mt-4 font-heading text-[clamp(2.4rem,5vw,4.2rem)]">
            What you are <span className="type-accent text-gold-deep">paying for.</span>
          </h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item, index) => (
              <div key={item.title} className="rounded-[1.6rem] bg-paper-deep p-6 sm:p-7">
                <span className="font-heading text-sm font-semibold tabular-nums text-gold-text">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-heading text-xl font-semibold tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing. */}
      <section className="bg-tile-sand py-20 text-ink sm:py-28">
        <div className="container grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className={eyebrow}>Ready when you are</p>
            <h2 className="type-display mt-4 font-heading text-[clamp(2.6rem,6vw,5rem)]">
              Tell us the date <span className="type-accent text-gold-deep">and the pickup.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-sm text-base text-ink/65">No deposit to ask. We reply with a clear price for your route, vehicle, and hours.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <RequestButton label="Request a car" />
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${whatsappDisplay} (opens WhatsApp)`}
                className="group inline-flex h-14 items-center gap-2 rounded-full px-5 text-sm font-semibold ring-1 ring-ink/20 transition-colors hover:bg-white"
              >
                <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" /> <span className="tabular-nums">{whatsappDisplay}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink/65 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-gold-deep">
              <Phone className="h-4 w-4 text-gold-deep" /> {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
