import type { MetadataRoute } from "next";
import { getVehicles } from "@/lib/data/vehicles";
import { getPosts } from "@/lib/data/posts";
import { pillarPages } from "@/lib/seo/content";
import { sampleVehicles } from "@/lib/config";
import { banglaPages } from "@/content/bangla";
import { fleetTypes } from "@/content/fleet-types";
import { otherLanguage } from "@/lib/seo/languages";
import { SITE_URL } from "@/lib/seo/canonical";
import { locations } from "@/content/locations";
import { routes } from "@/content/routes";
import { serviceDetails } from "@/content/service-details";
import { policies } from "@/content/policies";
import { comparisons } from "@/content/comparisons";

/** Pages whose copy was rewritten, so Google knows to read them again. Change the date when the copy changes. */
const REWRITTEN = "2026-12-30";
const copyUpdated: Record<string, string> = {
  "/about": REWRITTEN,
  "/embassy-delegation-transport": "2026-12-24",
  "/car-rental-bangladesh": "2026-12-24",
  "/car-rental-dhaka": "2026-12-24",
  "/car-rental-with-driver": "2026-12-24",
  "/long-term-car-rental": "2026-12-24",
  "/self-drive-car-rental": "2026-12-24",
  ...Object.fromEntries(
    ["", "/vehicles", "/services", "/booking", "/contact", "/pricing", "/locations", "/routes", "/airport-car-rental", "/corporate-car-rental", "/monthly-car-rental", "/how-to-book", "/safety", "/ai-assistants", "/bn", "/policies/privacy"].map((p) => [p, REWRITTEN]),
  ),
  ...Object.fromEntries(routes.map((r) => [`/routes/${r.slug}`, REWRITTEN])),
  ...Object.fromEntries(fleetTypes.map((t) => [`/fleet/${t.slug}`, REWRITTEN])),
  ...Object.fromEntries(banglaPages.map((p) => [`/bn/${p.slug}`, REWRITTEN])),
};

/** The English and Bangla addresses of a page that has both. */
function languagesOf(path: string) {
  const here = path || "/";
  const other = otherLanguage(here);
  if (!other) return undefined;
  const url = (p: string) => `${SITE_URL}${p === "/" ? "" : p}`;
  return { languages: other.lang === "bn" ? { en: url(here), bn: url(other.href) } : { en: url(other.href), bn: url(here) } };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/vehicles", priority: 0.9, changeFrequency: "weekly" },
    { path: "/services", priority: 0.85, changeFrequency: "monthly" },
    { path: "/booking", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/clients", priority: 0.6, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
    { path: "/faq", priority: 0.75, changeFrequency: "monthly" },
    { path: "/pricing", priority: 0.85, changeFrequency: "monthly" },
    { path: "/locations", priority: 0.85, changeFrequency: "monthly" },
    { path: "/routes", priority: 0.85, changeFrequency: "monthly" },
    { path: "/reviews", priority: 0.6, changeFrequency: "monthly" },
    { path: "/policies", priority: 0.65, changeFrequency: "monthly" },
    { path: "/compare", priority: 0.7, changeFrequency: "monthly" },
    { path: "/glossary", priority: 0.55, changeFrequency: "monthly" },
    { path: "/how-to-book", priority: 0.75, changeFrequency: "monthly" },
    { path: "/safety", priority: 0.7, changeFrequency: "monthly" },
    { path: "/ai-assistants", priority: 0.7, changeFrequency: "monthly" },
    { path: "/bn", priority: 0.9, changeFrequency: "weekly" },
    ...banglaPages.map((p) => ({ path: `/bn/${p.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
    ...fleetTypes.map((t) => ({ path: `/fleet/${t.slug}`, priority: 0.85, changeFrequency: "weekly" as const })),
    ...pillarPages.map((p) => ({
      path: p.path,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    })),
    ...locations.map((l) => ({
      path: `/locations/${l.slug}`,
      priority: 0.75,
      changeFrequency: "monthly" as const,
    })),
    ...routes.map((r) => ({
      path: `/routes/${r.slug}`,
      priority: 0.75,
      changeFrequency: "monthly" as const,
    })),
    ...serviceDetails.map((s) => ({
      path: `/services/${s.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...policies.map((p) => ({
      path: `/policies/${p.slug}`,
      priority: 0.55,
      changeFrequency: "yearly" as const,
    })),
    ...comparisons.map((c) => ({
      path: `/compare/${c.slug}`,
      priority: 0.65,
      changeFrequency: "monthly" as const,
    })),
  ];

  // Each page once, even when two lists name it.
  const seen = new Set<string>();
  const unique = staticRoutes.filter((r) => !seen.has(r.path) && seen.add(r.path));
  const staticPages: MetadataRoute.Sitemap = unique.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    alternates: languagesOf(route.path),
    lastModified: copyUpdated[route.path] ? new Date(copyUpdated[route.path]) : undefined,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  let vehiclePages: MetadataRoute.Sitemap = [];
  let blogPages: MetadataRoute.Sitemap = [];

  {
    const [vehicles, posts] = await Promise.all([getVehicles(), getPosts()]);

    const vehicleRows = vehicles as Array<{
      slug: string;
      updated_at?: string | null;
    }>;
    const postRows = posts as Array<{
      slug: string;
      updated_at?: string | null;
      created_at?: string | null;
    }>;

    if (vehicleRows.length) {
      vehiclePages = vehicleRows.map((v) => ({
        url: `${SITE_URL}/vehicles/${v.slug}`,
        lastModified: v.updated_at ? new Date(v.updated_at) : undefined,
        changeFrequency: "weekly",
        priority: 0.7,
      }));
    }

    if (postRows.length) {
      blogPages = postRows.map((p) => ({
        url: `${SITE_URL}/blog/${p.slug}`,
        lastModified: p.updated_at
          ? new Date(p.updated_at)
          : p.created_at
            ? new Date(p.created_at)
            : undefined,
        changeFrequency: "monthly",
        priority: 0.55,
      }));
    }
  }

  if (!vehiclePages.length) {
    vehiclePages = sampleVehicles
      .filter((v) => v.is_active !== false && v.slug)
      .map((v) => ({
        url: `${SITE_URL}/vehicles/${v.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }));
  }

  return [...staticPages, ...vehiclePages, ...blogPages];
}
