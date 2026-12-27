import { createMetadata } from "@/lib/seo/metadata";
import { SeoPillarPage } from "@/components/seo/SeoPillarPage";
import { conversationalFaqs } from "@/content/faqs";
import { siteFaqs } from "@/lib/seo/content";
import type { FaqItem } from "@/lib/seo/types";

export const metadata = createMetadata({
  title: "Car Rental in Bangladesh with Driver, from Dhaka",
  description:
    "Rent a car with driver in Bangladesh. Start in Dhaka and travel to Chattogram, Sylhet, Sreemangal, Cox’s Bazar or a field site, with one written quote.",
  path: "/car-rental-bangladesh",
});

const faqs: FaqItem[] = [
  ...siteFaqs.filter((f) =>
    [
      "Does Jinia Enterprise provide car rental with a driver?",
      "Which areas of Dhaka do you serve?",
    ].includes(f.question),
  ),
  ...conversationalFaqs.filter(
    (f) => f.question === "Do you go to Cox’s Bazar or only inside Dhaka?",
  ),
  {
    question: "Can I rent a car in Bangladesh and drive it myself?",
    answer:
      "Not from us. Every car we rent comes with a driver. You choose the route and the stops, and the driver does the driving and the parking.",
  },
  {
    question: "Can I book a car in Bangladesh before I arrive?",
    answer:
      "Yes. Send your dates, flight number and plans on WhatsApp or by email from abroad. We confirm the car and the price in writing, and the driver meets you at the airport or your hotel.",
  },
];

export default function CarRentalBangladeshPage() {
  return (
    <SeoPillarPage
      title="Car rental in Bangladesh with driver."
      subtitle="Dhaka-based · nationwide routes"
      description="Chauffeur service from Dhaka to major cities and tourist corridors when arranged in advance."
      path="/car-rental-bangladesh"
      breadcrumbLabel="Bangladesh"
      serviceName="Car Rental in Bangladesh"
      answer="The easiest way to rent a car in Bangladesh is with a driver, and most trips start in Dhaka. Jinia Enterprise sends a car and driver to your hotel, office or the airport, and the same driver can take you to other districts for a day or several. You get one written quote for the whole trip."
      sections={[
        {
          heading: "Why visitors book a driver",
          body: "Dhaka traffic is slow and hard to read if you are new to it, parking is short, and road signs outside the cities are not always in English. A local driver knows which roads to avoid and where to stop on a long journey. We do not rent cars without a driver.",
        },
        {
          heading: "Dhaka as the hub",
          body: "Most bookings start in Dhaka (Gulshan office area) with coverage across the city and DAC airport. Outstation departures are planned from your Dhaka pickup unless another start point is agreed.",
        },
        {
          heading: "Routes we commonly discuss",
          body: "Cox’s Bazar, Sylhet, Chattogram, and Sreemangal are frequent requests. See the routes section for journey notes. Other destinations can be scoped if drivers and rest plans are workable.",
        },
        {
          heading: "Trips of more than one day",
          body: "The same car and driver stay with you. The quote says how the driver’s meals and room, the fuel and the tolls are paid, so there are no surprises on the road. Tell us the towns and the nights so we can plan sensible driving hours.",
        },
        {
          heading: "Field visits for NGOs and projects",
          body: "For project areas, tell us about the last stretch of road, the equipment you carry and how many people travel. We will suggest an SUV, a microbus or two vehicles, and one contact for the whole visit.",
        },
        {
          heading: "What to send for a Bangladesh trip quote",
          body: "Passenger count, luggage, preferred vehicle class, one-way vs multi-day, overnight needs for the driver, and any hard arrival times.",
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/car-rental-dhaka", label: "Car rental Dhaka" },
        { href: "/routes", label: "Outstation routes" },
        { href: "/routes/dhaka-to-chattogram", label: "Dhaka to Chattogram" },
        { href: "/routes/dhaka-to-sylhet", label: "Dhaka to Sylhet" },
        { href: "/routes/dhaka-to-sreemangal", label: "Dhaka to Sreemangal" },
        { href: "/car-rental-with-driver", label: "With driver" },
        { href: "/airport-car-rental", label: "Airport pickup" },
        { href: "/services/tourist-transport", label: "Tourist trips" },
        { href: "/corporate-car-rental", label: "Company and NGO travel" },
        { href: "/booking", label: "Book now" },
      ]}
    />
  );
}
