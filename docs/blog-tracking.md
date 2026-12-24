# Blog tracking (Renta blog insights)

The blog sends first-party events to Renta (Online store > Blog insights). Nothing is sent to anyone else, and no design
changed. The events follow the contract in the Renta backend (`docs/features/F-249-blog-insights/plan.md`).

| What | Where | Event |
|---|---|---|
| A post is viewed | `app/blog/[slug]` (`BlogPostTracking`) | `page_view` with `entry` = the post's slug. The generic tracker skips post paths, so a view is counted once. |
| How far was read | post page | `scroll` with `entry` and `value` 25, 50, 75, 90, once each |
| Time read | post page | `read` with `entry`, `value` = seconds the tab was visible (at 10 s, 30 s, every minute, when the tab is hidden and when the reader leaves) |
| A card was seen | blog index (`blog_index`), the home teasers (`home`; `components/home/HomeBlogSection` is wired, but the home page does not render it today), related posts on a post page (`related`) | `impression` with `entry` and `placement`: at least half the card on screen for one second, once per visit, post and place |
| A card was tapped | the same cards | `click` with `entry` and `placement` |
| A share | post page share buttons (`data-renta-share="whatsapp\|linkedin\|facebook"`) | `share` with `name` = the channel |
| A call to action | "Request a car" (`data-renta-cta`), the WhatsApp button, links to `/booking` | `cta_click` with `entry` and `name` |

Marking up a new card: put `data-renta-post="<slug>"` on the card (or its link) and `<TrackCards placement="..." />` inside
the element that holds the cards. A new share button or call to action: `data-renta-share` / `data-renta-cta`.

Places that do not exist on this site yet (`sidebar`, `search`, `category`, `tag`, `newsletter`) have no markup; add
`<TrackCards placement="...">` when they do.

Not counted: previews and drafts (Next.js draft cookies, `?preview`, `?draft`), `/admin`, bots (Renta filters them on the
server). The site has no consent banner or Do-Not-Track switch today, so blog events follow the same rule as the rest of
the first-party tracking.

Test: with the site running (built or started with `NEXT_PUBLIC_RENTA_TRACK_LOCAL=1`, because nothing is counted on localhost otherwise) against a local fake of the store API, `node scripts/blog-tracking-e2e.cjs` drives a real
browser through a reader's visit and checks the exact events (see the header of the script for how to start the site).
