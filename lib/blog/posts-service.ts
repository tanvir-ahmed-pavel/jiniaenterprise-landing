import { revalidatePath, revalidateTag } from "next/cache";
import { SITE_URL } from "@/lib/seo/canonical";
import { getPosts, toPost } from "@/lib/data/posts";
import type { BlogPost } from "@/lib/data/types";
import { RENTA_TAG, rentaStore } from "@/lib/renta/store";
import { serverStore } from "@/lib/renta/config";
import { StoreError, type Entry } from "@/lib/renta/renta-store";
import type { CreateBlogPostInput } from "./validation";

type BlogPostRow = BlogPost;

export type BlogApiPost = {
  id: string;
  title: string;
  slug: string;
  status: "published" | "draft";
  date: string;
  url: string;
};

export type BlogApiPostDetail = BlogApiPost & {
  excerpt: string;
  content: string;
  author: string;
  coverImageUrl: string | null;
  updatedAt: string;
};

export type CreateResult =
  | { kind: "created"; post: BlogPostRow }
  | { kind: "conflict"; post: BlogPostRow };

export function blogPostUrl(slug: string): string {
  return `${SITE_URL}/blog/${slug}`;
}

export function toApiPost(row: BlogPostRow): BlogApiPost {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    status: row.is_published ? "published" : "draft",
    date: row.created_at,
    url: blogPostUrl(row.slug),
  };
}

export function toApiPostDetail(row: BlogPostRow): BlogApiPostDetail {
  return {
    ...toApiPost(row),
    excerpt: row.excerpt,
    content: row.content,
    author: row.author ?? "Jinia Enterprise",
    coverImageUrl: row.cover_image,
    updatedAt: row.updated_at,
  };
}

function store() {
  const s = rentaStore();
  if (!s) throw new Error("Renta store is not set up");
  return s;
}

/** The posts the blog shows (published in Renta), newest first. Drafts stay in Renta's office. */
export async function listBlogPosts(): Promise<BlogPostRow[]> {
  store();
  return getPosts();
}

export async function findBlogPostBySlug(slug: string): Promise<BlogPostRow | null> {
  const p = await store().post(slug);
  return p ? toPost(p) : null;
}

/**
 * Creates a post in Renta (Online store > Blog), published at once or kept as a draft there. A slug that already
 * exists returns "conflict" with the existing post, so a retried request never creates a second copy.
 */
export async function createBlogPost(input: CreateBlogPostInput): Promise<CreateResult> {
  const existing = await findBlogPostBySlug(input.slug);
  if (existing) return { kind: "conflict", post: existing };

  if (!serverStore().secret) throw new Error("Blog API needs RENTA_STORE_KEY (a secret key) to write posts");
  let made: Entry & { uuid?: string; status?: string };
  try {
    made = (await store().createPost({
      title: input.title,
      slug: input.slug,
      summary: input.excerpt,
      body: input.content,
      body_format: /^\s*</.test(input.content) ? "html" : "markdown",
      author_name: input.author,
      cover_url: input.coverImageUrl,
      cover_alt: input.title,
      publish: input.published,
    })) as Entry & { uuid?: string; status?: string };
  } catch (error) {
    // 409: another request (or a draft in the office) has the slug already
    if (error instanceof StoreError && error.status === 409) {
      const now = new Date().toISOString();
      const winner = await findBlogPostBySlug(input.slug);
      return {
        kind: "conflict",
        post: winner ?? { id: input.slug, title: input.title, slug: input.slug, excerpt: input.excerpt, content: "", cover_image: null, author: input.author, is_published: false, created_at: now, updated_at: now },
      };
    }
    throw error;
  }

  const now = new Date().toISOString();
  const post: BlogPostRow = {
    id: made.uuid ?? made.id ?? input.slug,
    title: input.title,
    slug: made.slug ?? input.slug,
    excerpt: input.excerpt,
    content: input.content,
    cover_image: input.coverImageUrl,
    author: input.author,
    is_published: input.published,
    created_at: made.published_at ?? now,
    updated_at: now,
  };

  // Refresh the pages that list posts, so the post shows up now.
  revalidateTag(RENTA_TAG, "max");
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath("/sitemap.xml");

  return { kind: "created", post };
}
