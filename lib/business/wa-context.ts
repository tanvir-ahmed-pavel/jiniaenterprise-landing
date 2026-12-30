/** "/routes/dhaka-to-coxs-bazar" → "Cox’s Bazar". From the address, so the route texts stay out of the browser's download. */
function routeName(path: string): string | null {
  const slug = path.match(/^\/routes\/dhaka-to-([^/]+)/)?.[1];
  if (!slug) return null;
  if (slug === "coxs-bazar") return "Cox’s Bazar";
  return slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
}

/** What someone on this page most likely wants, in their own words. First match wins. */
const LINES: Array<[RegExp, string]> = [
  [/^\/airport-car-rental/, "I need an airport pickup or drop."],
  [/^\/(corporate-car-rental|clients)/, "I need cars with drivers for my company."],
  [/^\/embassy-delegation-transport/, "I need cars for a delegation."],
  [/^\/(monthly|long-term)-car-rental/, "I need a car and driver by the month."],
  [/^\/services\/wedding-car-rental/, "I need cars for a wedding."],
  [/^\/services\/event-transport/, "I need transport for an event."],
  [/^\/fleet\/bus/, "I need a 29-seat bus with a driver."],
  [/^\/fleet\/hiace-microbus/, "I need a microbus with a driver."],
  [/^\/fleet\/noah/, "I need a Noah with a driver."],
  [/^\/fleet\/prado/, "I need a Prado with a driver."],
  [/^\/fleet\/suv/, "I need an SUV with a driver."],
  [/^\/fleet\/sedan/, "I need a sedan with a driver."],
  [/^\/fleet\/luxury/, "I need a luxury car with a driver."],
  [/^\/(routes|car-rental-bangladesh)/, "I need a car for a trip outside Dhaka."],
];

const BLANKS = "\n\nDate: \nPickup from: \nGoing to: \nHow many people: ";
const BLANKS_BN = "\n\nতারিখ: \nকোথা থেকে: \nকোথায় যাবেন: \nকতজন: ";

/**
 * The WhatsApp message for the page a visitor is on. It opens with their need already written and four blanks to fill
 * in, so the desk can answer with a price and the visitor never has to think of what to write.
 */
export function whatsAppMessageFor(path: string): string {
  if (path === "/bn" || path.startsWith("/bn/")) return `আসসালামু আলাইকুম, ড্রাইভারসহ একটি গাড়ি ভাড়া লাগবে।${BLANKS_BN}`;
  const route = routeName(path);
  if (route) return `Hi Jinia, I need a car from Dhaka to ${route}.\n\nDate: \nPickup from: \nHow many days: \nHow many people: `;
  const line = LINES.find(([match]) => match.test(path))?.[1] ?? "I need a car with a driver.";
  return `Hi Jinia, ${line}${BLANKS}`;
}
