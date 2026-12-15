# Running the site on Renta

The site's data, bookings and admin now live in **Renta > Online store**. The design, pages and features here are
unchanged; only where the data comes from and where requests go moved. Supabase, its admin (`/admin`) and the MinIO
uploads are gone; `/admin` now sends people to Renta's office.

| What | Before | Now (in Renta) |
| --- | --- | --- |
| Cars, photos, prices, specs, featured, home carousel | Supabase `vehicles`, /admin/vehicles | Online store > Vehicles (Details on the website: year, engine, colour, insurance, rental types, Featured, In the home page carousel) |
| Blog | Supabase `blog_posts`, /admin/blog, blog API | Online store > Blog; the blog API (`/api/blog/posts`) writes into it |
| Clients and quotes | Supabase `clients`, /admin/clients | Online store > Collections `client` (name, type in the subtitle, logo, website) and `testimonial` (quote, "author, role", the client's name as title) |
| Booking form, request planner, MCP booking tool | Supabase `bookings` + email | **Booked natively**: a booking request in Requests, with the rate-card estimate, confirmed into a booking in one step; the email still goes out when Resend is set |
| Quick quote widgets, inquiry forms | Supabase `inquiries` + email | With a date: booked natively as above. Without: a lead in Requests. Email as before |
| Where visitors came from | PostHog / GTM only | Also Renta: every booking and lead carries the visit (source, campaign, landing page, device); Online store > Leads and Traffic |
| Redirects, 404s | none | Online store > SEO tools (redirects apply at the edge; missed addresses are reported) |

PostHog, Google Tag Manager, IndexNow, the MCP server, llms.txt, robots, the sitemap and the markdown view for agents
all work as before.

## Address and keys

Built in (`lib/renta/config.ts`), so the site works with no setup:

- API address: `https://server.rentabd.com/api/store/v1`
- Publishable key: `pk_live_8q26UOPfuQwMT1fg8C0odbqv1bIiEmwo1ttzWvRY` (public by design; it ships to every browser)

Environment variables override them:

| Variable | Where | Value |
| --- | --- | --- |
| `RENTA_STORE_KEY` | server | Recommended. The site's **secret** key (`sk_…`). Without it the server uses the publishable key: content, bookings and leads still work, but Renta sees this server's address instead of each visitor's (shared limits, less exact traces), and the blog API cannot write posts |
| `RENTA_STORE_URL`, `NEXT_PUBLIC_RENTA_STORE_URL` | server, browser | Only to use another API address |
| `NEXT_PUBLIC_RENTA_STORE_KEY` | browser | Only to use another publishable key |
| `RENTA_WEBHOOK_SECRET` | server | The signing secret of the webhook below (instant refresh; otherwise pages refresh within 5 minutes) |
| `RENTA_OFFICE_URL` | server | Optional, where `/admin` sends people (default `https://my.rentabd.com`) |

Remove `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` and the MinIO variables.
`RESEND_API_KEY`, `ADMIN_EMAIL`, `RESEND_FROM_EMAIL`, `BLOG_API_KEY`, PostHog and GTM stay as they are.

If Renta does not answer, pages show the site's built-in content.

## Moving over, once

1. In Renta, switch the Online store module on for the company and create the site (Online store > New site).
2. Developers > Keys: make a publishable key and a secret key. General: add the site's domain to Allowed origins.
3. Bring the content in: from the Renta backend repository, `kit/online-store/importers/jinia/to-bundle.ts` with this
   repository's path and the Supabase URL and service key (read only), then `php artisan store:import <site> jinia-bundle.json --dry-run`,
   check the report, and run it again without `--dry-run` (or upload the file in Developers > Import).
4. Developers > Webhooks: add `https://www.jiniaenterprise.com/api/renta-webhook` and put its secret in `RENTA_WEBHOOK_SECRET`.
5. Settings > Booking requests: check the cars (link each website vehicle to its car card for estimates), trips and places.
6. Set the variables above, redeploy, send a test booking and see it in Requests.
7. Pictures: right after the import, the cars, posts, clients and logo still point at the old storage (Supabase/MinIO)
   and at this site's own `/images/...`. In Renta, Domains: add `www.jiniaenterprise.com` first, then Media >
   **Move pictures into Renta**. It copies each picture once into the site's media library and points every page,
   post, vehicle, client and the logo at the copy (run it again any time; pictures it could not fetch are listed).
   From the backend: `php artisan store:move-pictures <site>`. Once nothing is left outside, the old storage can go.
8. Booking on this site: Online store > Booking. Choose its trips, cars and places, what the form asks, and the
   thank-you words. This is separate from the company's booking widget for other people's sites.
