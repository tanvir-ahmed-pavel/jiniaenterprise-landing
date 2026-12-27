/**
 * Blog tracking, end to end, in a real browser (F-249). Starts a local fake of Renta's store API (posts and the events
 * endpoint), loads the site (already running: BASE_URL, default http://127.0.0.1:3100, started with
 * NEXT_PUBLIC_RENTA_TRACK_LOCAL=1 (the tracker ignores localhost otherwise), NEXT_PUBLIC_RENTA_STORE_URL / RENTA_STORE_URL=http://127.0.0.1:4010/api/store/v1 and the PostHog variables pointing at the
 * same fake), and checks the exact events a reader produces. Never talks to the real Renta server.
 *   node scripts/blog-tracking-e2e.cjs            the fake API and the checks together
 *   node scripts/blog-tracking-e2e.cjs --mock    only the fake API (to build or start the site against it)
 *   node scripts/blog-tracking-e2e.cjs --check   only the checks, against a fake API already running
 */
const http = require("node:http");
const { chromium } = require("playwright");

const BASE = process.env.BASE_URL || "http://127.0.0.1:3100";
const PORT = 4010;
const slugs = ["airport-guide", "monthly-rental", "chauffeur-tips", "highway-trips", "corporate-fleet"];
const para = (i) => `Paragraph ${i}. ` + "Renting a car with a driver in Dhaka means planning the route, the hours and the price. ".repeat(12);
const body = (n) => Array.from({ length: 24 }, (_, i) => (i % 8 === 0 ? `## Part ${i / 8 + 1} of ${n}\n\n` : "") + para(i)).join("\n\n");
const card = (slug, i) => ({ id: `id-${slug}`, kind: "post", template: "post", locale: "en", slug, path: `/blog/${slug}`, title: `Guide ${i + 1}: ${slug.replace(/-/g, " ")}`, summary: `Summary of ${slug}`, cover: null, tags: [], category: "Guides", author: "Jinia", published_at: `2026-12-0${i + 1}T08:00:00Z`, updated_at: `2026-12-0${i + 1}T08:00:00Z` });

let events = [];
const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Content-Type": "application/json" };
  if (req.method === "OPTIONS") return res.writeHead(204, cors).end();
  if (url.pathname.endsWith("/events")) {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      try { events.push(...JSON.parse(raw).events); } catch { /* ignore */ }
      res.writeHead(202, cors).end(JSON.stringify({ data: { accepted: 1, ignored: 0, duplicates: 0 } }));
    });
    return;
  }
  if (url.pathname === "/__events") return res.writeHead(200, cors).end(JSON.stringify(events));
  if (url.pathname === "/__reset") { events = []; return res.writeHead(200, cors).end("{}"); }
  const m = /\/api\/store\/v1\/posts(?:\/([^/]+))?$/.exec(url.pathname);
  if (m && !m[1]) return res.writeHead(200, cors).end(JSON.stringify({ data: { items: slugs.map(card), total: slugs.length, page: 1, per_page: 100, pages: 1 } }));
  if (m && m[1]) {
    const i = slugs.indexOf(m[1]);
    if (i < 0) return res.writeHead(404, cors).end("{}");
    return res.writeHead(200, cors).end(JSON.stringify({ data: { ...card(m[1], i), body: body(i), body_format: "markdown", fields: {}, blocks: [], faqs: [] } }));
  }
  if (url.pathname.includes("/ph") || url.pathname.includes("/e/") || url.pathname.includes("/decide") || url.pathname.includes("/array")) return res.writeHead(200, cors).end("{}");
  return res.writeHead(404, cors).end("{}");
});

let failed = 0;
const check = (ok, what, extra) => { console.log(`${ok ? "PASS" : "FAIL"}  ${what}${ok || extra === undefined ? "" : "  " + JSON.stringify(extra)}`); if (!ok) failed++; };
const remote = process.argv[2] === "--check";
const of = (type, f = () => true) => events.filter((e) => e.type === type && f(e));
const pull = async () => { if (remote) events = await (await fetch(`http://127.0.0.1:${PORT}/__events`)).json(); };
const reset = async () => { events = []; if (remote) await fetch(`http://127.0.0.1:${PORT}/__reset`); };
const flush = async (page) => { await page.evaluate(() => window.dispatchEvent(new Event("pagehide"))); await page.waitForTimeout(500); await pull(); };

(async () => {
  const only = process.argv[2];
  if (only !== "--check") await new Promise((r) => server.listen(PORT, "127.0.0.1", r));
  if (only === "--mock") return console.log(`fake Renta API on ${PORT}`);
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const scrollTo = async (y) => { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(150); };
  const dwell = async () => { // a reader's pace: a screenful at a time, a moment on each (impressions need ~1 second)
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 600) { await scrollTo(y); await page.waitForTimeout(1250); }
  };
  const slow = async () => { // scroll to the bottom in steps so every depth fires and cards stay on screen
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 500) await scrollTo(y);
    await scrollTo(h);
  };

  // 1. the blog index: a page view without a post, one impression per card, once
  await reset();
  await page.goto(`${BASE}/blog`, { waitUntil: "networkidle" });
  await dwell(); await dwell(); await flush(page);
  const idx = of("impression", (e) => e.placement === "blog_index");
  check(idx.length === 5, "blog index: 5 impressions (once each, however long we scroll)", idx.map((e) => e.entry));
  check(new Set(idx.map((e) => e.entry)).size === 5, "blog index: all different posts");
  check(of("page_view", (e) => e.path === "/blog").length === 1, "blog index: exactly one page view", of("page_view").map((e) => e.path));
  check(of("page_view").every((e) => !e.entry), "blog index: the page view carries no post");

  // 2. open a post by its card: a click, then ONE page view with the post (no second one from the generic tracker)
  await reset();
  await scrollTo(0);
  await page.locator(`a[data-renta-post="${slugs[1]}"]`).first().scrollIntoViewIfNeeded();
  await page.locator(`a[data-renta-post="${slugs[1]}"]`).first().click();
  await page.waitForURL(`**/blog/${slugs[1]}`);
  await page.waitForTimeout(800);
  await flush(page);
  check(of("click", (e) => e.entry === slugs[1] && e.placement === "blog_index").length === 1, "card click: one click, placement blog_index");
  const views = of("page_view");
  check(views.length === 1 && views[0].entry === slugs[1] && views[0].path === `/blog/${slugs[1]}`, "post: exactly one page view, carrying the post", views);

  // 3. read it: scroll depths once each, related impressions, share, CTAs, read time
  await slow(); await dwell();
  await page.locator("[data-renta-share='whatsapp']").first().evaluate((a) => a.addEventListener("click", (e) => e.preventDefault(), { once: true }));
  await page.locator("[data-renta-share='whatsapp']").first().click();
  await page.locator("[data-renta-cta='Request a car']").first().click(); // opens the request wizard
  await page.keyboard.press("Escape");
  await page.waitForTimeout(800);
  if (await page.locator(".jx-scrim").count()) await page.locator(".jx-scrim").first().click({ force: true }).catch(() => undefined);
  await page.waitForTimeout(800);
  await page.locator("[data-renta-cta='WhatsApp']").first().evaluate((a) => a.addEventListener("click", (e) => e.preventDefault(), { once: true }));
  await page.locator("[data-renta-cta='WhatsApp']").first().click();
  await page.waitForTimeout(11000); // 10 seconds read
  await flush(page);
  const depth = of("scroll", (e) => e.entry === slugs[1]).map((e) => e.value).sort((a, b) => a - b);
  check(JSON.stringify(depth) === "[25,50,75,90]", "post: scroll depths 25/50/75/90, once each", depth);
  const rel = of("impression", (e) => e.placement === "related");
  check(rel.length === 3 && new Set(rel.map((e) => e.entry)).size === 3 && rel.every((e) => e.entry !== slugs[1]), "post: 3 related impressions, never the post itself", rel.map((e) => e.entry));
  check(of("share", (e) => e.entry === slugs[1] && e.name === "whatsapp").length === 1, "post: one whatsapp share");
  const cta = of("cta_click", (e) => e.entry === slugs[1]).map((e) => e.name).sort();
  check(cta.includes("WhatsApp") && cta.includes("Request a car"), "post: CTAs Request a car and WhatsApp", cta);
  const read = of("read", (e) => e.entry === slugs[1]);
  check(read.length >= 1 && read[0].value >= 10 && read[0].value <= 14, "post: read time about 10 seconds", read.map((e) => e.value));

  // 4. SPA navigation to a related post: a related click, ONE new page view, the first post is finished (final read)
  await reset();
  const target = rel[0].entry;
  const link = page.locator(`a[data-renta-post="${target}"]`).first();
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await page.waitForURL(`**/blog/${target}`);
  await page.waitForTimeout(1200);
  await scrollTo(0); await slow(); await page.waitForTimeout(500); await flush(page);
  check(of("click", (e) => e.entry === target && e.placement === "related").length === 1, "related card: a click, placement related", of("click"));
  const v2 = of("page_view");
  check(v2.length === 1 && v2[0].entry === target, "second post: exactly one page view with its post", v2);
  check(of("scroll", (e) => e.entry === target).length === 4, "second post: its own four depths", of("scroll").map((e) => [e.entry, e.value]));
  check(of("read", (e) => e.entry === slugs[1]).length >= 1, "first post's final read is sent when the reader leaves");

  // 5. the home page shows no blog cards today (HomeBlogSection is not on it): one page view, no impressions
  await reset();
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await slow(); await page.waitForTimeout(1500); await flush(page);
  check(of("page_view").length === 1, "home: exactly one page view", of("page_view").map((e) => e.path));
  check(of("impression").length === 0, "home: no blog impressions (no cards on it)");

  // 6. preview/draft visits are never counted
  await reset();
  await page.goto(`${BASE}/blog/${slugs[0]}?preview=1`, { waitUntil: "networkidle" });
  await slow(); await page.waitForTimeout(1500); await flush(page);
  check(events.length === 0, "preview visit: nothing is sent", events.map((e) => e.type));

  await browser.close();
  if (only !== "--check") server.close();
  console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
