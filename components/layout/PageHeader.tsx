import Link from "next/link";
import { otherLanguage } from "@/lib/seo/languages";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  breadcrumbs?: Breadcrumb[];
  /** The page opens with its answer right below, so phones skip the lede and see the answer and WhatsApp sooner. */
  answerFollows?: boolean;
  /** This page's address: shows a link to the same page in Bangla when there is one. */
  path?: string;
}

/** Split off the last word so it can take the serif accent, as the home headlines do. */
function accentTitle(title: string) {
  const trimmed = title.trim();
  const cut = trimmed.lastIndexOf(" ");
  if (cut < 0) return { head: "", tail: trimmed };
  return { head: trimmed.slice(0, cut + 1), tail: trimmed.slice(cut + 1) };
}

/**
 * The opener every interior page shares, built from the home page's parts:
 * white ground, heavy grotesk headline ending on a gold serif word, a short
 * lede. Mobile first — the headline is sized for a phone and scales up.
 */
export function PageHeader({ title, subtitle, description, breadcrumbs, path, answerFollows }: PageHeaderProps) {
  const { head, tail } = accentTitle(title);
  const other = path ? otherLanguage(path) : null;
  return (
    <section className="relative -mt-16 border-b border-ink/10 bg-white pb-6 pt-20 text-ink max-sm:border-b-0 sm:pb-16 sm:pt-28 md:pt-36">
      <div className="container">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8rem] text-ink/45 sm:mb-10">
            <Link href="/" className="inline-flex items-center py-3 -my-3 transition-colors hover:text-ink">Home</Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="flex items-center gap-2">
                <span aria-hidden className="text-ink/25">/</span>
                {crumb.href ? (
                  <Link href={crumb.href} className="inline-flex items-center py-3 -my-3 transition-colors hover:text-ink">{crumb.label}</Link>
                ) : (
                  <span aria-current="page" className="text-ink/70">{crumb.label}</span>
                )}
              </span>
            ))}
            {other?.lang === "bn" && (
              <Link href={other.href} hrefLang="bn" lang="bn" className="ml-auto inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-ink ring-1 ring-ink/15 transition-colors hover:bg-paper-deep">
                বাংলায় পড়ুন
              </Link>
            )}
          </nav>
        )}

        <div className="grid gap-3 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:gap-16">
          <div className="min-w-0">
            {subtitle && (
              <p className="text-sm font-semibold text-gold-deep">{subtitle}</p>
            )}
            <h1 className="type-display mt-2 font-heading text-[clamp(2.15rem,9vw,5.6rem)] sm:mt-4 [overflow-wrap:anywhere]">
              {head}
              <span className="type-accent text-gold-deep">{tail}</span>
            </h1>
          </div>
          {description && (
            <p className={`max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg lg:pb-2 ${answerFollows ? "hidden sm:block" : ""}`}>{description}</p>
          )}
        </div>
      </div>
    </section>
  );
}
