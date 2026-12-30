/**
 * Reads every page of a running site and reports what search engines and assistants would trip on.
 *   npm run seo:crawl -- http://localhost:3000
 * Checks: status, one h1, title and description (present, length, unique), canonical, language pairs, JSON-LD that
 * parses, links that work, and pages that no other page links to.
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const SITE = "https://jiniaenterprise.com";
const problems = [];
const say = (path, text) => problems.push(`${path || "/"}: ${text}`);
const decode = (s = "") => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').trim();
const pathOf = (url) => (url.startsWith(SITE) ? url.slice(SITE.length) : url).split(/[?#]/)[0].replace(/\/$/, "") || "/";

const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => pathOf(m[1]));
if (new Set(listed).size !== listed.length) say("/sitemap.xml", "lists a page twice");

const pages = new Map();
const linkedFrom = new Map();

async function read(path) {
  const res = await fetch(base + path, { redirect: "manual" });
  const html = await res.text();
  const head = (re) => decode(html.match(re)?.[1]);
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? html;
  pages.set(path, {
    status: res.status,
    title: head(/<title[^>]*>([^<]*)<\/title>/),
    description: head(/<meta name="description" content="([^"]*)"/),
    canonical: head(/<link rel="canonical" href="([^"]*)"/),
    languages: [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => [m[1], pathOf(m[2])]),
    h1: (html.match(/<h1[\s>]/g) ?? []).length,
    words: main.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).length,
    schemas: [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]),
  });
  for (const m of html.matchAll(/<a[^>]+href="(\/[^"]*)"/g)) {
    const to = pathOf(decode(m[1]));
    if (!linkedFrom.has(to)) linkedFrom.set(to, new Set());
    if (to !== path) linkedFrom.get(to).add(path);
  }
}

const queue = [...listed];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await read(queue.shift()); }));

const titles = new Map(), descriptions = new Map();
for (const [path, p] of pages) {
  if (p.status !== 200) { say(path, `answers ${p.status}`); continue; }
  if (p.h1 !== 1) say(path, `${p.h1} h1 headings`);
  if (!p.title) say(path, "no title");
  else if (p.title.length > 75) say(path, `title is ${p.title.length} characters: ${p.title}`);
  if (!p.description) say(path, "no description");
  else if (p.description.length < 60 || p.description.length > 175) say(path, `description is ${p.description.length} characters`);
  if (pathOf(p.canonical) !== path) say(path, `canonical points to ${p.canonical || "nothing"}`);
  if (titles.has(p.title)) say(path, `same title as ${titles.get(p.title)}`); else titles.set(p.title, path);
  if (descriptions.has(p.description)) say(path, `same description as ${descriptions.get(p.description)}`); else descriptions.set(p.description, path);
  if (p.words < 150) say(path, `only ${p.words} words`);
  if (!linkedFrom.get(path)?.size) say(path, "no other page links here");
  for (const [lang, to] of p.languages) {
    const back = pages.get(to);
    if (!back) say(path, `${lang} version ${to} is not in the sitemap`);
    else if (!back.languages.some(([, u]) => u === path)) say(path, `${to} does not link back as a language version`);
  }
  for (const text of p.schemas) {
    try { const d = JSON.parse(text); if (![d].flat().every((x) => x["@type"])) say(path, "schema without a type"); }
    catch { say(path, "schema is not valid JSON"); }
  }
}

const others = [...linkedFrom.keys()].filter((p) => !pages.has(p));
await Promise.all(others.map(async (p) => {
  const res = await fetch(base + p, { redirect: "manual" });
  if (res.status !== 200) say(p, `link answers ${res.status}, from ${[...linkedFrom.get(p)].slice(0, 3).join(", ")}`);
}));

console.log(`${pages.size} pages read, ${others.length} other links checked.`);
console.log(problems.length ? `${problems.length} problems:\n- ${problems.sort().join("\n- ")}` : "No problems found.");
process.exit(problems.length ? 1 : 0);
