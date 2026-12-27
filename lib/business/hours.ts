/** Office hours in Dhaka, as in `businessIdentity.openingHours`: every day 9am–10pm. */
const OPENS = 9;
const CLOSES = 22;

export type DeskState = { open: boolean; closes?: string; opens?: string };

/** Is the office open at this moment, and when does that change? Dhaka is UTC+6 all year. */
export function deskState(now: Date = new Date()): DeskState {
  const hour = new Date(now.getTime() + 6 * 3600_000).getUTCHours();
  if (hour >= OPENS && hour < CLOSES) return { open: true, closes: `${CLOSES - 12}pm` };
  return { open: false, opens: hour < OPENS ? `${OPENS}am today` : `${OPENS}am tomorrow` };
}
