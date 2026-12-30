import { createMetadata } from "@/lib/seo/metadata";
import { SeoPillarPage } from "@/components/seo/SeoPillarPage";
import { conversationalFaqs } from "@/content/faqs";
import { siteFaqs } from "@/lib/seo/content";
import type { FaqItem } from "@/lib/seo/types";

export const metadata = createMetadata({
  title: "Dhaka Airport Car Rental and Pickup with Driver",
  description:
    "Rent a car with driver at Dhaka airport (DAC). The driver follows your flight, meets you with a name board and takes you to your hotel, office or another city.",
  path: "/airport-car-rental",
  keywords: [
    "airport car rental Dhaka",
    "Dhaka airport transfer",
    "DAC car rental",
    "airport pickup Dhaka",
    "Hazrat Shahjalal airport taxi",
  ],
});

const faqs: FaqItem[] = [
  ...siteFaqs.filter(
    (f) => f.question === "Do you offer airport pickup at Hazrat Shahjalal International Airport (DAC)?",
  ),
  ...conversationalFaqs.filter((f) =>
    [
      "What if my flight lands late at night?",
      "We’re a family of six with suitcases—what should we book?",
    ].includes(f.question),
  ),
  {
    question: "Can I rent a car at Dhaka airport for the whole day?",
    answer:
      "Yes. The car that meets your flight can stay with you for a full day of meetings or visits, with the same driver. Say so when you book, so the quote covers the day and not only the transfer.",
  },
  {
    question: "Can the car take me from the airport straight to another city?",
    answer:
      "Yes, when you book ahead. Tell us your landing time and where you are going, for example Chattogram, Sylhet or Sreemangal.",
  },
  {
    question: "Where does the driver meet me at Dhaka airport?",
    answer:
      "At arrivals, with your name on a board when you ask for one. The exact meeting point is confirmed before the flight, because airport access rules change. Keep a phone that works on WhatsApp after you land.",
  },
  {
    question: "What does an airport pickup cost?",
    answer:
      "It depends on the car, the drop-off area and the time of day. Send your flight number, passenger count and address on WhatsApp and you get a written price before you travel.",
  },
];

export default function AirportCarRentalPage() {
  return (
    <SeoPillarPage
      title="Dhaka airport car rental."
      subtitle="DAC meet & greet"
      description="Pickup and drop for Hazrat Shahjalal International Airport with chauffeur and flight-aware coordination."
      path="/airport-car-rental"
      breadcrumbLabel="Airport Transfer"
      serviceName="Dhaka Airport Transfer"
      answer="You can book a car with driver to meet you at Hazrat Shahjalal International Airport (DAC). Send your flight number before you travel. The driver follows the flight, meets you with a name board when you ask for one, and takes you to your address in Dhaka or on to another city. You can also keep the same car for the day."
      sections={[
        {
          heading: "How airport pickup works",
          body: "Share your flight details, passenger count, and destination in Dhaka. A driver is assigned and waits according to the agreed meet point. Flight delays are coordinated when flight information is provided in advance.",
        },
        {
          heading: "Vehicle options for airport runs",
          body: "Sedans for small groups, SUVs and luxury MPVs for executives, and microbuses for families or teams with luggage. Choose based on passengers and bags—not only on price.",
        },
        {
          heading: "Keep the car after you land",
          body: "If you go straight from the airport to a meeting, you can keep the same car and driver for the rest of the day, or for every day of your stay, on one quote. It saves finding a new car each morning.",
        },
        {
          heading: "Groups and delegations",
          body: "If your guests land on different flights, send the full list. One person at our desk plans the cars, the name boards and the drop-offs, so nobody waits for a flight that has nothing to do with them.",
        },
        {
          heading: "Leaving Dhaka",
          body: "Traffic to the airport is hard to predict, above all at peak hours and in the rain. Tell us your check-in time and your address, and we will suggest a pickup time with room to spare.",
        },
        {
          heading: "What to send us",
          body: "Flight number, landing or check-in time, number of passengers, number of large bags, the address, and a phone number that works on WhatsApp after you land.",
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/car-rental-with-driver", label: "Car with driver by the day" },
        { href: "/car-rental-dhaka", label: "Car rental Dhaka" },
        { href: "/routes", label: "Trips out of Dhaka" },
        { href: "/vehicles", label: "Fleet" },
        { href: "/booking", label: "Book transfer" },
        { href: "/fleet/hiace-microbus", label: "Microbus for groups" },
        { href: "/pricing", label: "Price list" },
        { href: "/contact", label: "Contact" },
      ]}
    />
  );
}
