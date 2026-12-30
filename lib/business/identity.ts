/**
 * Canonical business identity — single source of truth for NAP,
 * schema.org, and on-page contact consistency.
 */

export type BusinessIdentity = {
  legalName: string;
  brandName: string;
  /** The name in Bangla letters, as customers write it. */
  banglaName: string;
  url: string;
  phone: string;
  phoneSecondary?: string;
  phoneLandline?: string;
  whatsapp: string;
  email: string;
  address: {
    street: string;
    locality: string;
    city: string;
    region: string;
    postalCode?: string;
    country: string;
  };
  geo?: {
    latitude: number;
    longitude: number;
  };
  priceRange?: string;
  paymentMethods: string[];
  openingHours?: string[];
  sameAs: string[];
  serviceAreas: string[];
  description: string;
  foundingYear: number;
  logoPath: string;
};

export const businessIdentity: BusinessIdentity = {
  legalName: "Jinia Enterprise",
  brandName: "Jinia Enterprise",
  banglaName: "জিনিয়া এন্টারপ্রাইজ",
  url: "https://jiniaenterprise.com",
  phone: "+880 1716 633445",
  phoneSecondary: "+880 1976 633445",
  phoneLandline: "+880 2 989 9500",
  whatsapp: "8801716633445",
  email: "jiniaenterprise.com@gmail.com",
  address: {
    street: "40/2, Unicorn Plaza (Level-2), Shop-9,10",
    locality: "Gulshan",
    city: "Dhaka",
    region: "Dhaka Division",
    postalCode: "1212",
    country: "BD",
  },
  geo: {
    // Unicorn Plaza on OpenStreetMap (way 369474410).
    latitude: 23.79558,
    longitude: 90.41569,
  },
  priceRange: "$$",
  paymentMethods: ["Visa", "Mastercard", "American Express", "bKash", "Cash"],
  openingHours: [
    "Mo-Su 09:00-22:00",
  ],
  sameAs: [
    "https://facebook.com/jiniaenterprise",
    "https://linkedin.com/company/jiniaenterprise",
  ],
  serviceAreas: [
    "Dhaka",
    "Gulshan",
    "Banani",
    "Uttara",
    "Dhanmondi",
    "Mirpur",
    "Mohammadpur",
    "Baridhara",
    "Bashundhara",
    "Hazrat Shahjalal International Airport",
    "Bangladesh",
  ],
  description:
    "Jinia Enterprise is a rent-a-car company in Gulshan, Dhaka. It rents cars, microbuses and buses with a driver, by the day or month, for airport transfers, companies, embassies, families and trips across Bangladesh.",
  foundingYear: 2014,
  logoPath: "/images/logo.png",
};

export function getBusinessIdentity(): BusinessIdentity {
  return businessIdentity;
}

export function getFormattedAddress(): string {
  const { address } = businessIdentity;
  return `${address.street}, ${address.locality}, ${address.city} ${address.postalCode ?? ""}, Bangladesh`.replace(
    /\s+/g,
    " ",
  ).trim();
}

export function getTelHref(phone = businessIdentity.phone): string {
  return `tel:${phone.replace(/[\s-]/g, "")}`;
}

export function getWhatsAppHref(message?: string): string {
  const base = `https://wa.me/${businessIdentity.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** The office on Google Maps, by name and address. */
export function getMapHref(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${businessIdentity.brandName}, ${getFormattedAddress()}`)}`;
}
