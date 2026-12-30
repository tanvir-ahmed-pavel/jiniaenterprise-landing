import { cache } from "react";
import { fromRenta, rentaStore } from "@/lib/renta/store";
import type { Entry, EntryCard } from "@/lib/renta/renta-store";
import { fleetTypes } from "@/content/fleet-types";
import { guides } from "@/content/guides";
import { getRateRows, rateSpan, spanText } from "@/lib/vehicles/rates";
import type { BlogPost } from "./types";

const AUTHOR = "Jinia Enterprise";

/** A Renta post as the blog shows it (the former Supabase row). A list card has no body. */
export function toPost(p: EntryCard | Entry): BlogPost {
  const at = p.published_at ?? p.updated_at ?? new Date(0).toISOString();
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    excerpt: p.summary ?? "",
    content: "body" in p ? (p.body ?? "") : "",
    cover_image: p.cover?.url ?? null,
    author: p.author ?? AUTHOR,
    is_published: true,
    created_at: at,
    updated_at: p.updated_at ?? at,
  };
}

/** Published posts from Renta. Only published posts ever leave it. */
const storePosts = (): Promise<BlogPost[]> =>
  fromRenta(async (store) => {
    const out: BlogPost[] = [];
    for (let page = 1; page <= 20; page++) {
      const r = await store.posts({ page, per_page: 100 });
      out.push(...r.items.map(toPost));
      if (page >= r.pages) break;
    }
    return out;
  }, [], "posts");

/** Everything in the journal, newest first: Renta's posts, and the guides in the code that Renta has no post for. */
export const getPosts = cache(async (): Promise<BlogPost[]> => {
  const posts = await storePosts();
  const taken = new Set(posts.map((p) => p.slug));
  return [...posts, ...guides.filter((g) => !taken.has(g.slug))].sort((a, b) => b.created_at.localeCompare(a.created_at));
});

/** Puts today's day rates into a guide: {rate:noah} → "৳3,500 to ৳4,000 a day". */
async function withRates(post: BlogPost): Promise<BlogPost> {
  const rows = await getRateRows();
  const content = post.content.replace(/\{rate:([a-z-]+)\}/g, (_, slug: string) => {
    const type = fleetTypes.find((t) => t.slug === slug);
    const span = type ? rateSpan(rows.filter((r) => type.match.test(r.name))) : null;
    return span ? `${spanText(span)} a day` : "ask for today’s rate";
  });
  return { ...post, content };
}

/**
 * One published post with its body, or null when Renta says there is none.
 *
 * If Renta does not answer, this throws: Next then keeps serving the last good page. Answering null would turn a live
 * post into a 404, and Google drops pages that answer 404.
 */
export const getPost = cache(async (slug: string): Promise<BlogPost | null> => {
  const guide = guides.find((g) => g.slug === slug);
  const store = rentaStore();
  if (!store) return guide ? withRates(guide) : null;
  try {
    const p = await store.post(slug);
    if (p) return toPost(p);
  } catch (error) {
    if (!guide) throw error;
  }
  return guide ? withRates(guide) : null;
});
