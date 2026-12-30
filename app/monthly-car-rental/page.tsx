import { createMetadata } from "@/lib/seo/metadata";
import { SeoPillarPage } from "@/components/seo/SeoPillarPage";
import { pricingFaqs } from "@/content/pricing";
import { siteFaqs } from "@/lib/seo/content";
import type { FaqItem } from "@/lib/seo/types";

export const metadata = createMetadata({
  title: "Monthly Rent a Car in Dhaka, Driver Included",
  description:
    "Rent a car by the month in Dhaka with your own driver, for office commutes, project teams and long stays. One written monthly quote and one bill.",
  path: "/monthly-car-rental",
  keywords: [
    "monthly car rental Dhaka",
    "monthly rent a car Dhaka",
    "rent a car monthly basis Dhaka",
    "long term car rental Dhaka",
    "monthly chauffeur Dhaka",
  ],
});

const faqs: FaqItem[] = [
  ...siteFaqs.filter((f) =>
    [
      "Can I book a car for monthly or long-term corporate use?",
      "Is fuel included in the rental price?",
      "What does a full-day car rental mean?",
    ].includes(f.question),
  ),
  ...pricingFaqs.filter((f) => f.question === "Do monthly rentals use the same day rate?"),
  {
    question: "Do I get the same car and driver every day?",
    answer:
      "A monthly rental is built around one dedicated car and one driver, so they learn your route and your hours. If the driver is on leave or the car is in service, a replacement can be arranged when backup cover is part of your agreement.",
  },
  {
    question: "Can I rent a car monthly for my office staff?",
    answer:
      "Yes. A monthly sedan suits one manager or director, and a monthly microbus suits staff pick and drop. Send the route, the hours and the number of staff for a monthly quote.",
  },
];

export default function MonthlyCarRentalPage() {
  return (
    <SeoPillarPage
      title="Monthly car rental in Dhaka."
      subtitle="Long-term chauffeur hire"
      description="Cost-effective monthly packages with a dedicated driver for commute or personal use in Dhaka."
      path="/monthly-car-rental"
      breadcrumbLabel="Monthly Rental"
      serviceName="Monthly Car Rental"
      answer="You can rent a car by the month in Dhaka with a dedicated driver. It suits a daily office commute, a project team or a long stay, and it saves you booking day by day. You get one written quote for the month, with the working hours, days off, fuel and overtime set out. Backup vehicle support can be added to the agreement."
      sections={[
        {
          heading: "When monthly rental makes sense",
          body: "Expat assignments, project teams, embassy staff, and households that need regular transport without buying a vehicle. Monthly hire is usually clearer on cost than stacking many daily bookings.",
        },
        {
          heading: "What to confirm in your package",
          body: "Working hours, rest days, overtime, fuel responsibility, outstation rules, and replacement vehicle terms. Ask for these in writing so expectations match the invoice.",
        },
        {
          heading: "How the monthly price is worked out",
          body: "The car you choose, the hours per day, the days per week, who pays for fuel and how often you leave Dhaka. A monthly quote is worked out for your own pattern of use. It is not the day rate multiplied by thirty.",
        },
        {
          heading: "How to get a monthly quote",
          body: "Send your start date, pickup area, usual route, working hours and number of passengers on WhatsApp. If the car is for a company, add the billing name so the invoice comes out right the first time.",
        },
        {
          heading: "Vehicle classes",
          body: "Sedans for daily commute, larger MPVs for families, and SUVs when road conditions or luggage require them. Check the fleet page, then confirm availability for your start date.",
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/corporate-car-rental", label: "Corporate rental" },
        { href: "/car-rental-with-driver", label: "With driver" },
        { href: "/long-term-car-rental", label: "Longer than a month" },
        { href: "/fleet/sedan", label: "Sedans" },
        { href: "/fleet/hiace-microbus", label: "Microbus for staff" },
        { href: "/pricing", label: "How pricing works" },
        { href: "/booking", label: "Request monthly quote" },
        { href: "/faq", label: "FAQ" },
      ]}
    />
  );
}
