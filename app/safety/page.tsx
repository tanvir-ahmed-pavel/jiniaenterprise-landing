import { ContentPageShell } from "@/components/seo/ContentPageShell";
import { Facts } from "@/components/seo/Facts";
import { businessIdentity as b } from "@/lib/business/identity";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Safe Car Rental in Dhaka: Our Drivers and Cars",
  description:
    "How Jinia Enterprise checks its drivers and cars in Dhaka: BRTA licences, police verification, daily car checks, and what we do if a car breaks down.",
  path: "/safety",
});

export default function SafetyPage() {
  return (
    <ContentPageShell
      title="Safety and drivers."
      subtitle="Who drives you, and in what"
      description="What we check before a car leaves, and what happens if something goes wrong."
      path="/safety"
      breadcrumbLabel="Safety"
      answer={`Every car from ${b.brandName} comes with a BRTA-licensed, police-verified driver. The AC, tyres, engine and cleanliness of each car are checked daily. Before pickup you get the driver’s name, phone number and the plate number, so you know who is coming.`}
      sections={[
        {
          heading: "If the car has a problem on the road",
          body: "Call the driver first, then the desk. We arrange help or a replacement car as available. The desk answers from 9am to 10pm. Outside those hours the driver’s number, sent before pickup, is your first contact. If your company needs a guaranteed backup car, we write it into the agreement.",
        },
        {
          heading: "Travelling alone or at night",
          body: "Share the driver’s name and the plate number with someone you trust. Check the plate before you get in. If the car or the driver does not match our message, do not get in, and call us.",
        },
        {
          heading: "Children in the car",
          body: "Ask about a child seat when you request the car. We confirm in writing whether we can provide one for your date. You can also bring your own.",
        },
        {
          heading: "Long trips",
          body: "On a long drive the driver needs rest stops, and on an overnight trip a place to sleep. The driver’s stay is part of an overnight quote. Please do not ask a driver to go through the night after a full day at the wheel.",
        },
        {
          heading: "In an emergency",
          body: "Call 999. It is the free national number for police, ambulance and fire service in Bangladesh. Then call us.",
        },
      ]}
      faqs={[
        { question: "Are your drivers verified?", answer: "Yes. Our drivers hold a BRTA licence and are police-verified. You receive the driver’s name and phone number before pickup." },
        { question: "What if my car breaks down?", answer: "Call the driver, then the desk. We arrange help or a replacement car as available." },
        { question: "Is the car insured?", answer: "Insurance differs by car. Ask when you book, and we tell you in writing what applies to the car on your quote." },
        { question: "Can I complain about a driver?", answer: `Yes, and please do. Call ${b.phone} or write to ${b.email} with the date and the plate number.` },
      ]}
      related={[
        { href: "/how-to-book", label: "How to book" },
        { href: "/about", label: "About us" },
        { href: "/policies/rental-terms", label: "Rental terms" },
        { href: "/corporate-car-rental", label: "Standards for companies" },
        { href: "/contact", label: "Contact" },
      ]}
    >
      <Facts
        title="What we check"
        items={[
          { k: "Licence", v: "A valid BRTA driving licence." },
          { k: "Background", v: "Police verification." },
          { k: "Route", v: "The driver is briefed on the route before leaving." },
          { k: "Car, every day", v: "AC, tyres, engine and cleanliness." },
          { k: "Who is coming", v: "Driver’s name, phone number and plate number, sent before pickup." },
        ]}
      />
    </ContentPageShell>
  );
}
