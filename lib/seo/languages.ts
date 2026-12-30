/**
 * Pages that exist in both English and Bangla. Search engines need each page to name the other (hreflang), so the pair
 * is written once here and used by the page metadata, the sitemap and the language link.
 */
export const LANGUAGE_PAIRS: Array<{ en: string; bn: string }> = [
  { en: "/", bn: "/bn" },
  { en: "/pricing", bn: "/bn/gari-vara-koto" },
  { en: "/fleet/hiace-microbus", bn: "/bn/microbus-hiace-vara" },
  { en: "/fleet/bus", bn: "/bn/bus-vara" },
  { en: "/airport-car-rental", bn: "/bn/airport-gari-vara" },
  { en: "/routes", bn: "/bn/dhakar-baire-gari-vara" },
  { en: "/monthly-car-rental", bn: "/bn/masik-gari-vara" },
  { en: "/services/wedding-car-rental", bn: "/bn/biyer-gari-vara" },
];

export const pairOf = (path: string) => LANGUAGE_PAIRS.find((p) => p.en === path || p.bn === path);

/** The other-language address of a page, or null when it has none. */
export function otherLanguage(path: string): { href: string; lang: "en" | "bn" } | null {
  const pair = pairOf(path);
  if (!pair) return null;
  return pair.en === path ? { href: pair.bn, lang: "bn" } : { href: pair.en, lang: "en" };
}
