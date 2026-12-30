import Link from "next/link";
import { ContentPageShell } from "@/components/seo/ContentPageShell";
import { Facts } from "@/components/seo/Facts";
import { businessIdentity as b } from "@/lib/business/identity";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "How to Rent a Car in Dhaka, Step by Step",
  description:
    "How to rent a car with a driver in Dhaka: what to send on WhatsApp, what the written quote includes, how to pay, and what happens before pickup.",
  path: "/how-to-book",
});

const steps: Array<[string, string]> = [
  ["Send the trip", "Message us on WhatsApp, call, or fill in the form. Say the date, the pickup point, where you are going and how many people. If you do not know the date yet, say so."],
  ["Get one written price", "A person replies, usually within the hour. The quote names the car and sets out the hours, fuel, tolls and overtime."],
  ["Say yes", "Reply to the quote to hold the car. There is no deposit to ask for a price."],
  ["Get the driver’s details", "Before pickup you receive the driver’s name, phone number and the car’s plate number."],
  ["Travel, then pay", "Pay by card, bKash or cash as agreed in your quote. Companies on an agreement are billed monthly."],
];

export default function HowToBookPage() {
  return (
    <ContentPageShell
      title="How to book a car."
      subtitle="Five short steps"
      description="From the first message to the driver at your door."
      path="/how-to-book"
      breadcrumbLabel="How to book"
      answer={`To rent a car with a driver in Dhaka, message ${b.brandName} on WhatsApp at ${b.phone} with your date, pickup point, destination and number of people. You get one written price, usually within the hour, and you book by replying yes. The desk is open every day from 9am to 10pm.`}
      sections={[
        {
          heading: "Book early for these dates",
          body: "Eid, the winter wedding season, long weekends and big conferences fill up first. For those, write as soon as you know the date. For a normal weekday, the day before is usually enough, and same-day cars depend on what is free.",
        },
        {
          heading: "Landing late or leaving before dawn?",
          body: "The desk answers from 9am to 10pm, but cars run outside those hours when they are booked ahead. Send your flight number and book during the day.",
        },
        {
          heading: "Changing or cancelling",
          body: "Tell us as early as you can. The cancellation policy explains what applies, and your quote repeats it for your trip.",
        },
      ]}
      faqs={[
        { question: "Do I need to pay before the trip?", answer: "Asking for a price costs nothing and needs no deposit. How and when you pay is written in your quote." },
        { question: "What documents do I need?", answer: "None to get a price. Every car comes with our driver, so we do not ask for a driving licence. For a company booking, send the billing name and address." },
        { question: "Can I book from outside Bangladesh?", answer: "Yes. WhatsApp works from anywhere. Send your flight number, and keep a phone that works on WhatsApp after you land." },
        { question: "Can I book for someone else?", answer: "Yes. Send the passenger’s name and phone number, and tell us who should receive the driver’s details." },
        { question: "Can my AI assistant book for me?", answer: "Yes. ChatGPT, Claude and other assistants that can use our tools or website may send a request for you after you say yes. The page “Book with an AI assistant” explains how." },
      ]}
      related={[
        { href: "/pricing", label: "Price list" },
        { href: "/vehicles", label: "Choose a car" },
        { href: "/booking", label: "Booking form" },
        { href: "/safety", label: "Safety and drivers" },
        { href: "/ai-assistants", label: "Book with an AI assistant" },
        { href: "/policies/cancellation-policy", label: "Cancellation policy" },
      ]}
    >
      <ol className="grid gap-6">
        {steps.map(([t, d], i) => (
          <li key={t} className="flex gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-paper">{i + 1}</span>
            <div>
              <h2 className="type-heading font-heading text-xl leading-9">{t}</h2>
              <p className="max-w-[60ch] text-base leading-relaxed text-ink/70">{d}</p>
            </div>
          </li>
        ))}
      </ol>
      <Facts
        title="What to send"
        items={[
          { k: "Date and time", v: "When the car should arrive, and how many days you need it." },
          { k: "Pickup and drop", v: "The area or address. For the airport, the flight number." },
          { k: "People and bags", v: "This decides the car. Count large suitcases." },
          { k: "Car, if you have one in mind", v: <>See <Link href="/vehicles" className="font-semibold underline decoration-gold decoration-2 underline-offset-4">all cars with rates</Link>.</> },
          { k: "Billing name", v: "Only for companies." },
        ]}
      />
    </ContentPageShell>
  );
}
