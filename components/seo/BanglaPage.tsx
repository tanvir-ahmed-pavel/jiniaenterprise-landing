import Link from "next/link";
import { Hind_Siliguri } from "next/font/google";
import { ArrowRight, Phone, Plus } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/WhatsApp";
import { JsonLd } from "@/components/seo/JsonLd";
import { RateTable, type RateWords } from "@/components/seo/RateTable";
import { OpenWizardButton } from "@/components/wizard/OpenWizardButton";
import { banglaCar, banglaDigits, banglaHome, banglaPages, banglaTaka, banglaTowns, type BanglaPage as Page } from "@/content/bangla";
import { routes } from "@/content/routes";
import { businessIdentity as b, getTelHref, getWhatsAppHref } from "@/lib/business/identity";
import { otherLanguage } from "@/lib/seo/languages";
import { createMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbSchema, getFAQSchema, getServiceSchema } from "@/lib/seo/schema";
import { getRateRows, rateSpan } from "@/lib/vehicles/rates";

const bangla = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-bangla", display: "swap", preload: true });

const WORDS: RateWords = {
  car: "গাড়ি",
  people: "যাত্রী",
  rate: "দিনের ভাড়া",
  ask: "জেনে নিন",
  empty: "ভাড়ার তালিকা হালনাগাদ হচ্ছে। আজকের ভাড়া জানতে হোয়াটসঅ্যাপে লিখুন।",
  price: banglaTaka,
  count: (n) => `${banglaDigits(n)} জন`,
  name: banglaCar,
};

const BLANKS = "\n\nতারিখ: \nকোথা থেকে: \nকোথায় যাবেন: \nকতজন: ";
const pathOf = (p: Page) => (p.slug ? `/bn/${p.slug}` : "/bn");

export const banglaMetadata = (p: Page) => createMetadata({ title: p.metaTitle, description: p.metaDescription, path: pathOf(p) });

const wa = "inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#0f7a41] px-6 text-lg font-semibold text-white transition-colors hover:bg-[#0c6636]";
const h2 = "text-[clamp(1.5rem,4vw,2.3rem)] font-semibold leading-snug";

/** One layout for every Bangla page: the answer, WhatsApp, prices, the rest. Same colours and spacing as the English pages. */
export async function BanglaPage({ page }: { page: Page }) {
  const path = pathOf(page);
  const rows = page.cars ? (await getRateRows()).filter((r) => page.cars!.test(r.name)) : [];
  const message = page.whatsapp + BLANKS;
  const english = otherLanguage(path);
  const outside = page.slug === "" || page.slug === "dhakar-baire-gari-vara";
  const towns = routes.filter((r) => banglaTowns[r.slug]);
  const home = page.slug === "";

  return (
    <div lang="bn" className={`${bangla.variable} bg-white pb-16 pt-4 text-ink [font-family:var(--font-bangla),var(--font-text),sans-serif] sm:pb-24 sm:pt-28`}>
      <JsonLd
        data={[
          getServiceSchema({ name: page.title, description: page.metaDescription, path, rates: rateSpan(rows), areaServed: ["Dhaka", "Bangladesh"] }),
          getFAQSchema(page.faqs),
          getBreadcrumbSchema([{ name: "হোম", path: "/bn" }, ...(home ? [] : [{ name: page.label, path }])]),
        ]}
      />
      <div className="container space-y-10 sm:space-y-16">
        <header className="max-w-4xl">
          <div className="flex min-h-11 items-center justify-between gap-3 text-sm text-ink/60">
            {home ? <span>{b.banglaName}</span> : (
              <nav aria-label="পথ"><Link href="/bn" className="inline-flex min-h-11 items-center">হোম</Link> <span aria-hidden>/</span> <span aria-current="page">{page.label}</span></nav>
            )}
            {english && <Link href={english.href} hrefLang="en" lang="en" className="inline-flex min-h-11 items-center rounded-full px-4 font-semibold text-ink ring-1 ring-ink/15 hover:bg-paper-deep">English</Link>}
          </div>
          <h1 className="mt-3 text-[clamp(2.1rem,7vw,4.4rem)] font-bold leading-[1.2] [overflow-wrap:anywhere]">{page.title}</h1>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-ink/80 sm:text-xl">{page.answer}</p>
          <div className="mt-6 grid gap-2 sm:flex sm:items-center sm:gap-3">
            <a href={getWhatsAppHref(message)} target="_blank" rel="noopener noreferrer" data-renta-cta="WhatsApp" className={wa}>
              <WhatsAppIcon mono className="h-5 w-5" /> হোয়াটসঅ্যাপে ভাড়া জানুন
            </a>
            <a href={getTelHref()} className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-base font-semibold ring-1 ring-ink/15 sm:h-14">
              <Phone className="h-4 w-4 text-gold-deep" /> কল করুন {banglaDigits("01716 633445")}
            </a>
          </div>
        </header>

        {page.cars && (
          <section className="max-w-4xl">
            <h2 className={h2}>{page.tableTitle}</h2>
            <p className="mb-5 mt-1.5 text-base text-ink/70">ড্রাইভারসহ শুরুর ভাড়া, ঢাকার ভেতরে। চূড়ান্ত ভাড়া লিখিতভাবে জানানো হয়।</p>
            <RateTable rows={rows} caption={page.tableTitle ?? page.title} words={WORDS} />
          </section>
        )}

        {outside && (
          <section className="max-w-4xl">
            <h2 className={h2}>ঢাকা থেকে দূরত্ব ও সময়</h2>
            <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10 sm:grid sm:grid-cols-2 sm:gap-x-10 sm:divide-y-0">
              {towns.map((r) => (
                <li key={r.slug} className="flex min-h-14 items-center justify-between gap-4 sm:border-b sm:border-ink/10">
                  <span className="text-lg font-semibold">{banglaTowns[r.slug]}</span>
                  <span className="text-right text-base text-ink/70">{banglaDigits(r.km)} কিমি, {banglaDigits(r.hours[0])} থেকে {banglaDigits(r.hours[1])} ঘণ্টা</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {page.sections.map((s) => (
          <section key={s.heading} className="max-w-[68ch]">
            <h2 className={h2}>{s.heading}</h2>
            <p className="mt-2 text-lg leading-relaxed text-ink/75">{s.body}</p>
          </section>
        ))}

        <section className="max-w-4xl">
          <h2 className={h2}>যা অনেকে জানতে চান</h2>
          <div className="mt-4">
            {page.faqs.map((f) => (
              <details key={f.question} className="jx-faq group mb-3 rounded-2xl bg-paper-deep px-5 open:bg-tile-sand">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper transition-transform duration-300 group-open:rotate-45"><Plus className="h-4 w-4" /></span>
                </summary>
                <p className="pb-5 text-lg leading-relaxed text-ink/75">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <nav aria-label="আরও পাতা">
          <h2 className="text-base font-semibold text-gold-deep">আরও দেখুন</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {[banglaHome, ...banglaPages].filter((p) => p.slug !== page.slug).map((p) => (
              <li key={p.slug}>
                <Link href={pathOf(p)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper-deep px-4 text-base font-semibold hover:bg-tile-sand">
                  {p.slug ? p.title : "বাংলা হোম"} <ArrowRight aria-hidden className="h-3.5 w-3.5 text-gold-deep" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className="rounded-[1.6rem] bg-tile-sand p-5 sm:p-12">
          <h2 className="text-[clamp(1.8rem,5vw,3rem)] font-bold leading-tight">আপনার ট্রিপের কথা জানান</h2>
          <p className="mt-2 max-w-md text-lg text-ink/75">একজন মানুষ উত্তর দেন, সাধারণত এক ঘণ্টার মধ্যে। প্রতিদিন সকাল ৯টা থেকে রাত ১০টা।</p>
          <div className="mt-5 grid gap-3 sm:flex">
            <a href={getWhatsAppHref(message)} target="_blank" rel="noopener noreferrer" data-renta-cta="WhatsApp" className={wa}><WhatsAppIcon mono className="h-5 w-5" /> হোয়াটসঅ্যাপে লিখুন</a>
            <OpenWizardButton className="inline-flex h-14 items-center justify-center rounded-full bg-ink px-7 text-lg font-semibold text-paper">ফর্ম পূরণ করুন</OpenWizardButton>
          </div>
          <p className="mt-6 text-base text-ink/70">৪০/২ ইউনিকর্ন প্লাজা (লেভেল-২), দোকান ৯ ও ১০, গুলশান, ঢাকা ১২১২</p>
        </section>
      </div>
    </div>
  );
}
