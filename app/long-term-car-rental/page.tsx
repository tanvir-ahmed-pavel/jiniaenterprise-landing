import { createMetadata } from "@/lib/seo/metadata";
import { SeoPillarPage } from "@/components/seo/SeoPillarPage";
import { siteFaqs } from "@/lib/seo/content";
import type { FaqItem } from "@/lib/seo/types";

export const metadata = createMetadata({
  title: "Long-Term Car Rental in Dhaka with Driver",
  description:
    "Rent a car with driver in Dhaka for several months. For project teams, embassy staff and families, with hours, days off and replacement cars agreed in writing.",
  path: "/long-term-car-rental",
});

const faqs: FaqItem[] = [
  ...siteFaqs.filter((f) =>
    [
      "Can I book a car for monthly or long-term corporate use?",
      "Is fuel included in the rental price?",
    ].includes(f.question),
  ),
  {
    question: "What is the difference between monthly and long-term rental?",
    answer:
      "Monthly rental is agreed one month at a time. Long-term rental sets the car, hours, days off and terms for several months at once, so you don’t go over them again each month.",
  },
  {
    question: "Can we change the car or the hours during a long rental?",
    answer:
      "Yes, ask us. Tell us what has changed, such as more passengers or later evenings, and we send a new written quote before anything changes.",
  },
  {
    question: "Can the car leave Dhaka during a long-term rental?",
    answer:
      "Yes. Tell us before you sign if you expect trips to other districts, so that distance, tolls and the driver’s overnight stay are covered in the quote.",
  },
];

export default function LongTermCarRentalPage() {
  return (
    <SeoPillarPage
      title="Long-term car rental in Dhaka."
      subtitle="Beyond a single month"
      description="A car and driver for several months, on one written agreement."
      path="/long-term-car-rental"
      breadcrumbLabel="Long-term"
      serviceName="Long-Term Car Rental"
      answer="You can rent a car with driver in Dhaka for three months, six months or longer. We agree the daily hours, days off, the car and what happens when it needs service, and write it all into the quote. It works like monthly rental, with the terms settled for the whole period."
      sections={[
        {
          heading: "Who uses long-term hire",
          body: "Construction and consulting project teams, embassy and NGO staff on assignment, companies that need a car for a manager, and families who want a car and driver without buying one.",
        },
        {
          heading: "What to lock in the agreement",
          body: "Daily hours, weekly days off, overtime, who pays for fuel, trips outside Dhaka, what happens when the car is in the workshop, and how you want the invoice.",
        },
        {
          heading: "What to send us for a quote",
          body: "Your start date, the number of months, working days and hours, how many people travel, and the areas you go to most. If you need more than one car, send the list for all of them together.",
        },
        {
          heading: "Only need one month?",
          body: "Start with monthly rental. If it suits you, we can move you to a longer agreement later.",
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/monthly-car-rental", label: "Monthly rental" },
        { href: "/corporate-car-rental", label: "Corporate" },
        { href: "/car-rental-with-driver", label: "Car with driver by the day" },
        { href: "/pricing", label: "How pricing works" },
        { href: "/contact", label: "Talk to desk" },
      ]}
    />
  );
}
