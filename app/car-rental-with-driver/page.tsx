import { createMetadata } from "@/lib/seo/metadata";
import { SeoPillarPage } from "@/components/seo/SeoPillarPage";
import { operationsFaqs } from "@/content/faqs";
import { siteFaqs } from "@/lib/seo/content";
import type { FaqItem } from "@/lib/seo/types";

export const metadata = createMetadata({
  title: "Dhaka Car Rental with Driver, by Day or Month",
  description:
    "Rent a car with driver in Dhaka for a full day, an airport run, a trip out of town or a whole month. Licensed drivers, a written quote, booking on WhatsApp.",
  path: "/car-rental-with-driver",
  keywords: [
    "car rental with driver Dhaka",
    "Dhaka car rental with driver",
    "rent a car with driver Dhaka",
    "chauffeur service Dhaka",
    "hire driver Dhaka",
  ],
});

const faqs: FaqItem[] = [
  ...siteFaqs.filter((f) =>
    [
      "Does Jinia Enterprise provide car rental with a driver?",
      "What does a full-day car rental mean?",
      "Is fuel included in the rental price?",
    ].includes(f.question),
  ),
  {
    question: "Does the driver stay with us all day?",
    answer:
      "Yes. On a full-day booking the car and driver stay with you between stops, so you can leave bags in the car and change the order of your stops as the day goes on. The hours, and the rate for extra hours, are written in the quote.",
  },
  {
    question: "How much does it cost to rent a car with driver in Dhaka?",
    answer:
      "It depends on the car, the hours and whether you leave the city. The pricing page lists starting day rates for some of our cars and explains what changes the total. Send your date, pickup point and passenger count on WhatsApp for a price for your own trip.",
  },
  ...operationsFaqs.filter((f) => f.question === "Do your drivers speak English?"),
];

export default function CarRentalWithDriverPage() {
  return (
    <SeoPillarPage
      title="Dhaka car rental with driver."
      subtitle="Chauffeur included"
      description="Professional licensed drivers for city commute, meetings, and outstation journeys."
      path="/car-rental-with-driver"
      breadcrumbLabel="With Driver"
      serviceName="Car Rental with Driver"
      answer="Every car from Jinia Enterprise comes with a licensed driver. You are picked up at your door, the driver handles the traffic and the parking, and the car waits while you work, shop or visit. Book by the day, for an airport run, for a trip out of Dhaka or by the month. The hours and the overtime rate are agreed before you travel."
      sections={[
        {
          heading: "What “with driver” includes",
          body: "A professional driver, the booked vehicle class, and coordination for pickup and drop points. Fuel, overtime, waiting time, and night charges depend on the package and should be confirmed in your quote.",
        },
        {
          heading: "Full-day vs shorter hire",
          body: "A full-day rental commonly covers about 10–12 hours inside Dhaka or nearby factory visits. Shorter airport transfers and point-to-point trips are also available when scheduled in advance.",
        },
        {
          heading: "Trips out of Dhaka",
          body: "The same car and driver can take you to Chattogram, Sylhet, Sreemangal, Cox’s Bazar and other districts. For an overnight trip the quote also covers the driver’s stay, so you know the full cost before you leave.",
        },
        {
          heading: "Which car to ask for",
          body: "A sedan suits up to three passengers with bags. A Noah or a Hyundai H1 is better for a family or a small team with suitcases. For larger groups there are microbuses and AC coaches. Tell us the headcount and the luggage and we will suggest the right size.",
        },
        {
          heading: "How to book",
          body: "Send your date, pickup point, stops and number of passengers on WhatsApp. You get a written price, and the driver’s name and phone number before pickup.",
        },
        {
          heading: "Driver-only option",
          body: "If you already own a car, a driver-only service can be arranged for office commute or outstation trips. Ask the desk about availability for your dates.",
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/self-drive-car-rental", label: "Looking for self-drive?" },
        { href: "/car-rental-dhaka", label: "Car rental Dhaka" },
        { href: "/monthly-car-rental", label: "Monthly rental" },
        { href: "/compare/daily-vs-monthly", label: "Daily or monthly" },
        { href: "/compare/noah-vs-hiace", label: "Noah or Hiace" },
        { href: "/pricing", label: "How pricing works" },
        { href: "/airport-car-rental", label: "Airport transfer" },
        { href: "/routes", label: "Trips out of Dhaka" },
        { href: "/booking", label: "Book now" },
        { href: "/services/tourist-transport", label: "Tourist trips" },
        { href: "/services/wedding-car-rental", label: "Wedding cars" },
        { href: "/faq", label: "FAQ" },
      ]}
    />
  );
}
