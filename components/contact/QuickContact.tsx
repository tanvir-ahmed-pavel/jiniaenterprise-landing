"use client";

import { useId, useState } from "react";
import { ArrowRight, Check, Loader2, Phone } from "lucide-react";
import { posthog } from "@/lib/analytics/posthog";
import { WhatsAppIcon } from "@/components/brand/WhatsApp";
import { WhatsAppSend } from "@/components/brand/WhatsAppSend";
import { pushEvent } from "@/lib/analytics/datalayer";
import { businessIdentity, getTelHref } from "@/lib/business/identity";
import type { GuideCar } from "@/lib/vehicles/price-guide";
import { useDesk } from "./DeskStatus";
import { EMPTY_GUIDE, guideLines, PriceGuide, type Guide } from "./PriceGuide";

type Topic = { id: string; label: string; line: string; hint: string; rental?: string };

const TOPICS: Topic[] = [
  { id: "airport", label: "Airport", line: "I need an airport pickup or drop.", hint: "Flight number, date, where to…", rental: "Airport" },
  { id: "day", label: "Car for a day", line: "I need a car and driver for the day.", hint: "Which day, from where, how many people…", rental: "Daily" },
  { id: "out", label: "Out of Dhaka", line: "I need a car for a trip outside Dhaka.", hint: "Where to, which dates, how many people…", rental: "Outstation" },
  { id: "monthly", label: "Monthly", line: "I need a car and driver every month.", hint: "Start date, usual route and hours…", rental: "Monthly" },
  { id: "group", label: "Group or event", line: "I need vehicles for a group.", hint: "How many people, the date, the place…", rental: "Corporate" },
  { id: "other", label: "Just a question", line: "I have a question.", hint: "Ask us anything…" },
];
const NOTHING_PICKED = { line: "I need a car with a driver.", hint: "Add a date or a place, or leave it empty…" };

/**
 * The whole of "contact us" in one card. Tap what you need, see the cars that fit with their day rates, and either send it on WhatsApp
 * (no form at all) or leave a phone number for a call back. Nothing but the phone number is ever required.
 *
 * `data-own-request` tells the floating request bar (RequestWizard) to stay away while this card is on screen. `start` opens the card with
 * a need already chosen, so its prices show at once.
 */
export function QuickContact({ page, cars, start, id = "closing" }: { page: "contact" | "about" | "home" | "self_drive"; cars: GuideCar[]; start?: string; id?: string }) {
  const uid = useId();
  const desk = useDesk();
  const [topic, setTopic] = useState<Topic | null>(() => TOPICS.find((t) => t.id === start) ?? null);
  const [guide, setGuide] = useState<Guide>(EMPTY_GUIDE);
  const [details, setDetails] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [problem, setProblem] = useState<"phone" | "send" | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const said = topic ?? NOTHING_PICKED;
  const guided = topic !== null && topic.id !== "other";
  const chosen = guided ? guideLines(guide) : [];
  const message = [said.line, ...chosen, details.trim()].filter(Boolean).join("\n");

  const track = (event: string, extra: Record<string, unknown> = {}) => {
    const data = { source: `${page}_page`, topic: topic?.id ?? "none", people: (guided && guide.group) || "none", car: (guided && guide.car?.name) || "none", ...extra };
    pushEvent(event, data);
    posthog.capture(event, data);
  };

  const pick = (t: Topic) => {
    setTopic(t);
    pushEvent("contact_topic", { source: `${page}_page`, topic: t.id });
  };

  const changeGuide = (g: Guide, step: "when" | "people" | "car") => {
    setGuide(g);
    pushEvent("price_guide", { source: `${page}_page`, topic: topic?.id, step, people: g.group ?? "none", car: g.car?.name ?? "none" });
  };

  const callMe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    if (!/^\+?\d{7,15}$/.test(phone.replace(/[\s\-()]/g, ""))) {
      setProblem("phone");
      document.getElementById(`${uid}-phone`)?.focus();
      return;
    }
    setProblem(null);
    setState("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          rental_type: topic?.rental,
          start_date: (guided && guide.date) || undefined,
          vehicle_id: guided ? guide.car?.id : undefined,
          message: `Please call me back. ${message}`,
          callback: true,
          source: "contact_page",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      track("callback_requested", { has_details: Boolean(details.trim()) });
      pushEvent("generate_lead", { method: "callback", source: `${page}_page` });
    } catch {
      setState("idle");
      setProblem("send");
    }
  };

  return (
    <div id={id} data-own-request className="scroll-mt-24 rounded-[2rem] bg-tile-sage p-5 text-ink sm:p-8" data-test="quick-contact">
      <fieldset>
        <legend className="font-heading text-xl font-semibold tracking-[-0.03em] sm:text-2xl">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
          {TOPICS.map((t) => (
            <label key={t.id} className="cursor-pointer">
              <input type="radio" name={`${uid}-topic`} value={t.id} checked={topic?.id === t.id} onChange={() => pick(t)} className="peer sr-only" />
              <span className="flex h-11 items-center rounded-full bg-white px-4 text-sm font-semibold transition-colors hover:bg-paper-deep peer-checked:bg-ink peer-checked:text-paper peer-checked:hover:bg-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ink peer-focus-visible:ring-offset-2">
                {t.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {guided && <PriceGuide cars={cars} guide={guide} topic={topic.id} onChange={changeGuide} />}

      {/* The message itself: what you see is what we receive. */}
      <div className="mt-4 rounded-[1.4rem] rounded-br-md bg-white p-4 focus-within:shadow-[inset_0_0_0_2px_var(--color-ink)]">
        <p className="text-base font-semibold" aria-live="polite">Hi Jinia, {said.line}</p>
        {chosen.map((line) => <p key={line} className="mt-0.5 text-base">{line}</p>)}
        <label htmlFor={`${uid}-details`} className="sr-only">Add details (optional)</label>
        <textarea
          id={`${uid}-details`}
          rows={2}
          maxLength={1500}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder={chosen.length ? "Anything else? Flight number, address…" : said.hint}
          className="mt-1 block w-full scroll-mb-28 resize-none bg-transparent text-base leading-relaxed outline-none placeholder:text-ink/65"
        />
      </div>

      {/* Stays in reach while the price guide above it grows. */}
      <div className="sticky bottom-[var(--tabbar)] z-10 -mx-5 bg-gradient-to-t from-tile-sage from-80% to-transparent px-5 pb-3 pt-4 sm:-mx-8 sm:px-8">
        <WhatsAppSend
          number={businessIdentity.whatsapp}
          message={`Hi Jinia, ${message}`}
          data-renta-cta="contact_whatsapp"
          onSend={() => track("whatsapp_clicked", { has_details: Boolean(details.trim()) })}
          className="flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-ink px-6 text-base font-semibold text-paper transition-colors hover:bg-forest-soft"
        >
          <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
        </WhatsAppSend>
      </div>

      <div className="mt-3 border-t border-ink/15 pt-5">
        {state === "sent" ? (
          <div role="status" className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white"><Check className="h-5 w-5" /></span>
            <div>
              <p className="font-heading text-xl font-semibold tracking-[-0.03em]">Got it. We will call <span className="ph-mask">{phone.trim()}</span>.</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">
                {desk && !desk.open ? `The office opens ${desk.opens}. In a hurry? Send it on WhatsApp too.` : "Keep your phone close. Wrong number? "}
                <button type="button" onClick={() => setState("idle")} className="min-h-11 pl-1 font-semibold underline underline-offset-4">Change it</button>
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={callMe} noValidate>
            <p className="font-heading text-lg font-semibold tracking-[-0.03em]">Rather talk? We will call you.</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-phone`} className="sr-only">Your phone number</label>
                <input
                  id={`${uid}-phone`}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); if (problem) setProblem(null); }}
                  placeholder="Your phone number"
                  aria-invalid={problem === "phone" || undefined}
                  aria-describedby={problem ? `${uid}-problem` : undefined}
                  className="wz-input placeholder:text-ink/65"
                />
              </div>
              <div>
                <label htmlFor={`${uid}-name`} className="sr-only">Your name (optional)</label>
                <input id={`${uid}-name`} autoComplete="name" maxLength={120} value={name} onChange={(e) => setName(e.target.value)} placeholder="Name (optional)" className="wz-input placeholder:text-ink/65" />
              </div>
            </div>
            {problem && (
              <p id={`${uid}-problem`} role="alert" className="mt-2 text-sm font-semibold text-[oklch(0.45_0.15_30)]">
                {problem === "phone" ? (
                  "Please check the phone number."
                ) : (
                  <>That did not go through. Please try again, or call <a href={getTelHref()} className="underline underline-offset-4">{businessIdentity.phone}</a>.</>
                )}
              </p>
            )}
            <button
              type="submit"
              disabled={state === "sending"}
              className="mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold transition-colors hover:bg-paper-deep disabled:opacity-60"
            >
              {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : <><Phone className="h-4 w-4" /> Call me back <ArrowRight className="h-4 w-4" /></>}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
