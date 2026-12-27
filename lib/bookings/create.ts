import { generateAdminEmailHtml, generateCustomerEmailHtml, EmailSourceType } from "@/lib/email-templates";
import { SeverityNumber } from "@opentelemetry/api-logs";
import { posthogLogger } from "@/instrumentation";
import { rentaStore, visitorOf } from "@/lib/renta/store";
import { traceFrom } from "@/lib/renta/trace";
import { getVehicle } from "@/lib/data/vehicles";
import type { Attribution } from "@/lib/renta/renta-store";

/** One booking request, from the website forms or from an agent over MCP. */
export type BookingRequest = {
  name: string;
  phone: string;
  /** optional: a phone number is enough to answer someone */
  email?: string | null;
  pickup_date: string;
  return_date?: string | null;
  rental_type?: string | null;
  /** the website's own name for the trip ("Airport & transfers"); else one comes from rental_type */
  trip_name?: string | null;
  start_time?: string | null;
  passengers?: number | null;
  vehicles?: number | null;
  vehicle_id?: string | null;
  vehicle_slug?: string | null;
  vehicle_name?: string | null;
  pickup_location?: string | null;
  destination?: string | null;
  message?: string | null;
  source?: string;
};

/** Who sent it: the request this server received, so Renta keeps the visitor's trace. */
export type RequestContext = { headers?: Headers; attribution?: Attribution };

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The booking form's rental types, as trip names the office reads (and matches to its own trips). */
const TRIP_NAMES: Record<string, string> = {
  daily: "Daily rental",
  weekly: "Weekly rental",
  monthly: "Monthly rental",
  corporate: "Corporate or long-term",
  airport: "Airport transfer",
};

/** Today's date in Dhaka, as YYYY-MM-DD. */
function todayInDhaka(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** The first problem with a request, or null when it can be sent. Shared by the form and MCP. */
export function bookingProblem(b: Partial<BookingRequest>): string | null {
  if (!b.name || !b.phone || !b.pickup_date) return "Missing required fields";
  if (b.name.trim().length < 2 || b.name.length > 120) return "Name must be between 2 and 120 characters";
  if (b.email && (!EMAIL.test(b.email) || b.email.length > 254)) return "Enter a valid email address";
  if (!/^\+?\d{7,15}$/.test(b.phone.replace(/[\s\-()]/g, ""))) return "Enter a valid phone number";
  if (!DATE.test(b.pickup_date)) return "Pickup date must be in YYYY-MM-DD format";
  if (b.pickup_date < todayInDhaka()) return "Pickup date cannot be in the past";
  if (b.return_date && (!DATE.test(b.return_date) || b.return_date < b.pickup_date)) {
    return "Return date must be in YYYY-MM-DD format and on or after the pickup date";
  }
  return null;
}

/** The notification emails, when Resend is set up. A failure never fails the request. */
export async function sendNotificationEmails(
  kind: "booking" | "inquiry",
  payload: Parameters<typeof generateAdminEmailHtml>[0],
  reference: string | null,
) {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) return;
  try {
    const { Resend } = await import("resend");
    const resend = new Resend(resendApiKey);
    const adminEmail = process.env.ADMIN_EMAIL || "admin@jiniaenterprise.com";
    const fromEmail = process.env.RESEND_FROM_EMAIL || "noreply@jiniaenterprise.com";
    const ref = reference ? ` (${reference})` : "";
    await resend.emails.send({
      from: fromEmail,
      to: [adminEmail],
      subject:
        kind === "booking"
          ? `New Booking Request: ${payload.name}${ref}`
          : `New ${payload.source === "hero_widget" ? "Quick Quote" : "Inquiry"} Request: ${payload.name}${ref}`,
      html: generateAdminEmailHtml(payload),
    });
    if (payload.email) {
      await resend.emails.send({
        from: fromEmail,
        to: [payload.email],
        subject: kind === "booking" ? `Booking Request Received - Jinia Enterprise` : `Quotation Request Received - Jinia Enterprise`,
        html: generateCustomerEmailHtml(payload),
      });
    }
  } catch (emailError) {
    console.error("Failed to send email:", emailError);
  }
}

/**
 * Books natively in Renta: a booking request in the office's inbox (confirmed into a booking in one step, with the
 * rate-card estimate), kept with the visitor's trace as a website lead. Then the notification emails, as before.
 */
export async function createBookingRequest(input: BookingRequest, ctx: RequestContext = {}): Promise<{ id: string; whatsapp_url: string | null }> {
  const store = rentaStore();
  if (!store) throw new Error("Renta store is not set up");
  const source = input.source ?? "booking_direct";

  const vehicle = input.vehicle_id || input.vehicle_slug ? await getVehicle(input.vehicle_slug || input.vehicle_id || "") : null;
  const tripName = input.trip_name?.trim() || TRIP_NAMES[(input.rental_type ?? "").toLowerCase()] || input.rental_type || undefined;
  const attribution = ctx.attribution ?? (ctx.headers ? traceFrom(ctx.headers.get("cookie")) : undefined);

  const result = await store.book(
    {
      name: input.name.trim(),
      phone: input.phone.trim(),
      email: input.email?.trim() || undefined,
      start_date: input.pickup_date,
      end_date: input.return_date || null,
      start_time: input.start_time && /^\d{2}:\d{2}$/.test(input.start_time) ? input.start_time : null,
      trip_name: tripName,
      listing: vehicle?.slug,
      car_name: vehicle?.name ?? input.vehicle_name ?? undefined,
      pickup: input.pickup_location?.trim() || null,
      drop_off: input.destination?.trim() || null,
      passengers: input.passengers ?? null,
      vehicles: input.vehicles ?? null,
      notes: input.message?.trim() || null,
      locale: "en",
      fields: { source, rental_type: input.rental_type ?? null },
      attribution,
    },
    ctx.headers ? visitorOf(ctx.headers) : undefined,
  );

  posthogLogger?.emit({
    body: "booking request sent to Renta",
    severityNumber: SeverityNumber.INFO,
    attributes: { route: "/api/bookings", reference: result.reference },
  });

  await sendNotificationEmails(
    "booking",
    {
      source: source as EmailSourceType,
      name: input.name,
      phone: input.phone,
      email: input.email ?? "",
      rental_type: input.rental_type ?? undefined,
      start_date: input.pickup_date,
      end_date: input.return_date ?? undefined,
      pickup_location: input.pickup_location ?? undefined,
      destination: input.destination ?? undefined,
      vehicle_name: vehicle?.name ?? input.vehicle_name ?? undefined,
      message: input.message ?? undefined,
    },
    result.reference,
  );

  return { id: result.reference, whatsapp_url: result.whatsapp_url };
}
