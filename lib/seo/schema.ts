import {
  businessIdentity,
  getFormattedAddress,
  getMapHref,
} from "@/lib/business/identity";
import { getCanonicalUrl, SITE_URL } from "@/lib/seo/canonical";
import type { RateSpan } from "@/lib/vehicles/rates";

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function getLocalBusinessSchema() {
  const { address, geo } = businessIdentity;

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AutoRental"],
    "@id": `${SITE_URL}/#business`,
    name: businessIdentity.brandName,
    legalName: businessIdentity.legalName,
    alternateName: businessIdentity.banglaName,
    description: businessIdentity.description,
    url: SITE_URL,
    telephone: businessIdentity.phone,
    email: businessIdentity.email,
    image: `${SITE_URL}${businessIdentity.logoPath}`,
    logo: `${SITE_URL}${businessIdentity.logoPath}`,
    priceRange: businessIdentity.priceRange,
    currenciesAccepted: "BDT",
    paymentAccepted: businessIdentity.paymentMethods.join(", "),
    foundingDate: String(businessIdentity.foundingYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    geo: geo
      ? {
          "@type": "GeoCoordinates",
          latitude: geo.latitude,
          longitude: geo.longitude,
        }
      : undefined,
    areaServed: businessIdentity.serviceAreas.map((name) => ({
      "@type": "Place",
      name,
    })),
    hasMap: getMapHref(),
    knowsLanguage: ["en", "bn"],
    sameAs: businessIdentity.sameAs,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "22:00",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: businessIdentity.phone,
        contactType: "customer service",
        areaServed: "BD",
        availableLanguage: ["en", "bn"],
      },
      {
        "@type": "ContactPoint",
        name: "WhatsApp",
        url: `https://wa.me/${businessIdentity.whatsapp}`,
        telephone: businessIdentity.phone,
        contactType: "reservations",
        areaServed: "BD",
        availableLanguage: ["en", "bn"],
      },
    ],
    // Where a person or an assistant can ask for a car.
    potentialAction: {
      "@type": "ReserveAction",
      name: "Request a car with driver",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/booking?date={date}&from={from}&to={to}&people={people}`,
        actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"],
      },
      result: { "@type": "RentalCarReservation", name: "Car with driver" },
    },
  };
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

export function getServiceSchema({
  name,
  description,
  path,
  serviceType,
  areaServed = "Dhaka",
  rates,
}: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
  areaServed?: string | string[];
  /** Published day rates. Only passed when the same rates are on the page. */
  rates?: RateSpan | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: serviceType ?? name,
    url: getCanonicalUrl(path),
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: businessIdentity.brandName,
      telephone: businessIdentity.phone,
      address: getFormattedAddress(),
    },
    areaServed: [areaServed].flat().map((name) => ({ "@type": "City", name })),
    offers: rates
      ? {
          "@type": "AggregateOffer",
          priceCurrency: "BDT",
          lowPrice: rates.low,
          highPrice: rates.high,
          offerCount: rates.count,
          url: getCanonicalUrl(path),
        }
      : undefined,
  };
}

/**
 * A chauffeur-driven car for hire, as a schema.org Car. Every fact the page
 * shows (seats, engine, transmission, fuel, colour, model year) is repeated
 * here so crawlers and answer engines can read it without the drawer. The
 * offer is only included when a day rate is set, so no price is ever invented.
 */
export function getVehicleSchema({
  name,
  description,
  path,
  image,
  seats,
  category,
  price,
  modelYear,
  fuelType,
  transmission,
  engineCc,
  colour,
}: {
  name: string;
  description: string;
  path: string;
  image?: string | null;
  seats?: number;
  category?: string;
  price?: number | null;
  modelYear?: number | null;
  fuelType?: string | null;
  transmission?: string | null;
  engineCc?: number | null;
  colour?: string | null;
}) {
  const url = getCanonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Car",
    name: `${name} with driver`,
    description,
    url,
    image: image
      ? image.startsWith("http")
        ? image
        : `${SITE_URL}${image}`
      : undefined,
    brand: {
      "@type": "Brand",
      name: name.split(" ")[0],
    },
    vehicleModelDate: modelYear ? String(modelYear) : undefined,
    vehicleSeatingCapacity: seats,
    vehicleTransmission: transmission || undefined,
    fuelType: fuelType || undefined,
    color: colour || undefined,
    vehicleEngine: engineCc
      ? {
          "@type": "EngineSpecification",
          engineDisplacement: {
            "@type": "QuantitativeValue",
            value: engineCc,
            unitCode: "CMQ",
          },
        }
      : undefined,
    category: category,
    offers: price
      ? {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
          price,
          priceCurrency: "BDT",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price,
            priceCurrency: "BDT",
            referenceQuantity: {
              "@type": "QuantitativeValue",
              value: 1,
              unitCode: "DAY",
            },
          },
          url,
          seller: {
            "@type": "LocalBusiness",
            "@id": `${SITE_URL}/#business`,
            name: businessIdentity.brandName,
          },
        }
      : undefined,
  };
}

export function getArticleSchema({
  title,
  description,
  path,
  image,
  datePublished,
  dateModified,
  author,
}: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  datePublished: string;
  dateModified?: string;
  author?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: getCanonicalUrl(path),
    image: image
      ? image.startsWith("http")
        ? image
        : `${SITE_URL}${image}`
      : undefined,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: {
      "@type": "Organization",
      name: author ?? businessIdentity.brandName,
    },
    publisher: {
      "@type": "Organization",
      name: businessIdentity.brandName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${businessIdentity.logoPath}`,
      },
    },
  };
}

export function getFAQSchema(
  faqs: Array<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: businessIdentity.brandName,
    description: businessIdentity.description,
    publisher: {
      "@id": `${SITE_URL}/#business`,
    },
    inLanguage: ["en-BD", "bn-BD"],
  };
}

/** A list of cars or pages, in the order the page shows them. */
export function getItemListSchema(name: string, items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: getCanonicalUrl(item.path),
    })),
  };
}

/** The company page: says this page is about the business, and who runs it. */
export function getAboutPageSchema(description: string, director: { name: string; role: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: getCanonicalUrl("/about"),
    name: `About ${businessIdentity.brandName}`,
    description,
    mainEntity: {
      "@type": ["LocalBusiness", "AutoRental"],
      "@id": `${SITE_URL}/#business`,
      name: businessIdentity.brandName,
      founder: { "@type": "Person", name: director.name, jobTitle: director.role },
    },
  };
}

/** A named list of services, for example the corporate packages. No prices: those are quoted. */
export function getOfferCatalogSchema(name: string, path: string, items: Array<{ name: string; description: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name,
    url: getCanonicalUrl(path),
    itemListElement: items.map((i) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: i.name, description: i.description, provider: { "@id": `${SITE_URL}/#business` } },
    })),
  };
}
