import { createMetadata } from "@/lib/seo/metadata";
import { SeoPillarPage } from "@/components/seo/SeoPillarPage";
import type { FaqItem } from "@/lib/seo/types";
import { QuickContact } from "@/components/contact/QuickContact";
import { getGuideCars } from "@/lib/vehicles/price-guide";

export const revalidate = 60;

export const metadata = createMetadata({
  title: "Self-Drive Car Rental in Dhaka: What You Can Book",
  description:
    "Looking for a car without a driver in Dhaka? Our cars come with one. See how you still set the route, the stops and the hours, and get a price on WhatsApp.",
  path: "/self-drive-car-rental",
});

const faqs: FaqItem[] = [
  {
    question: "Can I rent a car without a driver from Jinia Enterprise?",
    answer:
      "No. Our cars are rented with a driver. You choose the car, the hours and the stops, and the driver follows your plan.",
  },
  {
    question: "Can I still decide where to go during the day?",
    answer:
      "Yes. On a full-day booking you can add a stop, change the order or wait longer somewhere. Tell the driver as you go. If the day runs past the agreed hours, the overtime rate in your quote applies.",
  },
  {
    question: "I have my own car. Can I hire only a driver?",
    answer:
      "Yes, when a driver is free on your dates. Tell us the days, the hours and the type of car.",
  },
  {
    question: "Can I keep the car for several days or a month?",
    answer:
      "Yes. The same car and driver can be booked for a few days, for a trip out of Dhaka or by the month.",
  },
];

export default async function SelfDrivePage() {
  const cars = await getGuideCars();
  // The lowest published day rate, so the headline never promises a price the fleet no longer has.
  const from = cars[0]?.price;
  return (
    <SeoPillarPage
      title={from ? `Same freedom, with a driver, from ৳${from.toLocaleString("en-US")} a day.` : "Same freedom, with a driver."}
      subtitle="Self-drive car rental in Dhaka"
      lead={<div className="max-w-3xl"><QuickContact page="self_drive" start="day" id="prices" cars={cars} /></div>}
      description="Our cars come with a driver. You still choose the car, the hours and every stop."
      path="/self-drive-car-rental"
      breadcrumbLabel="Self-drive"
      serviceName="Chauffeur-Driven Car Rental"
      answer="We do not rent cars without a driver. If you want the freedom of self-drive, a full-day car with driver is the closest thing: the car stays with you, you set the route and the stops, and nobody has to deal with Dhaka traffic or look for parking. Send your date and passenger count on WhatsApp and we will reply with a price."
      sections={[
        {
          heading: "What you keep, and what you hand over",
          body: "You keep the plan: when you start, where you stop and how long you stay. You hand over the driving, the parking and the wait. The driver stays with the car, so your bags can stay in it too.",
        },
        {
          heading: "Good for days with many stops",
          body: "Meetings across Gulshan, Banani and Motijheel, a family visit, a shopping day or a factory visit outside the city. A full day usually covers about 10 to 12 hours, and shorter airport runs can be booked too.",
        },
        {
          heading: "Going out of Dhaka",
          body: "For Sylhet, Sreemangal, Chattogram or Cox’s Bazar, the driver takes the highway hours and you arrive rested. Overnight stays for the driver are agreed in the quote.",
        },
        {
          heading: "Driver-only for your own car",
          body: "If you already own a vehicle, ask about driver-only hire for commute or outstation days. Availability depends on scheduling.",
        },
        {
          heading: "Next step",
          body: "Send three things on WhatsApp: your date, your pickup point and how many people are travelling. You get a written price for the right car, with the hours and the fuel terms spelled out.",
        },
      ]}
      faqs={faqs}
      related={[
        { href: "/car-rental-with-driver", label: "Car with driver" },
        { href: "/pricing", label: "How pricing works" },
        { href: "/monthly-car-rental", label: "Monthly rental" },
        { href: "/routes", label: "Trips out of Dhaka" },
        { href: "/car-rental-dhaka", label: "Car rental Dhaka" },
        { href: "/airport-car-rental", label: "Airport transfer" },
        { href: "/booking", label: "Book with driver" },
      ]}
    />
  );
}
