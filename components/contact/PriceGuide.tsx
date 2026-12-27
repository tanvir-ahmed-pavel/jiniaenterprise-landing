"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import type { GuideCar } from "@/lib/vehicles/price-guide";

type Group = { id: string; label: string; min: number; max: number };
const GROUPS: Group[] = [
  { id: "1-4", label: "1–4", min: 1, max: 4 },
  { id: "5-6", label: "5–6", min: 5, max: 6 },
  { id: "7-11", label: "7–11", min: 7, max: 11 },
  { id: "12-28", label: "12–28", min: 12, max: 28 },
  { id: "29+", label: "29+", min: 29, max: Infinity },
];

export type Guide = { group: string | null; car: GuideCar | null; when: "today" | "tomorrow" | "pick" | null; date: string };
export const EMPTY_GUIDE: Guide = { group: null, car: null, when: null, date: "" };

const taka = (n: number) => `৳${n.toLocaleString("en-US")}`;
/** yyyy-mm-dd in Dhaka, `ahead` days from now. */
const dhakaDay = (ahead = 0) => new Date(Date.now() + (6 + ahead * 24) * 3600_000).toISOString().slice(0, 10);
const spoken = (ymd: string) => new Date(`${ymd}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** What the guide adds to the message, a line each. */
export function guideLines(g: Guide): string[] {
  const group = GROUPS.find((x) => x.id === g.group);
  return [
    g.date && `Date: ${spoken(g.date)}`,
    group && `People: ${group.label}`,
    g.car && `Car: ${g.car.name} (day rate from ${taka(g.car.price)})`,
  ].filter((x): x is string => Boolean(x));
}

/** The cars that carry this many people without paying for a much bigger one. */
const carsFor = (cars: GuideCar[], g: Group) => cars.filter((c) => c.carries >= g.min && c.carries <= g.max);

const pill =
  "flex h-11 items-center rounded-full bg-white px-3 text-sm sm:px-4 font-semibold transition-colors hover:bg-paper-deep peer-checked:bg-ink peer-checked:text-paper peer-checked:hover:bg-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ink peer-focus-visible:ring-offset-2";

/** When, how many people, and straight away the cars that fit with their published day rates. Every step is optional. */
export function PriceGuide({ cars, guide, topic, onChange }: { cars: GuideCar[]; guide: Guide; topic: string; onChange: (g: Guide, step: "when" | "people" | "car") => void }) {
  const uid = useId();
  const [today] = useState(() => dhakaDay());
  const group = GROUPS.find((g) => g.id === guide.group);
  const fits = group ? carsFor(cars, group) : [];
  const bigger = group && (topic === "airport" || topic === "out") ? GROUPS[GROUPS.indexOf(group) + 1] : undefined;
  const setGroup = (id: string) => onChange({ ...guide, group: id, car: null }, "people");

  return (
    <div className="mt-5 space-y-5" data-test="price-guide">
      <fieldset>
        <legend className="text-sm font-semibold">How many people?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <label key={g.id} className="cursor-pointer">
              <input type="radio" name={`${uid}-people`} checked={guide.group === g.id} onChange={() => setGroup(g.id)} className="peer sr-only" />
              <span className={pill}>{g.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {group && (
        <div aria-live="polite">
          {fits.length > 0 ? (
            <>
              <p className="font-heading text-lg font-semibold tracking-[-0.03em]">
                {fits.length === 1 ? "This one fits" : `${fits.length} cars fit`}, from {taka(fits[0].price)} a day
              </p>
              <ul className="scrollbar-none -mx-5 mt-3 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:scroll-px-8 sm:px-8">
                {fits.map((c) => {
                  const on = guide.car?.id === c.id;
                  return (
                    <li key={c.id} className="w-40 shrink-0 snap-start sm:w-44">
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => onChange({ ...guide, car: on ? null : c }, "car")}
                        className={`relative flex h-full w-full flex-col rounded-[1.2rem] bg-white p-3 text-left transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${on ? "shadow-[inset_0_0_0_2px_var(--color-ink)]" : "hover:shadow-[inset_0_0_0_1px_var(--color-ink)]"}`}
                      >
                        <span className="relative block aspect-[3/2] w-full">
                          {c.photo && <Image src={c.photo} alt="" fill sizes="11rem" className="object-contain" />}
                        </span>
                        {on && <span className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-paper"><Check className="h-3.5 w-3.5" /></span>}
                        <span className="mt-2 text-sm font-semibold leading-snug">{c.name}</span>
                        <span className="mt-auto pt-1 text-sm text-ink/70">from <strong className="font-semibold text-ink">{taka(c.price)}</strong> a day</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                {topic === "monthly" ? "Day rates, with driver. A monthly price is worked out for you." : "Starting day rates, with driver. We confirm the exact price for your trip."}
                {bigger && carsFor(cars, bigger).length > 0 && (
                  <>
                    {" "}
                    <button type="button" onClick={() => setGroup(bigger.id)} className="min-h-11 font-semibold text-ink underline underline-offset-4">Lots of luggage? See bigger cars</button>
                  </>
                )}
              </p>
            </>
          ) : (
            <p className="rounded-[1.2rem] bg-white p-4 text-base leading-relaxed">
              {group.max === Infinity ? "That needs more than one vehicle. Send this and we will plan it and price it with you." : "Send this and we will find the right car and price it for you."}
            </p>
          )}
        </div>
      )}

      <fieldset>
        <legend className="text-sm font-semibold">{topic === "monthly" ? "Starting when?" : "When?"}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {([["today", "Today"], ["tomorrow", "Tomorrow"], ["pick", "Pick a date"]] as const).map(([id, label]) => (
            <label key={id} className="cursor-pointer">
              <input
                type="radio"
                name={`${uid}-when`}
                checked={guide.when === id}
                onChange={() => onChange({ ...guide, when: id, date: id === "pick" ? "" : dhakaDay(id === "today" ? 0 : 1) }, "when")}
                className="peer sr-only"
              />
              <span className={pill}>{label}</span>
            </label>
          ))}
        </div>
        {guide.when === "pick" && (
          <div className="mt-2 max-w-60">
            <label htmlFor={`${uid}-date`} className="sr-only">Date</label>
            <input
              id={`${uid}-date`}
              type="date"
              min={today}
              value={guide.date}
              onChange={(e) => onChange({ ...guide, date: e.target.value }, "when")}
              className="wz-input wz-date"
            />
          </div>
        )}
      </fieldset>
    </div>
  );
}
