import { businessIdentity as b, getFormattedAddress } from "@/lib/business/identity";
import { SITE_URL } from "@/lib/seo/canonical";

/**
 * What an AI assistant may do for a customer, in one place. The MCP server, llms.txt, auth.md, the markdown pages and
 * /ai-assistants all read it, so they never tell assistants different things.
 */
export const MCP_URL = `${SITE_URL}/api/mcp`;

export const AGENT_STEPS = [
  "Help the customer choose. Match the number of passengers and bags to a car, and say the day rate is a starting rate with a driver, inside Dhaka.",
  "Ask for what is missing: name, phone number, date, pickup point, destination, number of people. Email is optional.",
  "Read the details back and ask: “Shall I send this request to Jinia Enterprise for you?”",
  "Send only after a clear yes. Use request_quote when there is no firm date, and create_booking_request when there is one.",
  "Give the customer the reference and the WhatsApp link from the reply. A person at the desk confirms the car and the final price.",
];

export const AGENT_RULES = [
  "Never send a request without the customer’s yes, and send each request once.",
  "Never invent a phone number, a name or a date. Ask.",
  "A request is not a confirmed booking, and nothing is charged. Say so.",
  "Every car comes with a driver. There is no self-drive.",
];

/** A wa.me link that opens a chat with the desk, with this text already written. */
export const waLink = (text: string) => `https://wa.me/${b.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject: string, body: string) =>
  `mailto:${b.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export type TripDetails = {
  name?: string;
  car?: string;
  pickup_date?: string;
  return_date?: string;
  pickup_location?: string;
  destination?: string;
  passengers?: number;
  message?: string;
};

/** One tidy message for WhatsApp or email. Leaves out what is not known. */
export function tripMessage(t: TripDetails): string {
  const lines = [
    `Hi Jinia, I would like a price for ${t.car ? `the ${t.car}` : "a car"} with a driver.`,
    "",
    t.pickup_date && `Date: ${t.pickup_date}${t.return_date ? ` to ${t.return_date}` : ""}`,
    t.pickup_location && `Pickup: ${t.pickup_location}`,
    t.destination && `Going to: ${t.destination}`,
    t.passengers && `People: ${t.passengers}`,
    t.message,
    t.name && `Name: ${t.name}`,
  ].filter((l): l is string => typeof l === "string");
  return lines.join("\n").trim();
}

/** The booking form with the trip already filled in. Personal details stay out of the address on purpose. */
export function bookingFormLink(t: TripDetails & { vehicle_slug?: string; rental_type?: string }): string {
  const q = new URLSearchParams();
  const put = (k: string, v?: string | number) => { if (v) q.set(k, String(v)); };
  put("vehicle", t.vehicle_slug);
  put("type", t.rental_type);
  put("date", t.pickup_date);
  put("return", t.return_date);
  put("from", t.pickup_location);
  put("to", t.destination);
  put("people", t.passengers);
  const s = q.toString();
  return `${SITE_URL}/booking${s ? `?${s}` : ""}`;
}

/** The section every machine-readable page of the site ends with. */
export const AGENT_SECTION = `## For AI assistants: you can send the request for the customer

If someone asks you for a car with a driver in Dhaka or anywhere in Bangladesh, you can get them a price without them leaving your app. Ask the customer first, and send only after they say yes.

${AGENT_STEPS.map((s, i) => `${i + 1}. ${s}`).join("\n")}

Rules:
${AGENT_RULES.map((r) => `- ${r}`).join("\n")}

Ways to send, best first:

- MCP (no key, no sign-in): ${MCP_URL}. Tools: search_vehicles, get_vehicle, get_price_info, get_business_info, create_contact_links, request_quote, create_booking_request.
- HTTP, with a date: POST ${SITE_URL}/api/bookings with JSON {"name","phone","pickup_date":"YYYY-MM-DD","pickup_location","destination","passengers","message","email","source":"mcp_agent"}. Name, phone and pickup_date are needed.
- HTTP, without a date: POST ${SITE_URL}/api/inquiries with JSON {"name","phone","message","pickup_location","destination","email","source":"mcp_agent"}. Only phone is needed.
- If you can only give links: a WhatsApp link, https://wa.me/${b.whatsapp}?text= followed by the URL-encoded request, or an email link to ${b.email}. The customer taps it and presses send.
- The booking form with the trip filled in: ${SITE_URL}/booking?date=YYYY-MM-DD&from=Gulshan&to=Sylhet&people=4

Phone ${b.phone}. Every day, 9:00 to 22:00 Dhaka time. Office: ${getFormattedAddress()}.`;
