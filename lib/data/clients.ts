import { cache } from "react";
import { corporateClients } from "@/lib/config";
import { fromRenta } from "@/lib/renta/store";
import type { Client, ClientType } from "./types";

const TYPES: ClientType[] = ["Embassy", "International Organization", "Corporate", "Government"];

/** The built-in list the site showed before any client was added. */
function builtIn(): Client[] {
  const now = new Date().toISOString();
  return corporateClients.map((c, i) => ({
    id: `default-client-${i + 1}`,
    name: c.name,
    type: c.type as ClientType,
    logo_url: null,
    website_url: null,
    is_active: true,
    sort_order: i,
    testimonial_quote: null,
    testimonial_author: null,
    testimonial_role: null,
    testimonial_published: false,
    created_at: now,
    updated_at: now,
  }));
}

/**
 * Clients and their quotes, from Renta's collections `client` (name, type, logo, website) and `testimonial` (the quote,
 * "author, role", under the client's name). Only shown items leave Renta. The built-in list when there are none.
 */
export const getClients = cache(async (): Promise<Client[]> => {
  const now = new Date().toISOString();
  const rows = await fromRenta(async (store) => {
    const [clients, quotes] = await Promise.all([store.items("client"), store.items("testimonial")]);
    const quoteOf = new Map(quotes.map((q) => [q.title.trim().toLowerCase(), q]));
    const out: Client[] = clients.map((c) => {
      const q = quoteOf.get(c.title.trim().toLowerCase());
      quoteOf.delete(c.title.trim().toLowerCase());
      const [author, ...role] = (q?.subtitle ?? "").split(", ");
      return {
        id: c.id,
        name: c.title,
        type: TYPES.find((t) => t.toLowerCase() === (c.subtitle ?? "").toLowerCase()) ?? "Corporate",
        logo_url: c.image?.url ?? null,
        website_url: c.link_url,
        is_active: true,
        sort_order: c.sort,
        testimonial_quote: q?.body ?? null,
        testimonial_author: q ? author || null : null,
        testimonial_role: q ? role.join(", ") || null : null,
        testimonial_published: !!q?.body,
        created_at: now,
        updated_at: now,
      };
    });
    // a quote whose client has no logo entry still shows
    for (const q of quoteOf.values()) {
      const [author, ...role] = (q.subtitle ?? "").split(", ");
      out.push({ id: q.id, name: q.title, type: "Corporate", logo_url: null, website_url: q.link_url, is_active: true, sort_order: q.sort, testimonial_quote: q.body, testimonial_author: author || null, testimonial_role: role.join(", ") || null, testimonial_published: !!q.body, created_at: now, updated_at: now });
    }
    return out;
  }, [] as Client[], "clients");
  return rows.length ? rows : builtIn();
});
