import { cache } from "react";
import { fromRenta, rentaStore } from "@/lib/renta/store";
import type { Entry, EntryCard } from "@/lib/renta/renta-store";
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

/** Published posts, newest first. Only published posts ever leave Renta. */
export const getPosts = cache(async (): Promise<BlogPost[]> =>
  fromRenta(async (store) => {
    const out: BlogPost[] = [];
    for (let page = 1; page <= 20; page++) {
      const r = await store.posts({ page, per_page: 100 });
      out.push(...r.items.map(toPost));
      if (page >= r.pages) break;
    }
    return out;
  }, [], "posts"),
);

/**
 * One published post with its body, or null when Renta says there is none.
 *
 * If Renta does not answer, this throws: Next then keeps serving the last good page. Answering null would turn a live
 * post into a 404, and Google drops pages that answer 404.
 */
export const getPost = cache(async (slug: string): Promise<BlogPost | null> => {
  const store = rentaStore();
  if (!store) return null;
  const p = await store.post(slug);
  return p ? toPost(p) : null;
});
