/**
 * Renta Online Store client (F-244). One file, no dependencies, works in Node 18+, edge runtimes and browsers.
 *
 *   const store = createStore({ key: process.env.RENTA_STORE_KEY!, baseUrl: 'https://api.renta.example/api/store/v1' })
 *   const site = await store.site()
 *   const page = await store.page('/locations/gulshan')
 *
 * Reads use the API's ETags (a 304 costs nothing), so a server can call them on every request; pass `fetchOptions`
 * (for Next.js `{ next: { revalidate: 300, tags: ['store'] } }`) to let the framework cache too. A publishable key may be
 * used in the browser; a secret key (writing posts) must stay on the server.
 */

// ---- shapes (what the API returns)

export type Seo = {
  title: string
  description: string | null
  canonical: string | null
  robots: string
  og: { title: string; description: string | null; image: string | null; url: string | null }
  twitter_card: string
  keywords: string[]
}

export type JsonLd = Record<string, unknown>

export type Site = {
  id: string
  name: string
  status: 'draft' | 'live' | 'paused'
  base_url: string | null
  default_locale: string
  locales: string[]
  timezone: string
  currency: string | null
  identity: Record<string, unknown> & { brand_name?: string; phone?: string; whatsapp?: string; email?: string; address?: Record<string, string | null> }
  brand: { logo_url?: string | null; logo_dark_url?: string | null; favicon_url?: string | null; social_image_url?: string | null; primary_color?: string | null; accent_color?: string | null }
  seo: {
    title_template: string
    default_title: string
    default_description: string | null
    default_og_image: string | null
    twitter_handle: string | null
    index_site: boolean
    verification: Partial<Record<'google' | 'bing' | 'yandex' | 'pinterest' | 'facebook' | 'baidu', string>>
    indexnow_key: string | null
  }
  schema: JsonLd
  tracking: Record<string, string | boolean | number | null> & { first_party_events: boolean }
  features: Record<'blog' | 'booking' | 'quote' | 'inquiry' | 'vehicles' | 'search', boolean>
  version: number
  updated_at: string | null
}

export type EntryCard = {
  id: string
  kind: 'page' | 'post'
  template: string
  locale: string
  slug: string
  path: string
  title: string
  summary: string | null
  cover: { url: string; alt: string | null } | null
  tags: string[]
  category: string | null
  author: string | null
  published_at: string | null
  updated_at: string | null
}

export type Entry = EntryCard & {
  body: string | null
  body_format: 'markdown' | 'html'
  fields: Record<string, unknown>
  blocks: Record<string, unknown>[]
  faqs: { q: string; a: string }[]
  data: Record<string, unknown>
  related: EntryCard[]
  translations: { locale: string; slug: string; path: string; url: string | null }[]
  seo: Seo
  schema: JsonLd
  reading_minutes: number | null
}

export type Paged<T> = { items: T[]; page: number; per_page: number; total: number; pages: number }

export type Item = { id: string; collection: string; title: string; subtitle: string | null; body: string | null; image: { url: string; alt: string | null } | null; link_url: string | null; rating: number | null; data: Record<string, unknown>; sort: number }

export type MenuLink = { label: string; url: string; target?: string | null; children?: MenuLink[] }

export type Vehicle = {
  id: string
  slug: string
  path: string
  locale: string
  title: string
  summary: string | null
  specs: Record<string, unknown>
  images: { url: string; alt: string | null }[]
  price_from: number | null
  price_unit: string | null
  currency: string | null
  card_id?: string | null
  /** the whole description (markdown) */
  body: string | null
}

export type VehicleDetail = Vehicle & { faqs: { q: string; a: string }[]; seo: Seo; schema: JsonLd }

export type SitemapUrl = {
  kind: 'page' | 'post' | 'vehicle' | 'index'
  locale: string
  path: string
  loc: string | null
  lastmod: string | null
  changefreq: string
  priority: number
  alternates: { hreflang: string; path: string; href: string | null }[]
  images: { loc: string; title?: string }[]
}

export type Redirect = { from: string; to: string | null; code: 301 | 302 | 307 | 308 | 410 }
export type RedirectHit = { from: string; to: string | null; url: string | null; code: Redirect['code'] }

export type LeadInput = {
  type?: 'inquiry' | 'quote' | 'booking' | 'callback'
  name?: string
  phone?: string
  email?: string
  organisation?: string
  message?: string
  listing?: string
  locale?: string
  fields?: Record<string, string | number | boolean | string[] | null>
  attribution?: Attribution
  /** the honeypot: leave empty (a bot that fills it is answered and nothing is kept) */
  website?: string
}

/** A place: one of the company's places, a typed address, or a point (or a plain string, taken as typed). */
export type BookingPlace = string | { place_id?: string; text?: string; lat?: number; lng?: number; accuracy?: number }

export type BookingConfig = {
  trips: { id: string; kind: 'package' | 'route' | 'custom'; name: string; subtitle: string | null; icon: string | null; needs_drop_off: boolean; multi_day: boolean }[]
  cars: { id: string; name: string; seats: number; bags: number | null; features: string[]; image_url?: string | null; listings: string[] }[]
  places: { id: string; name: string; kind: string; address: string | null }[]
  currency: { code: string; symbol?: string; decimals?: number }
  today: string
  language: string
  show_estimate: boolean
  disclaimer: string
}

export type BookingEstimate = { available: boolean; reason?: string | null; amount?: number; amount_to?: number | null; currency?: unknown } & Record<string, unknown>

/** A booking request, natively: it lands in the office's inbox as a booking request, confirmed into a booking in one step. */
export type BookingInput = {
  name: string
  phone: string
  email?: string
  start_date: string
  end_date?: string | null
  start_time?: string | null
  /** the company's trip, or the website's own name for it (an unknown name becomes "Something else" by that name) */
  trip_id?: string
  trip_name?: string
  /** the company's car, the listing the visitor chose, or a car's name */
  car_id?: string
  listing?: string
  car_name?: string
  pickup?: BookingPlace | null
  drop_off?: BookingPlace | null
  passengers?: number | null
  vehicles?: number | null
  luggage?: number | null
  flight_no?: string | null
  child_seats?: number | null
  name_board?: boolean | null
  notes?: string | null
  locale?: string
  fields?: Record<string, string | number | boolean | string[] | null>
  attribution?: Attribution
  website?: string
}

export type Attribution = {
  visitor_id?: string
  session_id?: string
  page?: string
  landing_page?: string
  referrer?: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  gclid?: string
  fbclid?: string
  msclkid?: string
  ttclid?: string
  first_touch?: { referrer?: string; landing_page?: string; utm_source?: string; utm_medium?: string; utm_campaign?: string; at?: string }
}

export type StorePlacement = 'blog_index' | 'home' | 'related' | 'sidebar' | 'search' | 'category' | 'tag' | 'newsletter' | 'other'

export type StoreEvent = {
  /** `impression`, `read`, `share` and `cta_click` are blog events (F-249); with `entry` the others belong to a post too */
  type: 'page_view' | 'click' | 'call_click' | 'whatsapp_click' | 'email_click' | 'form_start' | 'form_submit' | 'search' | 'scroll' | 'outbound' | 'download' | 'custom'
    | 'impression' | 'read' | 'share' | 'cta_click'
  path?: string
  /** a custom event's name, a share's channel (facebook, x, whatsapp, linkedin, telegram, email, copy, native, other), a call to action's label */
  name?: string
  /** read: engaged seconds so far (cumulative); scroll with `entry`: 25, 50, 75 or 90 */
  value?: number
  /** the post this event is about: its slug (with `locale`) or uuid */
  entry?: string
  /** where a post's card was shown (impression, click) */
  placement?: StorePlacement
  /** a retried event is kept once when it carries the same id (6 to 64 characters) */
  event_id?: string
  props?: Record<string, string | number | boolean | null>
  occurred_at?: string
} & Omit<Attribution, 'first_touch'>

// ---- client

export type StoreOptions = {
  /** a publishable key (pk_…) for reads, leads and events; a secret key (sk_…) also writes posts */
  key?: string
  /** the store API, ending in /api/store/v1 */
  baseUrl: string
  /** the site's own host when no key is given (a verified domain finds the site) */
  host?: string
  /** extra options for every fetch (Next.js: { next: { revalidate: 300, tags: ['store'] } }) */
  fetchOptions?: RequestInit & Record<string, unknown>
  fetch?: typeof fetch
}

/** Headers naming the visitor, honoured only with a secret key (the site's own server forwarding a form). */
export function visitorHeaders(visitor?: { ip?: string | null; userAgent?: string | null; country?: string | null }): Record<string, string> {
  const h: Record<string, string> = {}
  if (visitor?.ip) h['X-Store-Visitor-Ip'] = visitor.ip
  if (visitor?.userAgent) h['X-Store-Visitor-Agent'] = visitor.userAgent.slice(0, 500)
  if (visitor?.country) h['X-Store-Visitor-Country'] = visitor.country
  return h
}

export class StoreError extends Error {
  status: number
  body: unknown
  constructor(status: number, message: string, body?: unknown) {
    super(message)
    this.status = status
    this.body = body
  }
}

export function createStore(options: StoreOptions) {
  const base = options.baseUrl.replace(/\/+$/, '')
  const doFetch = options.fetch ?? fetch
  const etags = new Map<string, { etag: string; body: unknown }>()
  const headers = (extra: Record<string, string> = {}): Record<string, string> => ({
    Accept: 'application/json',
    ...(options.key ? { 'X-Store-Key': options.key } : {}),
    ...(options.host ? { 'X-Store-Host': options.host } : {}),
    ...extra
  })
  const qs = (q: Record<string, string | number | undefined | null>) => {
    const p = new URLSearchParams()
    for (const [k, v] of Object.entries(q)) if (v !== undefined && v !== null && v !== '') p.set(k, String(v))
    const s = p.toString()
    return s ? `?${s}` : ''
  }

  /** A JSON read; null on 404. Keeps the last body per address and asks with If-None-Match. */
  async function get<T>(path: string, init: RequestInit = {}): Promise<T | null> {
    const url = base + path
    const known = etags.get(url)
    const res = await doFetch(url, { ...options.fetchOptions, ...init, headers: headers(known ? { 'If-None-Match': known.etag } : {}) })
    if (res.status === 304 && known) return known.body as T
    if (res.status === 404) return null
    if (!res.ok) throw new StoreError(res.status, `Store API ${res.status} for ${path}`, await res.text().catch(() => undefined))
    const body = ((await res.json()) as { data: T }).data
    const etag = res.headers.get('ETag')
    if (etag) etags.set(url, { etag, body })
    return body
  }
  async function text(path: string): Promise<{ body: string; type: string } | null> {
    const res = await doFetch(base + path, { ...options.fetchOptions, headers: headers({ Accept: '*/*' }) })
    if (res.status === 404) return null
    if (!res.ok) throw new StoreError(res.status, `Store API ${res.status} for ${path}`)
    return { body: await res.text(), type: res.headers.get('Content-Type') ?? 'text/plain; charset=UTF-8' }
  }
  async function post<T>(path: string, body: unknown, init: RequestInit = {}): Promise<{ status: number; data: T }> {
    const res = await doFetch(base + path, { ...init, method: 'POST', headers: headers({ 'Content-Type': 'application/json', ...((init.headers as Record<string, string>) ?? {}) }), body: JSON.stringify(body) })
    const json = (await res.json().catch(() => ({}))) as { data?: T; message?: string }
    if (!res.ok) throw new StoreError(res.status, json.message ?? `Store API ${res.status} for ${path}`, json)
    return { status: res.status, data: json.data as T }
  }

  return {
    site: () => get<Site>('/site') as Promise<Site>,
    pages: (q: { locale?: string; template?: string; category?: string; tag?: string; page?: number; per_page?: number } = {}) => get<Paged<EntryCard>>('/pages' + qs(q)) as Promise<Paged<EntryCard>>,
    /** One page by address ("/" is home). Null when nothing is published there. */
    page: (path: string, locale?: string) => get<Entry>('/page' + qs({ path, locale })),
    posts: (q: { locale?: string; category?: string; tag?: string; page?: number; per_page?: number } = {}) => get<Paged<EntryCard>>('/posts' + qs(q)) as Promise<Paged<EntryCard>>,
    post: (slug: string, locale?: string) => get<Entry>(`/posts/${encodeURIComponent(slug)}` + qs({ locale })),
    items: async (collection?: string, locale?: string) => ((await get<{ items: Item[] }>('/items' + qs({ collection, locale }))) ?? { items: [] }).items,
    menus: async (locale?: string) => ((await get<{ menus: Record<string, MenuLink[]> }>('/menus' + qs({ locale }))) ?? { menus: {} }).menus,
    vehicles: async (locale?: string) => ((await get<{ items: Vehicle[] }>('/vehicles' + qs({ locale }))) ?? { items: [] }).items,
    vehicle: (slug: string, locale?: string) => get<VehicleDetail>(`/vehicles/${encodeURIComponent(slug)}` + qs({ locale })),

    // SEO feeds: pass these straight through at /sitemap.xml, /robots.txt, /llms.txt
    sitemap: async () => (await get<{ base_url: string | null; urls: SitemapUrl[] }>('/sitemap')) ?? { base_url: null, urls: [] },
    sitemapXml: () => text('/sitemap.xml'),
    robotsTxt: () => text('/robots.txt'),
    llmsTxt: () => text('/llms.txt'),
    schema: () => get<JsonLd>('/schema'),
    indexNowKey: async () => (await text('/indexnow-key'))?.body ?? null,
    redirects: async () => ((await get<{ rules: Redirect[] }>('/redirects')) ?? { rules: [] }).rules,
    /** Where an address goes (counted as a hit), or null. */
    redirect: (path: string) => get<RedirectHit>('/redirect' + qs({ path }), { cache: 'no-store' }),
    /** Report a 404; answers the redirect when one covers it. */
    notFound: async (path: string, referrer?: string) => (await post<{ redirect: RedirectHit | null }>('/not-found', { path, referrer })).data.redirect,

    // what visitors send
    /** `visitor`: on your own server with a secret key, the visitor's address and browser, so limits and traces follow them. */
    lead: async (input: LeadInput, visitor?: { ip?: string | null; userAgent?: string | null; country?: string | null }) =>
      (await post<{ reference: string }>('/leads', input, { headers: visitorHeaders(visitor) })).data,
    /** What the booking form can offer: trips, cars (with the listings showing them), places, currency, today. */
    bookingConfig: (locale?: string) => get<BookingConfig>('/booking' + qs({ locale }), { cache: 'no-store' }) as Promise<BookingConfig>,
    /** A rate-card estimate, never a promise. */
    estimate: async (input: Pick<BookingInput, 'trip_id' | 'trip_name' | 'car_id' | 'listing' | 'car_name' | 'start_date' | 'end_date' | 'vehicles' | 'passengers' | 'locale'>) =>
      (await post<{ estimate: BookingEstimate; cars: unknown[] }>('/booking/estimate', input)).data,
    /** Book natively: a booking request in the inbox, kept as a website lead with the visit's trace. */
    book: async (input: BookingInput, visitor?: { ip?: string | null; userAgent?: string | null; country?: string | null }) =>
      (await post<{ reference: string; estimate: BookingEstimate | null; whatsapp_url: string | null }>('/bookings', input, { headers: visitorHeaders(visitor) })).data,
    /** Email sign-up for the site's news (the site must have sign-ups on in Renta). `pending` means the visitor must press the link we email. */
    subscribe: async (input: { email: string; name?: string; locale?: string; page?: string }) =>
      (await post<{ status: 'pending' | 'subscribed' }>('/subscribe', input)).data,
    events: async (events: StoreEvent[]) => {
      await post('/events', { events })
    },
    /** Secret key only: write a post (a blog robot, the site's own server). */
    createPost: async (input: Record<string, unknown> & { title: string; publish?: boolean; publish_at?: string }) => (await post<Entry>('/posts', input)).data
  }
}

export type Store = ReturnType<typeof createStore>

// ---- in the browser: who the visitor is, how they came, and what they do

const VISITOR = 'rs_vid'
const SESSION = 'rs_sid'
const FIRST = 'rs_first'
const LAST = 'rs_last'
const SESSION_MINUTES = 30
const CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'msclkid', 'ttclid'] as const

const id = (prefix: string) => prefix + Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
const read = (k: string, store: Storage | undefined): string | null => {
  try {
    return store?.getItem(k) ?? null
  } catch {
    return null
  }
}
const write = (k: string, v: string, store: Storage | undefined) => {
  try {
    store?.setItem(k, v)
  } catch {
    /* private mode: the visit is still counted, just not linked */
  }
}

/**
 * The visit's attribution: ids, the page, the first and the latest touch (referrer, landing page, campaign, click ids).
 * Call once per page in the browser; send it with every lead so the office sees how the person came.
 */
export function attribution(): Attribution {
  if (typeof window === 'undefined') return {}
  const ls = window.localStorage
  const ss = window.sessionStorage
  const now = Date.now()
  let visitor = read(VISITOR, ls)
  if (!visitor) {
    visitor = id('v_')
    write(VISITOR, visitor, ls)
  }
  const [sid, seen] = (read(SESSION, ls) ?? '').split('|')
  const session = sid && now - Number(seen) < SESSION_MINUTES * 60000 ? sid : id('s_')
  write(SESSION, `${session}|${now}`, ls)

  const url = new URL(window.location.href)
  const campaign: Record<string, string> = {}
  for (const k of CAMPAIGN_KEYS) {
    const v = url.searchParams.get(k)
    if (v) campaign[k] = v
  }
  const external = document.referrer && new URL(document.referrer).host !== window.location.host ? document.referrer : ''
  const touch = { referrer: external || undefined, landing_page: url.pathname, ...campaign, at: new Date(now).toISOString() }
  if (!read(FIRST, ls)) write(FIRST, JSON.stringify(touch), ls)
  // the latest touch changes when a new visit starts, new campaign tags arrive, or a different site sent the visitor; moving
  // between the pages of a single-page site (the browser's referrer never changes, the address has no tags) keeps it
  const stored = JSON.parse(read(LAST, ss) ?? 'null') as Record<string, string> | null
  if (!stored || session !== sid || Object.keys(campaign).length || (external && external !== stored.referrer)) write(LAST, JSON.stringify(touch), ss)
  const last = JSON.parse(read(LAST, ss) ?? '{}') as Record<string, string>
  const first = JSON.parse(read(FIRST, ls) ?? '{}') as Attribution['first_touch']
  return { visitor_id: visitor, session_id: session, page: url.pathname, ...last, landing_page: last.landing_page ?? url.pathname, first_touch: first }
}

/**
 * A small first-party tracker: page views, taps on phone / WhatsApp / email links, outbound links, downloads, forms
 * started and sent, reading to the end. Events go in batches with sendBeacon (never slowing a page). The key must be
 * a publishable key. Returns `track` for custom events and `pageview` for single-page navigation.
 */
export function startTracking(options: { key: string; baseUrl: string; /** false: the page sends its own view (post pages send it with `entry`) */ autoPageview?: boolean }) {
  if (typeof window === 'undefined') return { track: () => undefined, pageview: (_extra?: Partial<StoreEvent>) => undefined }
  const url = `${options.baseUrl.replace(/\/+$/, '')}/events?key=${encodeURIComponent(options.key)}`
  const queue: StoreEvent[] = []
  let timer: ReturnType<typeof setTimeout> | undefined
  const flush = () => {
    if (!queue.length) return
    const body = JSON.stringify({ events: queue.splice(0, 50) })
    if (!navigator.sendBeacon?.(url, body)) void fetch(url, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(() => undefined)
  }
  const track = (e: StoreEvent) => {
    const a = attribution()
    delete a.first_touch
    queue.push({ ...a, path: window.location.pathname, occurred_at: new Date().toISOString(), ...e })
    clearTimeout(timer)
    timer = setTimeout(flush, 2000)
  }
  // one page view per page: the same page asked for twice within a second (a framework re-running its effect) counts once, and
  // reading to the end is counted again on each new page of a single-page site
  let read90 = false
  let lastView = { path: '', at: 0 }
  const pageview = (extra: Partial<StoreEvent> = {}) => {
    const now = Date.now()
    if (window.location.pathname === lastView.path && now - lastView.at < 1000) return
    lastView = { path: window.location.pathname, at: now }
    read90 = false
    track({ type: 'page_view', ...extra } as StoreEvent)
  }

  document.addEventListener('click', (ev) => {
    const a = (ev.target as Element | null)?.closest?.('a')
    if (!a) return
    const href = a.getAttribute('href') ?? ''
    if (href.startsWith('tel:')) track({ type: 'call_click', name: href.slice(4) })
    else if (href.includes('wa.me') || href.includes('whatsapp')) track({ type: 'whatsapp_click', name: href })
    else if (href.startsWith('mailto:')) track({ type: 'email_click', name: href.slice(7) })
    else if (/\.(pdf|docx?|xlsx?|zip)$/i.test(href)) track({ type: 'download', name: href })
    else if (/^https?:/i.test(href) && new URL(href).host !== window.location.host) track({ type: 'outbound', name: href })
  })
  const started = new WeakSet<HTMLFormElement>()
  document.addEventListener('focusin', (ev) => {
    const form = (ev.target as Element | null)?.closest?.('form')
    if (form && !started.has(form)) {
      started.add(form)
      track({ type: 'form_start', name: form.getAttribute('name') ?? form.id ?? undefined })
    }
  })
  window.addEventListener('scroll', () => {
    if (read90) return
    const h = document.documentElement
    if ((h.scrollTop + window.innerHeight) / h.scrollHeight > 0.9) {
      read90 = true
      track({ type: 'scroll', value: 90 })
    }
  }, { passive: true })
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && flush())
  window.addEventListener('pagehide', flush)
  if (options.autoPageview !== false) pageview()

  return { track, pageview }
}

// ---- helpers for any framework

/** <meta> data from a page's resolved SEO, the site's verification tags and the page's languages. */
export function metaTags(site: Site, seo: Seo, translations: Entry['translations'] = []) {
  const v = site.seo.verification
  return {
    title: seo.title,
    description: seo.description ?? undefined,
    canonical: seo.canonical ?? undefined,
    robots: seo.robots,
    openGraph: { title: seo.og.title, description: seo.og.description ?? undefined, url: seo.og.url ?? undefined, images: seo.og.image ? [seo.og.image] : [], siteName: site.identity.brand_name ?? site.name },
    twitter: { card: seo.twitter_card, site: site.seo.twitter_handle ?? undefined },
    keywords: seo.keywords,
    languages: Object.fromEntries(translations.filter((t) => t.url).map((t) => [t.locale, t.url as string])),
    verification: {
      google: v.google, bing: v.bing, yandex: v.yandex, pinterest: v.pinterest, facebook: v.facebook, baidu: v.baidu
    }
  }
}

/** Where a request should go, from the redirect rules (for edge middleware). Exact rules win over prefixes; longest prefix first. */
export function matchRedirect(rules: Redirect[], path: string): Redirect | null {
  const clean = (path.replace(/[?#].*$/, '').replace(/\/+$/, '') || '/').replace(/\/+/g, '/')
  const exact = rules.find((r) => !r.from.endsWith('/*') && r.from === clean)
  if (exact) return exact
  const prefix = rules
    .filter((r) => r.from.endsWith('/*'))
    .map((r) => ({ r, base: r.from.slice(0, -2) }))
    .filter(({ base }) => clean === base || clean.startsWith(base + '/'))
    .sort((a, b) => b.base.length - a.base.length)[0]
  if (!prefix) return null
  const rest = clean.slice(prefix.base.length).replace(/^\//, '')
  return { ...prefix.r, to: prefix.r.to && prefix.r.to.endsWith('*') ? prefix.r.to.slice(0, -1) + rest : prefix.r.to }
}

/** Checks a webhook's `X-Renta-Signature` (sha256=HMAC of the raw body) with the webhook's secret. */
export async function verifyWebhook(rawBody: string, signature: string | null, secret: string): Promise<boolean> {
  if (!signature?.startsWith('sha256=')) return false
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const mac = Array.from(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(rawBody)))).map((b) => b.toString(16).padStart(2, '0')).join('')
  const want = signature.slice(7)
  if (want.length !== mac.length) return false
  let diff = 0
  for (let i = 0; i < mac.length; i++) diff |= mac.charCodeAt(i) ^ want.charCodeAt(i)
  return diff === 0
}

// ---- blog insights (F-249): what readers do with a post

type Track = (e: StoreEvent) => void

/**
 * On a post's page: the depth reached (25, 50, 75, 90) and the seconds actually read (only while the tab is visible).
 * Call once per post page (in a client component's effect) and run the returned function when the page is left.
 * `track` and `pageview` are the ones `startTracking` returned. The post's view is the page view that carries the post:
 * start tracking with `autoPageview: false` and call `pageview({ entry: slug, locale })` on a post page (a plain
 * `pageview()` on every other page), so a view is never counted twice.
 */
export function watchPost(track: Track, entry: string, options: { locale?: string } = {}): () => void {
  if (typeof window === 'undefined') return () => undefined
  const base = { entry, ...(options.locale ? { locale: options.locale } : {}) }
  const reached = new Set<number>()
  const onScroll = () => {
    const h = document.documentElement
    const depth = ((h.scrollTop + window.innerHeight) / Math.max(1, h.scrollHeight)) * 100
    for (const d of [25, 50, 75, 90]) {
      if (depth >= d && !reached.has(d)) {
        reached.add(d)
        track({ type: 'scroll', value: d, ...base })
      }
    }
  }
  let seconds = 0
  let sent = 0
  const sendRead = () => {
    if (seconds > sent) {
      sent = seconds
      track({ type: 'read', value: seconds, ...base })
    }
  }
  const timer = setInterval(() => {
    if (document.visibilityState === 'visible') seconds += 1
    if (seconds === 10 || seconds === 30 || (seconds >= 60 && seconds % 60 === 0)) sendRead()
  }, 1000)
  const onHide = () => document.visibilityState === 'hidden' && sendRead()
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('visibilitychange', onHide)
  window.addEventListener('pagehide', sendRead)
  onScroll()

  return () => {
    clearInterval(timer)
    window.removeEventListener('scroll', onScroll)
    document.removeEventListener('visibilitychange', onHide)
    window.removeEventListener('pagehide', sendRead)
    sendRead()
  }
}

/**
 * Post cards in a list: an impression when a card has been at least half on screen for a second, and a click when it is
 * tapped. Mark every card (or its link) with `data-renta-post="<slug>"`. Run the returned function to stop.
 *   const stop = watchCards(track, 'blog_index')
 */
export function watchCards(track: Track, placement: StorePlacement, root: ParentNode = document): () => void {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return () => undefined
  const timers = new Map<Element, ReturnType<typeof setTimeout>>()
  const seen = new WeakSet<Element>()
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const slug = (e.target as HTMLElement).dataset.rentaPost
      if (!slug || seen.has(e.target)) continue
      if (e.isIntersecting) {
        timers.set(e.target, setTimeout(() => {
          seen.add(e.target)
          io.unobserve(e.target)
          track({ type: 'impression', entry: slug, placement })
        }, 1000))
      } else {
        clearTimeout(timers.get(e.target))
        timers.delete(e.target)
      }
    }
  }, { threshold: 0.5 })
  root.querySelectorAll('[data-renta-post]').forEach((el) => io.observe(el))
  const onClick = (ev: Event) => {
    const card = (ev.target as Element | null)?.closest?.('[data-renta-post]') as HTMLElement | null
    if (card?.dataset.rentaPost && root.contains(card)) track({ type: 'click', entry: card.dataset.rentaPost, placement })
  }
  root.addEventListener('click', onClick)

  return () => {
    io.disconnect()
    timers.forEach((t) => clearTimeout(t))
    root.removeEventListener('click', onClick)
  }
}

/** A share button: `trackShare(track, 'airport-guide', 'whatsapp')`. */
export const trackShare = (track: Track, entry: string, channel: NonNullable<StoreEvent['name']>) => track({ type: 'share', entry, name: channel })

/** A call-to-action button inside a post: `trackCta(track, 'airport-guide', 'Book a transfer')`. */
export const trackCta = (track: Track, entry: string, label: string) => track({ type: 'cta_click', entry, name: label })
