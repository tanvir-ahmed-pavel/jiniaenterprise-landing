import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone, Plus } from "lucide-react";
import { DeskStatus } from "@/components/contact/DeskStatus";
import { QuickContact } from "@/components/contact/QuickContact";
import { OpenWizardButton } from "@/components/wizard/OpenWizardButton";
import { conversationalFaqs, operationsFaqs } from "@/content/faqs";
import { createMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBreadcrumbSchema, getLocalBusinessSchema } from "@/lib/seo/schema";
import { getGuideCars } from "@/lib/vehicles/price-guide";
import { businessIdentity, getFormattedAddress, getTelHref } from "@/lib/business/identity";

export const metadata = createMetadata({
  title: "Contact Our Car Rental Desk in Gulshan, Dhaka",
  description:
    "Call, WhatsApp, or visit Jinia Enterprise in Gulshan, Dhaka. Request car rental quotes, airport transfers, and corporate fleet support.",
  path: "/contact",
});

const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `Jinia Enterprise, ${getFormattedAddress()}`
)}`;

const otherPhones = [businessIdentity.phoneSecondary, businessIdentity.phoneLandline].filter((p): p is string => Boolean(p));

/** What people ask right before they write to us, answered with the site's own published answers. */
const ASKED = [
  "Are the prices on the website final?",
  "What if my flight lands late at night?",
  "What payment methods do you accept?",
  "Can I request the same driver again?",
];
const faqs = [...conversationalFaqs, ...operationsFaqs].filter((f) => ASKED.includes(f.question));

export const revalidate = 60;

export default async function ContactPage() {
  const cars = await getGuideCars();
  return (
    <div className="overflow-x-clip bg-white text-ink">
      <JsonLd
        data={[
          getLocalBusinessSchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />

      {/* The page's one job, on the first screen: say what you need and send it. */}
      <section className="-mt-16 pb-14 pt-20 sm:pb-20 sm:pt-24 md:pt-32">
        <div className="container grid gap-5 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="min-w-0 lg:col-span-5 lg:pt-6">
            <DeskStatus />
            <h1 className="type-display mt-5 font-heading text-[clamp(2.6rem,6.4vw,5rem)]">
              Where can we <span className="type-accent text-gold-deep">take you?</span>
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">
              Tap what you need. See the cars and their prices, then send it.
            </p>
            <div className="mt-8 hidden lg:block">
              <DirectLines />
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <QuickContact page="contact" cars={cars} />
            <div className="mt-8 lg:hidden">
              <DirectLines />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-paper py-14 sm:py-20">
        <div className="container grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-6">
            <h2 className="type-display font-heading text-[clamp(2rem,4vw,3.2rem)]">
              Before you <span className="type-accent text-gold-deep">ask.</span>
            </h2>
            <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {faqs.map((f) => (
                <details key={f.question} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-base font-semibold [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus aria-hidden className="h-5 w-5 shrink-0 text-gold-deep transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="pb-5 pr-8 text-[0.95rem] leading-relaxed text-ink/70">{f.answer}</p>
                </details>
              ))}
            </div>
            <OpenWizardButton
              cta="contact_plan_trip"
              className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-gold decoration-2 underline-offset-[6px]"
            >
              Know your dates? Plan the whole trip and pick a car
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </OpenWizardButton>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <h2 className="type-display font-heading text-[clamp(2rem,4vw,3.2rem)]">
              Or come <span className="type-accent text-gold-deep">say hello.</span>
            </h2>
            <address className="mt-5 max-w-md text-base not-italic leading-relaxed text-ink/70">{getFormattedAddress()}</address>
            <p className="mt-2 text-base text-ink/70">Open every day, 9am–10pm. Often 20–40 minutes from the airport in light traffic.</p>
            <a
              href={mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold ring-1 ring-ink/20 transition-colors hover:bg-white"
            >
              <MapPin className="h-4 w-4 text-gold-deep" /> Get directions <ArrowUpRight className="h-3.5 w-3.5 text-ink/50" />
            </a>
            <div className="mt-6 aspect-[4/3] overflow-hidden rounded-[1.6rem] bg-paper-deep sm:aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.0164267879956!2d90.41455431498149!3d23.793769084567995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7a0f70dab33%3A0x4b606d63ecb0c1a5!2sGulshan%202%20Circle!5e0!3m2!1sen!2sbd!4v1702700000000!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Jinia Enterprise Location — Gulshan, Dhaka"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/** For people who already know they want to dial or write. */
function DirectLines() {
  return (
    <div>
      <a href={getTelHref()} className="group flex min-h-14 items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tile-sand"><Phone className="h-5 w-5" /></span>
        <span className="font-heading text-2xl font-semibold tabular-nums tracking-[-0.03em] transition-colors group-hover:text-gold-deep">{businessIdentity.phone}</span>
      </a>
      <p className="mt-1 flex flex-wrap items-center gap-x-4 pl-16 text-sm text-ink/70">
        {otherPhones.map((p) => (
          <a key={p} href={getTelHref(p)} className="inline-flex min-h-11 items-center tabular-nums transition-colors hover:text-ink">{p}</a>
        ))}
      </p>
      <a href={`mailto:${businessIdentity.email}`} className="group mt-1 flex min-h-14 items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tile-mist"><Mail className="h-5 w-5" /></span>
        <span className="min-w-0 break-words text-base font-semibold transition-colors group-hover:text-gold-deep">{businessIdentity.email}</span>
      </a>
    </div>
  );
}
