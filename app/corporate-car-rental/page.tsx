import { createMetadata } from "@/lib/seo/metadata";
import { SeoPillarPage } from "@/components/seo/SeoPillarPage";
import { conversationalFaqs } from "@/content/faqs";
import { siteFaqs } from "@/lib/seo/content";
import type { FaqItem } from "@/lib/seo/types";

export const metadata = createMetadata({
  title: "Corporate Car Rental in Dhaka for Offices and Embassies",
  description:
    "Corporate car rental in Dhaka with drivers: visitor cars, monthly office cars, staff transport and delegations. One contact, written quotes and company invoices.",
  path: "/corporate-car-rental",
  keywords: [
    "corporate car rental Dhaka",
    "embassy car rental Bangladesh",
    "company fleet rental Dhaka",
  ],
});

const faqs: FaqItem[] = [
  ...siteFaqs.filter(
    (f) => f.question === "Can I book a car for monthly or long-term corporate use?",
  ),
  ...conversationalFaqs.filter((f) => f.question === "Can you invoice our NGO or embassy?"),
  {
    question: "Can one person in our office book cars for everyone?",
    answer:
      "Yes. Name one contact in your office who sends us the trips. We confirm each car, driver name and phone number to that contact, and to the passenger too if you like.",
  },
  {
    question: "Can you provide several cars for a delegation or conference?",
    answer:
      "Yes. Send the guest list, flights and programme. We plan the sedans, microbuses or coaches together and give you one contact for the whole visit.",
  },
  {
    question: "Do you take short projects as well as yearly contracts?",
    answer:
      "Yes. You can book a car for a single day, a few weeks of field work, or many months. The quote is written for the period you need.",
  },
];

export default function CorporateCarRentalPage() {
  return (
    <SeoPillarPage
      title="Corporate car rental in Dhaka."
      subtitle="Business & embassy transport"
      description="Scheduled chauffeur service for companies, NGOs, and diplomatic missions in Dhaka."
      path="/corporate-car-rental"
      breadcrumbLabel="Corporate"
      serviceName="Corporate Car Rental"
      answer="Companies, embassies and NGOs in Dhaka use Jinia Enterprise for cars with drivers: a car for a visitor, a dedicated car by the month, staff transport, or several vehicles for a delegation. You deal with one desk, get the price in writing and receive an invoice in the form your finance team needs."
      sections={[
        {
          heading: "What corporate clients typically need",
          body: "Staff commute, visitor airport transfers, meeting logistics, and backup vehicle coordination. Billing and reporting can be structured for accounts payable when agreed in advance.",
        },
        {
          heading: "Fleet for business use",
          body: "Economy and executive sedans for daily office use, SUVs and luxury MPVs for VIP guests, plus microbuses and coaches for group movements. Availability is confirmed per booking window.",
        },
        {
          heading: "Day hire or a monthly car",
          body: "Day hire suits visitors, audits, events and site trips. If your office needs a car on most working days, a monthly car with a dedicated driver is simpler to run: the driver learns your routes and there is one bill to check.",
        },
        {
          heading: "Quotes and invoices",
          body: "The quote sets out the car, the hours, fuel, tolls and the overtime rate, so procurement can compare it line by line. Tell us at the start if you need a purchase order number, a cost code or a separate bill for each project.",
        },
        {
          heading: "Factory, site and field visits",
          body: "We send cars to factories and project sites outside Dhaka as well. For an overnight trip, the driver’s stay is part of the quote. Tell us about rough roads or heavy equipment so we send the right vehicle.",
        },
        {
          heading: "How to start",
          body: "Send the dates, the routes, the working hours, the number of passengers and the billing name. For regular use, tell us the days per week. We reply with a written quote for daily, monthly or long-term hire.",
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/monthly-car-rental", label: "Monthly rental" },
        { href: "/embassy-delegation-transport", label: "Embassy and delegation transport" },
        { href: "/airport-car-rental", label: "Airport pickup for visitors" },
        { href: "/pricing", label: "How pricing works" },
        { href: "/clients", label: "Clients" },
        { href: "/vehicles", label: "Fleet" },
        { href: "/services/corporate-transport", label: "Staff transport" },
        { href: "/services/event-transport", label: "Event transport" },
        { href: "/contact", label: "Talk to sales" },
      ]}
    />
  );
}
