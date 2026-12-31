import { locations } from "@/content/locations";
import { routes } from "@/content/routes";

export type PageLink = { href: string; label: string };

/** Short names for the pages the guides link to. Area and route pages take theirs from their own content. */
const PAGE_LABELS: Record<string, string> = {
  "/airport-car-rental": "Airport car rental",
  "/booking": "Book now",
  "/car-rental-bangladesh": "Car rental in Bangladesh",
  "/car-rental-dhaka": "Car rental in Dhaka",
  "/car-rental-with-driver": "Car rental with driver",
  "/clients": "Our clients",
  "/compare/daily-vs-monthly": "Daily or monthly rental",
  "/compare/noah-vs-hiace": "Noah or Hiace",
  "/compare/sedan-vs-suv": "Sedan or SUV",
  "/contact": "Contact",
  "/corporate-car-rental": "Corporate car rental",
  "/embassy-delegation-transport": "Embassy and delegation transport",
  "/long-term-car-rental": "Long-term car rental",
  "/monthly-car-rental": "Monthly car rental",
  "/self-drive-car-rental": "Self-drive car rental",
  "/pricing": "How pricing works",
  "/services": "All services",
  "/services/event-transport": "Event transport",
  "/services/tourist-transport": "Tourist trips",
  "/services/wedding-car-rental": "Wedding cars",
  "/vehicles": "See the fleet",
  ...Object.fromEntries(locations.map((l) => [`/locations/${l.slug}`, `Car rental in ${l.name}`])),
  ...Object.fromEntries(routes.map((r) => [`/routes/${r.slug}`, r.title.replace(" Car Rental with Driver", "")])),
};

/**
 * Which guide belongs with which pages. It is read both ways: the guide links to the pages, and each page links back to
 * the guide. Without it a guide was reached only from /blog, and Google left most of them unread.
 */
const GUIDES: Record<string, { label: string; pages: string[] }> = {
  "airport-transfer-guide-dhaka": {
    label: "Guide to Dhaka airport transfers",
    pages: ["/airport-car-rental", "/locations/uttara", "/locations/farmgate"],
  },
  "benefits-monthly-car-rental-corporate": {
    label: "Why companies rent by the month",
    pages: ["/monthly-car-rental", "/corporate-car-rental", "/compare/daily-vs-monthly"],
  },
  "best-time-to-travel-dhaka-traffic": {
    label: "Best time to travel in Dhaka traffic",
    pages: ["/car-rental-dhaka", "/locations/mirpur", "/locations/farmgate", "/locations/shahbagh", "/locations/motijheel"],
  },
  "booking-a-car-with-driver-in-dhaka-from-abroad-step-by-step": {
    label: "Book from abroad, step by step",
    pages: ["/car-rental-with-driver", "/airport-car-rental", "/services/tourist-transport"],
  },
  "car-rental-gulshan-banani-baridhara": {
    label: "Cars in Gulshan, Banani and Baridhara",
    pages: ["/locations/gulshan", "/locations/banani", "/locations/baridhara", "/car-rental-dhaka"],
  },
  "car-rental-with-driver-dhaka-guide": {
    label: "Guide to renting with a driver",
    pages: ["/car-rental-with-driver", "/car-rental-dhaka", "/locations/dhanmondi", "/locations/mohammadpur", "/locations/badda"],
  },
  "conference-transport-in-dhaka-a-checklist-for-even": {
    label: "Conference transport checklist",
    pages: ["/services/event-transport", "/embassy-delegation-transport", "/locations/bashundhara"],
  },
  "corporate-car-rental-bangladesh-account-setup": {
    label: "Open a company account",
    pages: ["/corporate-car-rental", "/locations/motijheel", "/locations/mohakhali"],
  },
  "corporate-car-rental-in-dhaka-a-vendor-checklist-f": {
    label: "Vendor checklist for company cars",
    pages: ["/corporate-car-rental", "/long-term-car-rental", "/locations/tejgaon"],
  },
  "dhaka-airport-arrival-meet-your-driver": {
    label: "How to meet your driver at the airport",
    pages: ["/airport-car-rental", "/car-rental-with-driver", "/locations/uttara"],
  },
  "dhaka-to-chattogram-business-trip-by-car": {
    label: "Chattogram business trip by car",
    pages: ["/routes/dhaka-to-chattogram", "/routes/dhaka-to-rangamati", "/routes/dhaka-to-bandarban", "/car-rental-bangladesh"],
  },
  "dhaka-to-coxs-bazar-by-private-car": {
    label: "Cox’s Bazar by private car",
    pages: ["/routes/dhaka-to-coxs-bazar", "/routes/dhaka-to-kuakata", "/routes/dhaka-to-bandarban", "/services/tourist-transport", "/car-rental-bangladesh"],
  },
  "dhaka-to-sylhet-sreemangal-by-car": {
    label: "Sylhet and Sreemangal by car",
    pages: ["/routes/dhaka-to-sylhet", "/routes/dhaka-to-sreemangal", "/services/tourist-transport", "/car-rental-bangladesh"],
  },
  "eid-travel-bangladesh-book-car-early": {
    label: "Eid travel: book your car early",
    pages: ["/car-rental-bangladesh", "/routes/dhaka-to-mymensingh", "/routes/dhaka-to-rajshahi", "/routes/dhaka-to-khulna", "/routes/dhaka-to-barishal", "/routes/dhaka-to-bogura"],
  },
  "embassy-delegation-transport-dhaka-convoy": {
    label: "Plan cars for a delegation",
    pages: ["/embassy-delegation-transport", "/locations/baridhara", "/locations/gulshan"],
  },
  "executive-car-with-driver-dhaka-board-members-vips": {
    label: "Cars for board members and VIPs",
    pages: ["/corporate-car-rental", "/embassy-delegation-transport", "/locations/gulshan"],
  },
  "factory-visits-from-dhaka-car-and-driver-tips-for": {
    label: "Tips for factory visits",
    pages: ["/corporate-car-rental", "/car-rental-with-driver", "/locations/tejgaon"],
  },
  "hiring-a-car-with-driver-in-dhaka-during-monsoon-w": {
    label: "Hiring a car in the monsoon",
    pages: ["/car-rental-with-driver", "/locations/mohammadpur", "/locations/mirpur"],
  },
  "luxury-vehicle-rental-guide": {
    label: "Guide to luxury cars",
    pages: ["/services/wedding-car-rental", "/embassy-delegation-transport", "/compare/sedan-vs-suv"],
  },
  "microbus-coach-rental-staff-weddings-events-dhaka": {
    label: "Microbus and coach hire for groups",
    pages: ["/services/wedding-car-rental", "/services/event-transport", "/corporate-car-rental", "/compare/noah-vs-hiace"],
  },
  "monthly-car-and-driver-for-expats-dhaka": {
    label: "Monthly car and driver for expats",
    pages: ["/monthly-car-rental", "/long-term-car-rental", "/locations/banani", "/compare/daily-vs-monthly"],
  },
  "old-dhaka-day-trip-with-a-car-and-driver-planning": {
    label: "Plan an Old Dhaka day trip",
    pages: ["/locations/old-dhaka", "/locations/shahbagh", "/services/tourist-transport"],
  },
  "safe-car-rental-with-driver-dhaka-checklist": {
    label: "Safety checklist before you rent",
    pages: ["/car-rental-with-driver", "/car-rental-dhaka", "/self-drive-car-rental", "/locations/dhanmondi"],
  },
  "sedan-vs-suv-vs-microbus-choosing-rental": {
    label: "Sedan, SUV or microbus?",
    pages: ["/compare/sedan-vs-suv", "/compare/noah-vs-hiace", "/car-rental-dhaka"],
  },
  "self-drive-vs-chauffeur-driven-bangladesh": {
    label: "Self-drive or with a driver?",
    pages: ["/self-drive-car-rental", "/car-rental-with-driver", "/car-rental-bangladesh"],
  },
  "staff-transport-for-companies-in-dhaka-what-to-put": {
    label: "What to put in a staff transport brief",
    pages: ["/corporate-car-rental", "/long-term-car-rental", "/locations/mohakhali"],
  },
  "trade-show-iccb-dhaka-car-with-driver": {
    label: "Cars for trade shows at ICCB",
    pages: ["/services/event-transport", "/locations/bashundhara", "/locations/badda"],
  },
};

/** Guides that belong with a page. Take a guide out of the list above when its post is taken down in Renta. */
export function guidesFor(path: string): PageLink[] {
  return Object.entries(GUIDES)
    .filter(([, g]) => g.pages.includes(path))
    .map(([slug, g]) => ({ href: `/blog/${slug}`, label: g.label }));
}

/** A short, readable name for a page, for link pills that have to fit a phone. */
export function pageLabel(href: string): string {
  return PAGE_LABELS[href] ?? href.replace(/^\//, "").replace(/-/g, " ");
}

/** The pages a guide belongs with, for the links under the article. */
export function pagesForGuide(slug: string): PageLink[] {
  return (GUIDES[slug]?.pages ?? []).map((href) => ({ href, label: pageLabel(href) }));
}

/** Google cuts a title at about 60 characters, and " | Jinia Enterprise" takes 19 of them. */
const TITLE_ROOM = 56;

/** Short titles for search results and shared links. The full title from Renta stays as the headline of the page. */
const SEARCH_TITLES: Record<string, string> = {
  "benefits-monthly-car-rental-corporate": "Monthly Car Rental: 5 Company Benefits",
  "best-time-to-travel-dhaka-traffic": "Best Time to Travel in Dhaka Traffic",
  "booking-a-car-with-driver-in-dhaka-from-abroad-step-by-step": "Book a Dhaka Car with Driver from Abroad",
  "car-rental-with-driver-dhaka-guide": "Car with Driver in Dhaka: Visitor Guide",
  "conference-transport-in-dhaka-a-checklist-for-even": "Conference Transport in Dhaka: Checklist",
  "corporate-car-rental-bangladesh-account-setup": "Set Up a Corporate Car Rental Account",
  "corporate-car-rental-in-dhaka-a-vendor-checklist-f": "Corporate Car Rental: Vendor Checklist",
  "dhaka-to-coxs-bazar-by-private-car": "Dhaka to Cox's Bazar by Car: Route, Stops",
  "dhaka-to-sylhet-sreemangal-by-car": "Dhaka to Sylhet and Sreemangal by Car",
  "eid-travel-bangladesh-book-car-early": "Eid Travel in Bangladesh: Book Car Early",
  "embassy-delegation-transport-dhaka-convoy": "Embassy Convoy Planning in Dhaka",
  "executive-car-with-driver-dhaka-board-members-vips": "Executive Car with Driver for VIPs, Dhaka",
  "factory-visits-from-dhaka-car-and-driver-tips-for": "Factory Visits from Dhaka: Car Tips",
  "hiring-a-car-with-driver-in-dhaka-during-monsoon-w": "Hiring a Car in Dhaka During Monsoon",
  "luxury-vehicle-rental-guide": "Luxury Car Rental: When to Go Premium",
  "microbus-coach-rental-staff-weddings-events-dhaka": "Microbus and Coach Rental for Groups",
  "monthly-car-and-driver-for-expats-dhaka": "Monthly Car and Driver for Dhaka Expats",
  "safe-car-rental-with-driver-dhaka-checklist": "Is Renting a Car in Dhaka Safe? Checklist",
  "self-drive-vs-chauffeur-driven-bangladesh": "Self-Drive or with Driver in Bangladesh?",
  "staff-transport-for-companies-in-dhaka-what-to-put": "Staff Transport in Dhaka: SLA Checklist",
  "trade-show-iccb-dhaka-car-with-driver": "ICCB Dhaka Trade Shows: Car with Driver",
};

/** The short title is used only while the one in Renta is too long, so a title shortened there wins. */
export function searchTitle(post: { slug: string; title: string }): string {
  return post.title.length > TITLE_ROOM ? (SEARCH_TITLES[post.slug] ?? post.title) : post.title;
}
