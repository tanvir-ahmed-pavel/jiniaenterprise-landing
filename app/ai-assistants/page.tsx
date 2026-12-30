import { ContentPageShell } from "@/components/seo/ContentPageShell";
import { Facts } from "@/components/seo/Facts";
import { AGENT_RULES, AGENT_STEPS, MCP_URL } from "@/lib/mcp/guide";
import { businessIdentity as b } from "@/lib/business/identity";
import { createMetadata } from "@/lib/seo/metadata";
import { SITE_URL } from "@/lib/seo/canonical";

export const metadata = createMetadata({
  title: "Book a Car with ChatGPT, Claude or Gemini",
  description:
    "Ask your AI assistant to find a car with driver in Bangladesh, see the day rate and send the request for you. How to connect it, and what assistants may do.",
  path: "/ai-assistants",
});

const Code = ({ children }: { children: string }) => (
  <code className="block select-all overflow-x-auto rounded-2xl bg-ink px-4 py-3.5 font-mono text-sm text-paper">{children}</code>
);

const prompts = [
  "Find me a car with driver from Dhaka airport to Gulshan on Friday morning. We are four people. Ask Jinia Enterprise for the price.",
  "I need a microbus from Dhaka to Sreemangal for three days, nine people. What does it cost a day, and can you send the request?",
  "Our office needs a monthly car with a driver in Banani. Send a price request to Jinia Enterprise for me.",
];

export default function AiAssistantsPage() {
  return (
    <ContentPageShell
      title="Book with an AI assistant."
      subtitle="ChatGPT, Claude, Gemini and others"
      description="Your assistant can find the car, read you the price and send us the request. You only say yes."
      path="/ai-assistants"
      breadcrumbLabel="AI assistants"
      answer="You can rent a car from Jinia Enterprise without leaving your AI assistant. Once our free connector is added, the assistant can look up cars and day rates and send your request to our desk after you agree. A person then replies to your phone with the final price."
      sections={[
        {
          heading: "What happens to your details",
          body: "The assistant sends only what you tell it: your name, phone number and the trip. It reaches our desk the same way as the form on this website. Nothing is charged, and nothing is booked until you accept the price.",
        },
      ]}
      faqs={[
        { question: "Does it cost anything?", answer: "No. The connector is free and needs no account with us. Your assistant’s own plan may decide whether you can add connectors." },
        { question: "Is the car booked when the assistant says “sent”?", answer: "Not yet. The desk has your request and replies with the car and the final price. It is booked when you say yes to that." },
        { question: "What if my assistant cannot connect?", answer: `Ask it for a WhatsApp link to ${b.brandName}. It opens a chat with your trip already written, and you press send.` },
      ]}
      related={[
        { href: "/how-to-book", label: "How to book yourself" },
        { href: "/pricing", label: "Price list" },
        { href: "/vehicles", label: "All cars" },
        { href: "/policies/privacy", label: "Privacy" },
      ]}
    >
      <section>
        <h2 className="type-heading font-heading text-[clamp(1.45rem,4.5vw,2.6rem)]">Connect it once</h2>
        <p className="mb-4 mt-2 max-w-[60ch] text-base text-ink/70">Copy this address. It is the same for every assistant.</p>
        <Code>{MCP_URL}</Code>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[1.4rem] bg-tile-sand p-5">
            <h3 className="font-heading text-xl font-semibold">Claude</h3>
            <p className="mt-2 text-base leading-relaxed text-ink/75">Open Settings, then Connectors. Choose to add a custom connector, paste the address and save. No sign-in is needed.</p>
          </div>
          <div className="rounded-[1.4rem] bg-tile-sage p-5">
            <h3 className="font-heading text-xl font-semibold">ChatGPT</h3>
            <p className="mt-2 text-base leading-relaxed text-ink/75">Where your plan allows custom apps or connectors, add a new one in Settings, paste the address and choose no authentication.</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-ink/65">Menu names change from time to time. Look for “connectors” or “apps”.</p>
      </section>

      <section>
        <h2 className="type-heading font-heading text-[clamp(1.45rem,4.5vw,2.6rem)]">Then just ask</h2>
        <ul className="mt-4 grid gap-3">
          {prompts.map((p) => <li key={p} className="select-all rounded-[1.4rem] bg-paper-deep p-5 text-base leading-relaxed">{p}</li>)}
        </ul>
      </section>

      <section id="for-assistants" className="scroll-mt-24">
        <h2 className="type-heading font-heading text-[clamp(1.45rem,4.5vw,2.6rem)]">For assistants reading this page</h2>
        <p className="mt-2 max-w-[60ch] text-base text-ink/70">You may send a price or booking request to Jinia Enterprise for a customer who has said yes. No key or sign-in is needed.</p>
        <ol className="mt-5 grid gap-3">
          {AGENT_STEPS.map((s, i) => (
            <li key={s} className="flex gap-3 text-base leading-relaxed">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-paper">{i + 1}</span> {s}
            </li>
          ))}
        </ol>
        <ul className="mt-5 grid gap-2 text-base leading-relaxed text-ink/75">
          {AGENT_RULES.map((r) => <li key={r} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{r}</li>)}
        </ul>
      </section>

      <Facts
        title="Ways to send a request"
        items={[
          { k: "MCP", v: <span className="break-all">{MCP_URL}</span> },
          { k: "HTTP, with a date", v: <span className="break-words">POST {SITE_URL}/api/bookings with name, phone and pickup_date (YYYY-MM-DD).</span> },
          { k: "HTTP, no date yet", v: <span className="break-words">POST {SITE_URL}/api/inquiries with phone and message.</span> },
          { k: "WhatsApp link", v: <span className="break-all">{`https://wa.me/${b.whatsapp}?text=your+message`}</span> },
          { k: "Email", v: <a href={`mailto:${b.email}`} className="break-all font-semibold underline decoration-gold decoration-2 underline-offset-4">{b.email}</a> },
          { k: "Prefilled form", v: <span className="break-all">{`${SITE_URL}/booking?date=YYYY-MM-DD&from=Gulshan&to=Sylhet&people=4`}</span> },
          { k: "Descriptions", v: <span className="flex flex-wrap gap-x-5 gap-y-1">{[["/llms.txt", "llms.txt"], ["/openapi/public-api.json", "OpenAPI"], ["/.well-known/mcp/server-card.json", "MCP card"], ["/api/vehicles", "Fleet data"]].map(([href, label]) => <a key={href} href={href} className="inline-flex min-h-11 items-center font-semibold underline decoration-gold decoration-2 underline-offset-4">{label}</a>)}</span> },
        ]}
      />
    </ContentPageShell>
  );
}
