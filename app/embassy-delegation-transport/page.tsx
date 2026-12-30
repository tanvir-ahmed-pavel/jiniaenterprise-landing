import { createMetadata } from "@/lib/seo/metadata";
import { SeoPillarPage } from "@/components/seo/SeoPillarPage";

export const metadata = createMetadata({
  title: "Embassy and Delegation Transport in Dhaka",
  description:
    "Matched cars with drivers in Dhaka for embassies, NGOs and visiting delegations. One coordinator, airport arrivals with a name board, and one clear quote.",
  path: "/embassy-delegation-transport",
  keywords: [
    "embassy car rental Dhaka",
    "delegation transport Dhaka",
    "diplomatic car hire Bangladesh",
    "NGO vehicle rental Dhaka",
  ],
});

const faqs = [
  {
    question: "Can you send several matching cars for one delegation?",
    answer:
      "Yes, when the vehicles are free on your dates. Tell us how many people are coming and which of them ride together, and the desk confirms the vehicles in the quote.",
  },
  {
    question: "Do you pick up from Baridhara and Gulshan compounds?",
    answer:
      "Yes. Share the plot number, a contact at the gate and any access rules in advance, so the car can be cleared before it arrives.",
  },
  {
    question: "Can we be invoiced by the month?",
    answer:
      "Billing for embassies, NGOs and companies is arranged on request. Tell us what your invoice needs to show when you ask for the quote.",
  },
];

export default function EmbassyDelegationTransportPage() {
  return (
    <SeoPillarPage
      title="Embassy and delegation transport in Dhaka."
      subtitle="Embassies, NGOs & visiting teams"
      description="Matched cars with drivers, moving on your schedule, with one coordinator to call."
      path="/embassy-delegation-transport"
      breadcrumbLabel="Embassy & delegation"
      serviceName="Embassy and Delegation Transport"
      answer="Jinia Enterprise provides cars with drivers for embassies, international organisations and visiting delegations in Dhaka. We match the vehicles to your group, meet arrivals at the airport and give you one coordinator for the whole visit."
      sections={[
        {
          heading: "What we arrange",
          body: "• Airport pickups that follow the flight, with a name board when arranged\n• Matched cars that travel together between meetings, hotels and dinners\n• Microbuses or coaches for larger teams\n• Trips outside Dhaka, with overnight stays agreed first\n• A dedicated car and driver by the month for resident staff",
        },
        {
          heading: "Which vehicles suit a delegation",
          body: "Sedans and SUVs suit senior guests. The Toyota Alphard and Hyundai H1 carry small groups with luggage, and a microbus or AC coach carries the wider team. We confirm which vehicles are available before you commit.",
        },
        {
          heading: "What to send us",
          body: "1. Dates, flight numbers and the number of people\n2. The daily programme, with addresses and times\n3. Who travels together\n4. Gate, parking or security rules at each stop\n5. A contact for the visit and one for the invoice\n\nThe programme can still be a draft. We quote on what is known and update the quote when it changes.",
        },
        {
          heading: "One quote for the visit",
          body: "Your quote spells out hours, fuel, tolls, waiting and overtime, so the approving office can see what is covered. You get each driver’s name, phone number and plate before pickup.",
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/corporate-car-rental", label: "Corporate car rental" },
        { href: "/airport-car-rental", label: "Airport car rental" },
        { href: "/monthly-car-rental", label: "Monthly rental" },
        { href: "/locations/baridhara", label: "Baridhara" },
        { href: "/locations/gulshan", label: "Gulshan" },
        { href: "/services/event-transport", label: "Event transport" },
        { href: "/clients", label: "Clients" },
      ]}
    />
  );
}
