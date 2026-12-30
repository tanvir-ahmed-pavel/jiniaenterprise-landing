/** How prices work. The figures themselves come from the live fleet (lib/vehicles/rates), never from this file. */

import type { FaqItem } from "@/lib/seo/types";

export const pricingPage = {
  description:
    "Rent a car price list for Dhaka: day rates with driver for sedan, Noah, Hiace, SUV, luxury car and 29-seat bus, and what fuel, hours and tolls add.",
  factors: [
    "The car: a sedan costs least, then a Noah or Hiace, then SUVs and luxury cars",
    "Inside Dhaka or outside: a longer distance means more fuel, tolls and driver hours",
    "Hours: a full day is about 10 to 12 hours, and extra hours are charged as overtime",
    "Fuel: included in the quote or paid by you. The quote says which",
    "Nights: the driver’s meals and room on trips with an overnight stay",
    "Late or very early pickups, long waits and parking",
    "Busy dates such as Eid, winter weekends and the wedding season",
  ],
  steps: [
    "Send the date, the pickup point and where you are going, on WhatsApp or with the form.",
    "Say how many people and bags, and the car you want if you have one in mind.",
    "We reply with one written price that shows fuel, hours, tolls and overtime.",
    "You say yes, or you change something and get a new price.",
  ],
};

export const pricingFaqs: FaqItem[] = [
  {
    question: "Is fuel included in the day rate?",
    answer:
      "The published day rate is for the car and the driver. Fuel depends on your trip, so the quote says whether it is included or paid by you. Ask for the price with fuel if you want one figure for everything.",
  },
  {
    question: "How many hours are in a day rate?",
    answer:
      "A full day is usually about 10 to 12 hours inside Dhaka. Extra hours are charged at the overtime rate in your quote.",
  },
  {
    question: "How is the price worked out for a trip outside Dhaka?",
    answer:
      "It is the car for each day you keep it, plus fuel for the distance, tolls, and the driver’s meals and room if you stay overnight. You get it as one written price before you travel.",
  },
  {
    question: "Do monthly rentals use the same day rate?",
    answer:
      "No. A monthly price is worked out for your own hours, days and routes, and it is not the day rate multiplied by thirty. Send your usual week for a monthly quote.",
  },
  {
    question: "Why does one car say “Ask us”?",
    answer: "That car has no published day rate yet. Send your date and we give you the price for it.",
  },
  {
    question: "How can I pay?",
    answer:
      "We accept Visa, Mastercard, American Express, bKash and cash, in Bangladeshi taka (BDT). Confirm the method with the desk when you book.",
  },
];
