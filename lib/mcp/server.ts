import { businessIdentity as b } from "@/lib/business/identity";
import { SITE_URL } from "@/lib/seo/canonical";
import { bookingProblem, createBookingRequest } from "@/lib/bookings/create";
import { createLead } from "@/lib/bookings/lead";
import { StoreError } from "@/lib/renta/renta-store";
import { getFleetRows, type FleetRow } from "@/lib/vehicles/store";
import { routes } from "@/content/routes";
import { AGENT_RULES, AGENT_STEPS, bookingFormLink, mailLink, tripMessage, waLink } from "@/lib/mcp/guide";
import { getFormattedAddress } from "@/lib/business/identity";
import { siteFaqs } from "@/lib/seo/content";

/**
 * Model Context Protocol server for Jinia Enterprise. Agents use it to find a
 * car, read its details and send a price or booking request. It serves the same fleet
 * data and runs the same booking checks and storage as the website form.
 */

const PROTOCOL_VERSION = "2025-06-18";
const SUPPORTED_VERSIONS = ["2025-06-18", "2025-03-26"];
const SERVER_VERSION = "1.1.0";

const RENTAL_TYPES = ["daily", "weekly", "monthly", "corporate", "airport"] as const;

/** Description text from the admin, with any HTML removed. */
const plain = (s: string | null | undefined) => (s ?? "").replace(/<[^>]*>/g, "").trim();
const vehicleUrl = (slug: string) => `${SITE_URL}/vehicles/${slug}`;
const contactLine = `Call ${b.phone} or WhatsApp ${b.whatsapp}.`;

function summary(r: FleetRow) {
  return {
    name: r.name,
    slug: r.slug,
    url: vehicleUrl(r.slug),
    seats: r.seats,
    day_rate_bdt: r.starting_price ?? null,
    rate_status: r.starting_price ? "published" : "quote_required",
    features: r.features ?? [],
    rental_types: r.rental_types ?? [],
  };
}

async function findVehicle(slug: string): Promise<FleetRow | undefined> {
  const rows = await getFleetRows();
  return rows.find((r) => r.slug === slug);
}

/** Tells the office where the request came from. */
const VIA = "Sent by the customer’s AI assistant, with their yes.";

function tripOf(args: Record<string, unknown>, vehicle?: FleetRow) {
  const text = (k: string) => (typeof args[k] === "string" ? (args[k] as string).trim() || undefined : undefined);
  return {
    name: text("name"),
    car: vehicle?.name.trim(),
    pickup_date: text("pickup_date"),
    return_date: text("return_date"),
    pickup_location: text("pickup_location"),
    destination: text("destination"),
    passengers: typeof args.passengers === "number" ? args.passengers : undefined,
    message: text("message"),
  };
}

type ToolResult = {
  content: Array<{ type: "text"; text: string }>;
  structuredContent?: Record<string, unknown>;
  isError?: boolean;
};

const ok = (data: Record<string, unknown>): ToolResult => ({
  content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
  structuredContent: data,
});

const fail = (message: string): ToolResult => ({
  content: [{ type: "text", text: message }],
  isError: true,
});

type Tool = {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations: Record<string, unknown>;
  run: (args: Record<string, unknown>) => Promise<ToolResult>;
};

const READ = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
/** Sends a message to the office: not a read, removes nothing, and sending twice makes two requests. */
const SEND = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true };

const strOf = (args: Record<string, unknown>) => (k: string) => (typeof args[k] === "string" ? (args[k] as string).trim() || undefined : undefined);

const DATE_FIELD = { type: "string", pattern: "^\\d{4}-\\d{2}-\\d{2}$" };
const PEOPLE_FIELD = { type: "integer", minimum: 1, maximum: 500, description: "How many people will travel." };
/** The customer's yes, asked for in the chat and passed on here. Both sending tools refuse without it. */
const CONFIRMED_FIELD = {
  type: "boolean",
  description: "True only when the customer has seen the details in this chat and said yes to sending them to Jinia Enterprise.",
};
const NEEDS_YES =
  "Not sent. Show the customer the details, ask whether to send them to Jinia Enterprise, and call again with customer_confirmed: true after they say yes.";

/** A refusal from the store in its own words; anything else becomes a way to reach a person. */
function sendFailure(error: unknown, link: string): ToolResult {
  if (error instanceof StoreError && error.status === 422) {
    const message = (error.body as { message?: string } | undefined)?.message;
    if (message) return fail(message);
  }
  console.error("MCP request failed:", error);
  return fail(`The request could not be sent just now. Give the customer this WhatsApp link instead, with the details already written: ${link} . ${contactLine}`);
}

const TOOLS: Tool[] = [
  {
    name: "search_vehicles",
    title: "Find a car with driver",
    description:
      "List the cars Jinia Enterprise rents with a driver in Dhaka and across Bangladesh. The seat count includes the driver, so for six passengers ask for at least seven seats. Filter by seats, rental type or a maximum day rate. Each car has its own page at the url field.",
    inputSchema: {
      type: "object",
      properties: {
        min_seats: { type: "integer", minimum: 1, description: "Only cars with at least this many seats, the driver’s seat included." },
        rental_type: { type: "string", enum: [...RENTAL_TYPES], description: "Only cars offered for this hire type." },
        max_day_rate_bdt: { type: "number", minimum: 0, description: "Only cars with a published day rate at or below this (BDT)." },
      },
      additionalProperties: false,
    },
    annotations: READ,
    run: async (args) => {
      const minSeats = typeof args.min_seats === "number" ? args.min_seats : 0;
      const rental = typeof args.rental_type === "string" ? args.rental_type.toLowerCase() : "";
      const maxRate = typeof args.max_day_rate_bdt === "number" ? args.max_day_rate_bdt : 0;
      // Any car can meet a flight, so "airport" does not narrow the list.
      const rows = await getFleetRows();
      const list = rows
        .filter((r) => r.seats >= minSeats)
        .filter((r) => !rental || rental === "airport" || (r.rental_types ?? []).some((t) => t.toLowerCase() === rental))
        .filter((r) => !maxRate || (r.starting_price != null && r.starting_price <= maxRate))
        .map(summary);
      return ok({ count: list.length, vehicles: list });
    },
  },
  {
    name: "get_vehicle",
    title: "Read one car's details",
    description:
      "Get one car's full details by its slug: seats, features, day rate (or that a quote is required), model year, engine, transmission, fuel, colour, luggage, insurance and its page url.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", minLength: 1, description: "The car's slug, for example toyota-axio." },
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: READ,
    run: async (args) => {
      const slug = String(args.slug ?? "").trim();
      const r = await findVehicle(slug);
      if (!r) return fail(`No active car has the slug "${slug}". Use search_vehicles to list the slugs.`);
      return ok({
        ...summary(r),
        description: plain(r.description),
        specs: {
          model_year: r.model_year ?? null,
          engine_cc: r.engine_cc ?? null,
          transmission: r.transmission ?? null,
          fuel_type: r.fuel_type ?? null,
          colour: r.colour ?? null,
          luggage_bags: r.luggage_bags ?? null,
          insurance: r.insurance?.trim() || null,
          billed: r.price_label || "per day",
        },
      });
    },
  },
  {
    name: "get_price_info",
    title: "Get a price guide",
    description:
      "Published day rates for the cars that fit a group, and what the final price adds. Optionally name a town to get the road distance and driving time from Dhaka. The figures are a guide: the desk writes the final price.",
    inputSchema: {
      type: "object",
      properties: {
        passengers: PEOPLE_FIELD,
        days: { type: "integer", minimum: 1, maximum: 365, description: "How many days the car is needed. Defaults to 1." },
        destination: { type: "string", maxLength: 100, description: "A town outside Dhaka, for example Sylhet or Cox's Bazar. Leave out for trips inside Dhaka." },
      },
      additionalProperties: false,
    },
    annotations: READ,
    run: async (args) => {
      const people = typeof args.passengers === "number" ? args.passengers : 1;
      const days = typeof args.days === "number" && args.days > 0 ? Math.round(args.days) : 1;
      const town = strOf(args)("destination");
      const simple = (v: string) => v.toLowerCase().replace(/[^a-z]/g, "");
      const wanted = simple(town ?? "");
      const route = wanted ? routes.find((r) => simple(r.name).includes(wanted) || simple(r.slug).includes(wanted)) : undefined;
      const rows = await getFleetRows();
      const fits = rows.filter((r) => r.seats - 1 >= people).sort((a, b) => (a.starting_price ?? Infinity) - (b.starting_price ?? Infinity));
      return ok({
        passengers: people,
        days,
        cars: fits.map((r) => ({
          name: r.name.trim(),
          slug: r.slug,
          passengers_max: r.seats - 1,
          day_rate_bdt: r.starting_price ?? null,
          ...(r.starting_price ? { day_rate_times_days_bdt: r.starting_price * days } : { rate_status: "quote_required" }),
          url: vehicleUrl(r.slug),
        })),
        ...(fits.length ? {} : { note: "No single vehicle seats this group. The desk can plan several vehicles together: use request_quote." }),
        rates_mean: "Starting day rate with a driver, inside Dhaka.",
        added_in_the_quote: route || town ? ["fuel", "distance", "tolls", "the driver’s overnight stay", "extra hours"] : ["fuel", "hours and overtime", "tolls and parking"],
        ...(route
          ? { route: { to: route.name, road_km: route.km, driving_hours: route.hours, url: `${SITE_URL}/routes/${route.slug}` } }
          : town
            ? { route: null, route_note: "We drive to every district. This town has no published distance here, so ask for a quote." }
            : {}),
        monthly: "A monthly price is quoted for the hours, days and fuel rule you need. It is not the day rate times thirty.",
        price_list_url: `${SITE_URL}/pricing`,
        next_step: "Offer to send the request for the customer with request_quote or create_booking_request, after they say yes.",
      });
    },
  },
  {
    name: "get_business_info",
    title: "About Jinia Enterprise",
    description: "Who Jinia Enterprise is: contact details, address, opening hours, areas served, payment, and answers to common questions.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: READ,
    run: async () =>
      ok({
        name: b.brandName,
        about: b.description,
        founded: b.foundingYear,
        website: SITE_URL,
        phone: [b.phone, b.phoneSecondary, b.phoneLandline].filter(Boolean),
        whatsapp_url: `https://wa.me/${b.whatsapp}`,
        email: b.email,
        address: getFormattedAddress(),
        hours: "Every day, 09:00 to 22:00, Dhaka time",
        areas: "Dhaka and every district of Bangladesh",
        payment: b.paymentMethods,
        currency: "BDT",
        driver: "Every car comes with a driver. There is no self-drive.",
        questions: siteFaqs.map((f) => ({ question: f.question, answer: f.answer })),
      }),
  },
  {
    name: "create_contact_links",
    title: "Make a WhatsApp or email link",
    description:
      "Make links that open WhatsApp, an email or the booking form with the customer's trip already written. Sends nothing: the customer taps the link and presses send. Use it when the customer would rather write from their own phone.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", maxLength: 120, description: "Customer's name. Optional." },
        vehicle_slug: { type: "string", description: "Slug of the car wanted, from search_vehicles. Optional." },
        rental_type: { type: "string", enum: [...RENTAL_TYPES], description: "Hire type. Optional." },
        pickup_date: { ...DATE_FIELD, description: "Pickup date, YYYY-MM-DD. Optional." },
        return_date: { ...DATE_FIELD, description: "Return date, YYYY-MM-DD. Optional." },
        pickup_location: { type: "string", maxLength: 300, description: "Where the car should collect them." },
        destination: { type: "string", maxLength: 300, description: "Where they are going." },
        passengers: PEOPLE_FIELD,
        message: { type: "string", maxLength: 1000, description: "Anything else for the desk." },
      },
      additionalProperties: false,
    },
    annotations: READ,
    run: async (args) => {
      const str = strOf(args);
      const slug = str("vehicle_slug");
      const vehicle = slug ? await findVehicle(slug) : undefined;
      if (slug && !vehicle) return fail(`No active car has the slug "${slug}". Use search_vehicles to find a valid slug.`);
      const trip = tripOf(args, vehicle);
      const text = tripMessage(trip);
      return ok({
        message: text,
        whatsapp_url: waLink(text),
        email_url: mailLink("Price for a car with driver", text),
        phone_url: `tel:${b.phone.replace(/\s/g, "")}`,
        booking_form_url: bookingFormLink({ ...trip, vehicle_slug: slug, rental_type: str("rental_type") }),
      });
    },
  },
  {
    name: "request_quote",
    title: "Send a price request",
    description:
      "Send a price request to the Jinia Enterprise desk for the customer. No date is needed. The desk replies to the customer's phone, usually within the hour between 9:00 and 22:00 Dhaka time. Ask the customer first and call this only after they say yes.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", minLength: 2, maxLength: 120, description: "Customer's name." },
        phone: { type: "string", description: "Customer's phone or WhatsApp number, with the country code if it is not Bangladeshi." },
        request: { type: "string", minLength: 5, maxLength: 2000, description: "What they need, in their own words." },
        customer_confirmed: CONFIRMED_FIELD,
        email: { type: "string", format: "email", description: "Customer's email. Optional." },
        pickup_date: { ...DATE_FIELD, description: "Pickup date if known, YYYY-MM-DD." },
        return_date: { ...DATE_FIELD, description: "Return date if known, YYYY-MM-DD." },
        rental_type: { type: "string", enum: [...RENTAL_TYPES], description: "Hire type. Optional." },
        vehicle_slug: { type: "string", description: "Slug of the car wanted, from search_vehicles. Optional." },
        pickup_location: { type: "string", maxLength: 300, description: "Where the car should collect them." },
        destination: { type: "string", maxLength: 300, description: "Where they are going." },
        passengers: PEOPLE_FIELD,
      },
      required: ["name", "phone", "request", "customer_confirmed"],
      additionalProperties: false,
    },
    annotations: SEND,
    run: async (args) => {
      const str = strOf(args);
      const name = str("name") ?? "";
      const phone = str("phone") ?? "";
      const request = str("request") ?? "";
      if (name.length < 2 || name.length > 120) return fail("Ask the customer for their name.");
      if (!/^\+?\d{7,15}$/.test(phone.replace(/[\s\-()]/g, ""))) return fail("Ask the customer for a valid phone number. The desk replies there.");
      if (request.length < 5 || request.length > 2000) return fail("Write what the customer needs in the request field, in 5 to 2,000 characters.");
      const email = str("email");
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Enter a valid email address, or leave it out.");
      if (args.customer_confirmed !== true) return fail(NEEDS_YES);
      const slug = str("vehicle_slug");
      const vehicle = slug ? await findVehicle(slug) : undefined;
      if (slug && !vehicle) return fail(`No active car has the slug "${slug}". Use search_vehicles to find a valid slug.`);

      const trip = tripOf(args, vehicle);
      const link = waLink(tripMessage({ ...trip, message: request }));
      try {
        const { reference } = await createLead({
          type: "quote",
          name,
          phone,
          email,
          message: [request, trip.passengers ? `People: ${trip.passengers}` : "", VIA].filter(Boolean).join("\n"),
          pickup_date: trip.pickup_date,
          return_date: trip.return_date,
          rental_type: str("rental_type"),
          vehicle_id: vehicle?.slug,
          vehicle_name: vehicle?.name,
          pickup_location: trip.pickup_location,
          destination: trip.destination,
          source: "mcp_agent",
        });
        return ok({
          status: "received",
          reference,
          message: "The desk has the request and will reply to the customer’s phone with a written price. Nothing is booked or charged yet.",
          desk_hours: "Every day, 09:00 to 22:00, Dhaka time",
          whatsapp_url: waLink(`Hi Jinia, I sent a price request through my AI assistant. Reference: ${reference}`),
          phone: b.phone,
        });
      } catch (error) {
        return sendFailure(error, link);
      }
    },
  },
  {
    name: "create_booking_request",
    title: "Send a booking request",
    description:
      "Send a dated booking request to the Jinia Enterprise desk for the customer. The desk confirms the car and the final price by phone or WhatsApp. Nothing is charged. It needs a name, a phone number and a pickup date; email is optional. Ask the customer first and call this only after they say yes.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", minLength: 2, maxLength: 120, description: "Customer's full name." },
        phone: { type: "string", description: "Customer's phone number, for example +8801712345678." },
        email: { type: "string", format: "email", description: "Customer's email address. Optional." },
        pickup_date: { type: "string", pattern: "^\\d{4}-\\d{2}-\\d{2}$", description: "Pickup date, YYYY-MM-DD (Dhaka time)." },
        return_date: { type: "string", pattern: "^\\d{4}-\\d{2}-\\d{2}$", description: "Return date, YYYY-MM-DD. Leave out for a single day." },
        rental_type: { type: "string", enum: [...RENTAL_TYPES], description: "Hire type. Defaults to daily." },
        vehicle_slug: { type: "string", description: "Slug of the car wanted, from search_vehicles. Optional." },
        pickup_location: { type: "string", maxLength: 300, description: "Where the car should collect the customer." },
        destination: { type: "string", maxLength: 300, description: "Where the customer is going, for trips out of town." },
        passengers: PEOPLE_FIELD,
        customer_confirmed: CONFIRMED_FIELD,
        message: { type: "string", maxLength: 2000, description: "Any other details for the desk." },
      },
      required: ["name", "phone", "pickup_date", "customer_confirmed"],
      additionalProperties: false,
    },
    annotations: SEND,
    run: async (args) => {
      const str = strOf(args);
      const rentalType = str("rental_type") || "daily";
      if (!(RENTAL_TYPES as readonly string[]).includes(rentalType)) {
        return fail(`rental_type must be one of: ${RENTAL_TYPES.join(", ")}.`);
      }

      let vehicle: FleetRow | undefined;
      const slug = str("vehicle_slug");
      if (slug) {
        vehicle = await findVehicle(slug);
        if (!vehicle) return fail(`No active car has the slug "${slug}". Use search_vehicles to find a valid slug.`);
      }

      const input = {
        name: str("name") ?? "",
        phone: str("phone") ?? "",
        email: str("email") ?? "",
        pickup_date: str("pickup_date") ?? "",
        return_date: str("return_date") || null,
        rental_type: rentalType,
        vehicle_id: vehicle?.id ?? null,
        vehicle_name: vehicle?.name ?? null,
        pickup_location: str("pickup_location") || null,
        destination: str("destination") || null,
        passengers: typeof args.passengers === "number" ? args.passengers : null,
        message: [str("message"), VIA].filter(Boolean).join("\n"),
        source: "mcp_agent",
      };

      const problem = bookingProblem(input);
      if (problem) return fail(problem === "Missing required fields" ? "Ask the customer for their name, phone number and pickup date." : problem);
      if (args.customer_confirmed !== true) return fail(NEEDS_YES);

      try {
        const { id, whatsapp_url } = await createBookingRequest(input);
        return ok({
          status: "received",
          reference: id,
          message: "The desk has the request and will confirm the car and the final price by phone or WhatsApp. It is not a confirmed booking yet, and nothing is charged.",
          desk_hours: "Every day, 09:00 to 22:00, Dhaka time",
          whatsapp_url: whatsapp_url ?? waLink(`Hi Jinia, I sent a booking request through my AI assistant. Reference: ${id}`),
          phone: b.phone,
          car: vehicle ? summary(vehicle) : null,
        });
      } catch (error) {
        return sendFailure(error, waLink(tripMessage(tripOf(args, vehicle))));
      }
    },
  },
];

const INSTRUCTIONS = [
  "Jinia Enterprise rents cars, microbuses and buses with a driver in Dhaka and across Bangladesh, by the day or month. You can get a customer a price or send their booking request from this chat.",
  "How to help:",
  ...AGENT_STEPS.map((step, i) => `${i + 1}. ${step}`),
  "Rules:",
  ...AGENT_RULES.map((rule) => `- ${rule}`),
  "Rates are in BDT, per day, with a driver, inside Dhaka. Reply to the customer in their own language; the desk speaks Bangla and English.",
].join("\n");

type RpcRequest = {
  jsonrpc?: unknown;
  id?: string | number | null;
  method?: unknown;
  params?: Record<string, unknown>;
};

type RpcResponse = { jsonrpc: "2.0"; id: string | number | null; result?: unknown; error?: { code: number; message: string } };

const rpcError = (id: RpcRequest["id"], code: number, message: string): RpcResponse => ({
  jsonrpc: "2.0",
  id: id ?? null,
  error: { code, message },
});

/** Handles one JSON-RPC message. Returns null for notifications, which get no reply. */
export async function handleMcpMessage(message: unknown): Promise<RpcResponse | null> {
  const msg = (message ?? {}) as RpcRequest;
  if (typeof message !== "object" || message === null || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return rpcError(null, -32600, "Invalid Request");
  }

  const isNotification = !("id" in msg) || msg.id === undefined;
  const id = msg.id ?? null;
  const params = msg.params ?? {};

  if (isNotification) return null;

  switch (msg.method) {
    case "initialize": {
      const requested = typeof params.protocolVersion === "string" ? params.protocolVersion : "";
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: SUPPORTED_VERSIONS.includes(requested) ? requested : PROTOCOL_VERSION,
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: "Jinia Enterprise", title: "Jinia Enterprise: car with driver in Bangladesh", version: SERVER_VERSION, websiteUrl: SITE_URL, icons: [{ src: `${SITE_URL}/icon-512.png`, mimeType: "image/png", sizes: ["512x512"] }] },
          instructions: INSTRUCTIONS,
        },
      };
    }
    case "ping":
      return { jsonrpc: "2.0", id, result: {} };
    case "tools/list":
      return {
        jsonrpc: "2.0",
        id,
        result: {
          tools: TOOLS.map(({ name, title, description, inputSchema, annotations }) => ({ name, title, description, inputSchema, annotations: { title, ...annotations } })),
        },
      };
    case "tools/call": {
      const name = typeof params.name === "string" ? params.name : "";
      const tool = TOOLS.find((t) => t.name === name);
      if (!tool) return rpcError(id, -32602, `Unknown tool: ${name}`);
      const args = (params.arguments ?? {}) as Record<string, unknown>;
      try {
        return { jsonrpc: "2.0", id, result: await tool.run(args) };
      } catch (error) {
        console.error(`MCP tool ${name} failed:`, error);
        return { jsonrpc: "2.0", id, result: fail("The tool hit an error. Please try again later.") };
      }
    }
    default:
      return rpcError(id, -32601, `Method not found: ${msg.method}`);
  }
}
