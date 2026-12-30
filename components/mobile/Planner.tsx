"use client";

import Image from "next/image";
import { ArrowRight, CalendarDays, ChevronRight, MapPin, Mountain, Navigation, PlaneLanding, Sun, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/brand/WhatsApp";
import { WhatsAppSend } from "@/components/brand/WhatsAppSend";
import { useRequest, classById } from "@/components/trip/RequestProvider";
import { outstations, places, tripTypes, vehicleClasses, type ClassId, type TripTypeId } from "@/lib/trip/data";
import { brief, fmtDate, placeShort } from "@/lib/trip/brief";
import { businessIdentity } from "@/lib/business/identity";
import { countWhatsApp } from "./TabBar";

const TRIPS: Array<{ id: TripTypeId; label: string; Icon: typeof Sun }> = [
  { id: "transfer", label: "Airport", Icon: PlaneLanding },
  { id: "day", label: "Full day", Icon: Sun },
  { id: "outstation", label: "Out of Dhaka", Icon: Mountain },
  { id: "monthly", label: "Monthly", Icon: CalendarDays },
  { id: "delegation", label: "Group", Icon: Users },
];

/** One line of the form: an icon, what it is, what is chosen. The phone's own picker opens on a tap. */
function Row({ icon, label, value, muted, children }: { icon?: React.ReactNode; label: string; value: string; muted?: boolean; children: React.ReactNode }) {
  return (
    <label className="relative flex min-h-14 items-center gap-3 px-4 focus-within:bg-paper-deep active:bg-paper-deep">
      {icon && <span aria-hidden className="flex w-6 shrink-0 justify-center text-gold-deep">{icon}</span>}
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-ink/60">{label}</span>
        <span className={`ph-mask block truncate text-base font-semibold ${muted ? "text-ink/55" : ""}`}>{value}</span>
      </span>
      <ChevronRight aria-hidden className="h-4 w-4 shrink-0 text-ink/35" />
      {children}
    </label>
  );
}
const field = "absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0 text-base";

/**
 * The phone version of the home page planner. Same request as the desktop one, laid out as a short form: tap the kind of
 * trip, change a line if it is wrong, send it on WhatsApp. Everything has a sensible start, so one tap is enough.
 */
export function Planner({ floors }: { floors: Record<ClassId, number | null> }) {
  const { req, set, setType, chooseModel } = useRequest();
  const [min, setMin] = useState("");
  useEffect(() => {
    const id = requestAnimationFrame(() => setMin(new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" })));
    return () => cancelAnimationFrame(id);
  }, []);

  const type = tripTypes.find((t) => t.id === req.type)!;
  const cls = classById(req.cls);
  const floor = floors[req.cls];
  const out = req.type === "outstation";
  const car = req.model?.name ?? `${cls.label}, ${cls.seats}`;

  return (
    <div className="md:hidden">
      <div role="radiogroup" aria-label="Kind of trip" className="grid grid-cols-5 gap-1.5">
        {TRIPS.map(({ id, label, Icon }) => {
          const on = req.type === id;
          return (
            <button key={id} type="button" role="radio" aria-checked={on} onClick={() => setType(id)} className={`flex min-h-[4.5rem] flex-col items-center justify-center gap-1.5 rounded-2xl px-0.5 text-center text-xs font-semibold leading-tight transition-colors ${on ? "bg-ink text-paper" : "bg-paper-deep text-ink/75 active:bg-tile-sand"}`}>
              <Icon aria-hidden className={`h-5 w-5 ${on ? "text-gold" : "text-gold-deep"}`} strokeWidth={1.9} />
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-3 divide-y divide-ink/10 overflow-hidden rounded-[1.4rem] bg-white ring-1 ring-ink/12">
        <Row icon={<Navigation className="h-[1.1rem] w-[1.1rem]" />} label="Pick me up at" value={placeShort(req.from)}>
          <select aria-label="Pick me up at" value={req.from} onChange={(e) => set({ from: e.target.value })} className={field}>
            {places.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
        </Row>
        <Row icon={<MapPin className="h-[1.1rem] w-[1.1rem]" />} label={req.type === "day" || req.type === "monthly" ? "Mostly around" : "Take me to"} value={placeShort(req.to)}>
          <select aria-label="Where to" value={req.to} onChange={(e) => set({ to: e.target.value })} className={field}>
            {(out ? outstations : places).map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
        </Row>
        <div className={type.count ? "grid grid-cols-2 divide-x divide-ink/10" : ""}>
          <Row icon={<CalendarDays className="h-[1.1rem] w-[1.1rem]" />} label="Date" value={req.date ? fmtDate(req.date) : "Not set"} muted={!req.date}>
            <input type="date" aria-label="Date" min={min || undefined} value={req.date} onChange={(e) => set({ date: e.target.value })} onClick={(e) => { try { e.currentTarget.showPicker(); } catch {} }} className={field} />
          </Row>
          {type.count && (
            <Row label={type.count.label} value={`${req.count} ${req.count === 1 ? type.count.unit[0] : type.count.unit[1]}`}>
              <select aria-label={type.count.label} value={req.count} onChange={(e) => set({ count: Number(e.target.value) })} className={field}>
                {Array.from({ length: type.count.max - type.count.min + 1 }, (_, i) => type.count!.min + i).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? type.count!.unit[0] : type.count!.unit[1]}</option>
                ))}
              </select>
            </Row>
          )}
        </div>
        <label className="relative flex min-h-[5rem] items-center gap-3 pr-4 focus-within:bg-paper-deep active:bg-paper-deep">
          <span className="relative ml-2 block h-[4.25rem] w-[6.5rem] shrink-0 rounded-2xl" style={{ backgroundColor: cls.tint }}>
            <Image src={req.model?.image ?? cls.image} alt="" fill sizes="104px" priority className="object-contain p-1" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-base font-semibold">{car}</span>
            <span className="block text-sm text-ink/65">{floor ? <>From <b className="font-semibold text-ink">৳{floor.toLocaleString("en-US")}</b> a day</> : "With driver"}</span>
          </span>
          <ChevronRight aria-hidden className="h-4 w-4 shrink-0 text-ink/35" />
          <select aria-label="Car" value={req.cls} onChange={(e) => { chooseModel(null); set({ cls: e.target.value as ClassId }); }} className={field}>
            {vehicleClasses.map((c) => (
              <option key={c.id} value={c.id}>{c.label}, {c.seats} people{floors[c.id] ? `, from ৳${floors[c.id]!.toLocaleString("en-US")}` : ""}</option>
            ))}
          </select>
        </label>
      </div>

      <WhatsAppSend
        number={businessIdentity.whatsapp}
        message={brief({ ...req, modelName: req.model?.name })}
        onSend={() => countWhatsApp("phone_planner")}
        className="mt-3 flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#0f7a41] text-base font-semibold text-white active:bg-[#0c6636]"
      >
        <WhatsAppIcon mono className="h-5 w-5" /> Get my price on WhatsApp
      </WhatsAppSend>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new CustomEvent("jinia:open-wizard", { detail: { step: 2 } }))}
        className="mt-1 flex h-12 w-full items-center justify-center gap-1.5 text-sm font-semibold"
      >
        No WhatsApp? Leave your number <ArrowRight aria-hidden className="h-4 w-4 text-gold-deep" />
      </button>
    </div>
  );
}
