import type { FaqItem } from "@/lib/seo/types";

/**
 * The ways companies hire from us. A package is a way of working, not a fixed fee: the price line on the page comes from
 * the live day rates of the cars it uses, or says that it is quoted.
 */
export type CorporatePackage = {
  id: string;
  name: string;
  line: string;
  includes: string[];
  /** cars that suit it, matched against the live list */
  cars: RegExp;
  carsText: string;
  billing: "day" | "month" | "project";
  ask: string;
  bg: string;
  image: string;
};

export const corporatePackages: CorporatePackage[] = [
  {
    id: "visitor",
    name: "Visitor car",
    line: "One guest, from landing to departure.",
    includes: ["Met at the airport with a name board", "The same car and driver for the whole visit", "Driver’s name and number sent before pickup"],
    cars: /premio|allion|axio|alphard|prado/i,
    carsText: "Sedan, Alphard or Prado",
    billing: "day",
    ask: "We need a car for a visitor.",
    bg: "bg-tile-sand",
    image: "/images/services/airport.webp",
  },
  {
    id: "monthly",
    name: "Monthly office car",
    line: "Your own car and driver, without buying one.",
    includes: ["One dedicated car and driver who learn your routes", "Working hours, days off and overtime agreed in writing", "One bill a month"],
    cars: /premio|allion|axio|noah/i,
    carsText: "Sedan or Noah",
    billing: "month",
    ask: "We need a monthly car with driver for our office.",
    bg: "bg-tile-sage",
    image: "/images/services/monthly.webp",
  },
  {
    id: "staff",
    name: "Staff pick and drop",
    line: "The team in on time, and home again.",
    includes: ["Fixed stops and times, planned with you", "11 people in a microbus, 28 in a bus", "Morning, evening or both"],
    cars: /hiace|h-?1\b|civilian|bus/i,
    carsText: "Hiace, H1 or 29-seat bus",
    billing: "month",
    ask: "We need staff pick and drop.",
    bg: "bg-tile-mist",
    image: "/images/vehicles/photos/toyota-hiace-2012-15-side.webp",
  },
  {
    id: "event",
    name: "Event and delegation",
    line: "Several vehicles that move as one plan.",
    includes: ["A run sheet from your guest list and flights", "One coordinator from our side", "Sedans, SUVs, microbuses and buses together"],
    cars: /prado|alphard|premio|hiace|h-?1\b|civilian|bus/i,
    carsText: "A mix, matched to the list",
    billing: "project",
    ask: "We need several cars for an event or delegation.",
    bg: "bg-tile-butter",
    image: "/images/services/delegation.webp",
  },
  {
    id: "field",
    name: "Site and field work",
    line: "Factories, projects and districts.",
    includes: ["Overnight trips, with the driver’s stay in the quote", "Prado, X-Trail or Hilux for rough roads", "Every division and district"],
    cars: /hilux|prado|x-?trail|hiace/i,
    carsText: "Hilux, X-Trail, Prado or Hiace",
    billing: "day",
    ask: "We need a car for field or site visits outside Dhaka.",
    bg: "bg-tile-stone",
    image: "/images/services/outstation.webp",
  },
  {
    id: "driver",
    name: "Driver only",
    line: "You have the car. We send the driver.",
    includes: ["A licensed, verified driver for your own vehicle", "By the day or by the month", "Hours and overtime in writing"],
    cars: /^$/,
    carsText: "Your own vehicle",
    billing: "month",
    ask: "We need a driver for our own car.",
    bg: "bg-paper-deep",
    image: "/images/services/executive.webp",
  },
];

/** What we do on every company booking. Each line is something the business already states or does. */
export const corporateStandards = [
  { k: "Drivers", v: "BRTA-licensed and police-verified, briefed on the route before they leave." },
  { k: "Cars", v: "AC, tyres, engine and cleanliness checked daily." },
  { k: "One contact", v: "One coordinator handles your bookings, changes and questions." },
  { k: "The price", v: "One written quote with the car, hours, fuel, tolls and the overtime rate, usually within the hour." },
  { k: "If a car fails", v: "We arrange a replacement as available. Guaranteed backup can be written into your agreement." },
  { k: "The invoice", v: "Set out the way your accounts team needs it: company name, purchase order, cost code or one bill per project." },
  { k: "Payment", v: "Monthly billing for regular clients. Card, bKash or cash for single days." },
];

export const corporateFaqs: FaqItem[] = [
  {
    question: "How much does corporate car rental cost in Dhaka?",
    answer:
      "Single days follow the day rates on our price list, with the driver. Monthly cars, staff transport and events are quoted for your hours, route and fuel rule. The quote is in writing, so procurement can compare it line by line.",
  },
  {
    question: "Can one person in our office book cars for everyone?",
    answer:
      "Yes. Name one contact in your office who sends us the trips. We confirm each car, driver name and phone number to that contact, and to the passenger too if you like.",
  },
  {
    question: "Is there a backup car if ours breaks down?",
    answer:
      "Backup cover can be written into a corporate agreement. It is not automatic on a single day booking, so ask for it when we prepare the quote.",
  },
  {
    question: "Do you take short projects as well as yearly contracts?",
    answer:
      "Yes. You can book a car for a single day, a few weeks of field work, or many months. The quote is written for the period you need.",
  },
  {
    question: "Can we change the car or the driver during a contract?",
    answer: "Yes. Tell your coordinator what is not working. We agree the change with you, and if the car class changes, we send the new price in writing first.",
  },
];
