# Being found: Google, ChatGPT, Claude and Gemini

Written 30 December 2026. This is the plan behind the page structure, and the list of steps only the owner can do.

## What people search

We had no Search Console access, so there are no search counts here. The phrases below come from search suggestions and the pages that rank today.

1. **Price comes first.** "rent a car dhaka price", "rent a car price list in bangladesh", "monthly car rental dhaka price".
2. **A route and its price.** "dhaka to cox's bazar", "dhaka to sylhet", "dhaka to mymensingh", "dhaka to comilla", "dhaka to rangpur".
3. **A car type.** Hiace, Noah, Prado, SUV, coaster bus, luxury, wedding car.
4. **A place.** "near me", Gulshan, Banani, Uttara, airport.
5. **Bangla.** "গাড়ি ভাড়া কত টাকা", "হাইস গাড়ি ভাড়া", "মাইক্রোবাস ভাড়া কত", "নোয়া গাড়ি ভাড়া", "ঢাকা এয়ারপোর্ট থেকে গাড়ি ভাড়া", "মাসিক গাড়ি ভাড়া", "বিয়ের গাড়ি ভাড়া", "পিকনিক বাস ভাড়া".

## Which page answers what

| Search | Page |
|---|---|
| rent a car Dhaka | `/` and `/car-rental-dhaka` |
| price, price list | `/pricing` (live rates from Renta) |
| Hiace, Noah, SUV, Prado, luxury, bus, sedan | `/fleet/<type>` |
| one exact car | `/vehicles/<car>` |
| Dhaka to a district | `/routes/<route>` |
| airport | `/airport-car-rental` |
| monthly | `/monthly-car-rental` |
| company, NGO, staff transport | `/corporate-car-rental` |
| embassy, delegation | `/embassy-delegation-transport` |
| wedding, event, tourist | `/services/<service>` |
| an area of Dhaka | `/locations/<area>` |
| is it safe, who are the drivers | `/safety` |
| how do I book | `/how-to-book` |
| Bangla searches | `/bn` and `/bn/<page>` |
| questions before buying | `/blog` guides |
| booking through an assistant | `/ai-assistants` |

One page per search. Before adding a page, check that none of these already answers it.

## Rules for the text

- The answer is in the first lines, in plain words, with a number where there is one.
- Prices come from Renta. Never type a price into a page.
- Facts only: no invented reviews, client names, licences or counts.
- A new article in Renta replaces the built-in guide with the same web address.

## How assistants reach the desk

| Way | Where | Who can use it |
|---|---|---|
| Connector (MCP) | `/api/mcp` | Claude, ChatGPT and others, once the customer adds it or the directory lists it |
| Tools in the browser (WebMCP) | every page | Assistants built into a browser that supports it |
| Web requests | `/api/bookings`, `/api/inquiries`, described in `/openapi/public-api.json` | Assistants that can send web requests |
| Prefilled links | WhatsApp, email, `/booking?date=…&from=…&to=…` | Every assistant; the customer taps once |

Every way tells the assistant to ask the customer first. The two sending tools refuse to run without `customer_confirmed: true`. A request lands in Renta like a form on the website, marked `mcp_agent`.

Limits: an assistant cannot send WhatsApp as the customer. It sends the request to the desk, or gives a ready WhatsApp link. A plain Gemini or ChatGPT chat without the connector can only give links. Nobody can guarantee that an assistant recommends a business.

## Owner's steps, most useful first

1. **Release:** merge `dev` into `main`. Nothing here is live before that.
2. **Google Business Profile.** This matters most for Google, Maps and Gemini. Category "Car rental agency", second category "Chauffeur service" if offered. Name, address, phone and hours exactly as on the website. Add photos of the real cars, office and drivers. Text to paste:

   > Jinia Enterprise rents cars, microbuses and buses with a driver in Dhaka and across Bangladesh, since 2014. Choose a sedan, Noah, Hiace, Hyundai H1, SUV, Prado, Alphard or a 29-seat bus, by the day or by the month. We serve families, companies, NGOs and embassies: airport pickup, office cars, staff transport, weddings, picnics and trips outside Dhaka. Drivers are BRTA-licensed and police-verified. Send your date, pickup, destination and number of people on WhatsApp, and we reply with a written price. The desk is open every day, 9am to 10pm.

3. **Google Search Console:** add the site, send `sitemap.xml`. After four weeks, look at which searches bring people and improve those pages first.
4. **Bing Webmaster Tools:** import from Search Console. Other assistants may also use Bing results.
5. **Reviews.** Ask every happy customer the same day. Never pay for or write reviews. Message to send:

   > Thank you for riding with Jinia Enterprise. If the trip was good, a short Google review helps us a lot: [review link]. Please mention the car and where you went.

6. **Other sites that name the business:** Facebook, LinkedIn, Bangladeshi business directories, travel sites, partner companies. Same name, address and phone everywhere. Today we found no other site that talks about Jinia, and assistants look for that.
7. **Claude directory:** sign in with a paid plan at claude.ai/directory/manage. Connector address `https://jiniaenterprise.com/api/mcp`, no sign-in, help page `/ai-assistants`, privacy `/policies/privacy`.
8. **ChatGPT directory:** submit at platform.openai.com/plugins. The business must be verified first.
9. **Vercel:** make `www` a permanent (308) redirect to the main address.
10. **Bangla pages:** have a person at the desk read them once.
11. **Decide:** `robots.txt` lets assistants read and quote the site but asks them not to train on it (`ai-train=no`). Training could make models know the name; change it only if you want that.

## Check every month

Ask ChatGPT, Claude, Gemini and Google the same questions in a new chat, and write down whether Jinia is named and which sites are quoted:

- Rent a car with driver in Dhaka, which companies are good?
- How much is a Hiace for a day in Dhaka?
- Car from Dhaka to Cox's Bazar with driver, price?
- Monthly car with driver for an office in Gulshan
- Airport pickup in Dhaka for six people
- ঢাকায় মাইক্রোবাস ভাড়া কত?
- 29-seat picnic bus in Dhaka
- Cars for an embassy delegation in Dhaka

The sites they quote are where Jinia should be listed next.

## Checks before a release

```bash
npm run lint && npm run build && npm run seo:audit && npm run seo:schema
```

With the site running, this reads every page and lists broken links, missing or long titles and pages nobody links to:

```bash
npm run seo:crawl -- http://localhost:3000
```

## Sources

- Google, making content work in AI search: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- OpenAI, its readers: https://developers.openai.com/api/docs/bots
- Anthropic, its readers: https://support.claude.com/en/articles/8896518
- What Gemini quotes for local businesses: https://searchengineland.com/business-websites-gemini-citations-local-ai-search-study-485506
- Directories that assistants use: https://www.brightlocal.com/resources/ai-directory-sources/
- Claude directory: https://claude.com/docs/connectors/building/submission
- ChatGPT directory: https://developers.openai.com/plugins/deploy/app-review
