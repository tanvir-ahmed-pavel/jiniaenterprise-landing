/** Office hours in Dhaka, as printed on the site: Sat–Thu 9am–8pm, Fri 10am–6pm. */
const hoursOn = (day: number): [number, number] => (day === 5 ? [10, 18] : [9, 20]);
const label = (h: number) => (h === 12 ? "12pm" : h > 12 ? `${h - 12}pm` : `${h}am`);

export type DeskState = { open: boolean; closes?: string; opens?: string };

/** Is the office open at this moment, and when does that change? Dhaka is UTC+6 all year. */
export function deskState(now: Date = new Date()): DeskState {
  const dhaka = new Date(now.getTime() + 6 * 3600_000);
  const day = dhaka.getUTCDay();
  const hour = dhaka.getUTCHours();
  const [from, to] = hoursOn(day);
  if (hour >= from && hour < to) return { open: true, closes: label(to) };
  if (hour < from) return { open: false, opens: `${label(from)} today` };
  return { open: false, opens: `${label(hoursOn((day + 1) % 7)[0])} tomorrow` };
}
