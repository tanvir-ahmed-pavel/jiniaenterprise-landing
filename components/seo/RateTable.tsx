import Link from "next/link";
import { taka, type RateRow } from "@/lib/vehicles/rates";

/** Words the table needs, so the Bangla pages can bring their own. */
export type RateWords = {
  car: string;
  people: string;
  rate: string;
  ask: string;
  empty: string;
  price: (n: number) => string;
  count: (n: number) => string;
  name?: (name: string) => string;
};

export const ENGLISH: RateWords = {
  car: "Car",
  people: "Passengers",
  rate: "Day rate from",
  ask: "Ask us",
  empty: "The price list is being updated. Message the desk for today’s rate.",
  price: taka,
  count: (n) => `Up to ${n}`,
};

/** A plain table of cars and day rates: easy to scan for people, easy to quote for search and AI tools. */
export function RateTable({ rows, caption, words = ENGLISH }: { rows: RateRow[]; caption: string; words?: RateWords }) {
  if (!rows.length) return <p className="rounded-[1.4rem] bg-paper-deep p-6 text-base text-ink/70">{words.empty}</p>;
  return (
    <div className="overflow-hidden rounded-[1.4rem] bg-paper-deep">
      <table className="w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="text-left text-xs text-ink/65">
            <th scope="col" className="px-4 py-4 font-semibold sm:px-6">{words.car}</th>
            <th scope="col" className="px-2 py-4 font-semibold sm:px-6">{words.people}</th>
            <th scope="col" className="px-4 py-4 text-right font-semibold sm:px-6">{words.rate}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.slug} className="border-t border-ink/10">
              <th scope="row" className="px-4 py-1 text-left font-normal sm:px-6">
                <Link
                  href={`/vehicles/${row.slug}`}
                  className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/15 decoration-2 underline-offset-4 transition-colors hover:decoration-gold"
                >
                  {(words.name ? words.name(row.name) : row.name).replace(/-(?=[\d০-৯])/g, "\u2011")}
                </Link>
              </th>
              <td className="whitespace-nowrap px-2 py-1 text-ink/70 sm:px-6">{words.count(row.passengers)}</td>
              <td className="whitespace-nowrap px-4 py-1 text-right font-heading text-base font-semibold tabular-nums tracking-[-0.02em] text-ink sm:px-6">
                {row.price ? words.price(row.price) : <span className="text-sm font-medium text-ink/65">{words.ask}</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** What the day rate covers. The same sentence wherever a rate is shown. */
export const RATE_NOTE =
  "Starting day rates with a driver, inside Dhaka. Fuel, hours, overtime and tolls are written in your quote before you say yes.";
