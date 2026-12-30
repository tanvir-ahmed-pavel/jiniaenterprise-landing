import { SeverityNumber } from "@opentelemetry/api-logs";
import { posthogLogger } from "@/instrumentation";
import type { EmailSourceType } from "@/lib/email-templates";
import { sendNotificationEmails } from "@/lib/bookings/create";
import { rentaStore, visitorOf } from "@/lib/renta/store";
import { traceFrom } from "@/lib/renta/trace";
import { getVehicle } from "@/lib/data/vehicles";

/** A question or a price request with no firm date yet. A phone number is enough to answer it. */
export type LeadRequest = {
  type: "callback" | "quote" | "inquiry";
  name: string;
  phone: string;
  email?: string;
  message: string;
  pickup_date?: string | null;
  return_date?: string | null;
  rental_type?: string | null;
  vehicle_id?: string | null;
  vehicle_name?: string | null;
  pickup_location?: string | null;
  destination?: string | null;
  source: string;
};

/** Puts the request in the office's inbox in Renta, then sends the notification emails. */
export async function createLead(input: LeadRequest, headers?: Headers): Promise<{ reference: string }> {
  const store = rentaStore();
  if (!store) throw new Error("Renta store is not set up");
  const vehicle = input.vehicle_id ? await getVehicle(String(input.vehicle_id)) : null;
  const carName = vehicle?.name ?? input.vehicle_name ?? null;

  const { reference } = await store.lead(
    {
      type: input.type,
      name: input.name,
      phone: input.phone,
      email: input.email || undefined,
      message: input.message,
      listing: vehicle?.slug,
      locale: "en",
      fields: {
        source: input.source,
        rental_type: input.rental_type || null,
        start_date: input.pickup_date || null,
        end_date: input.return_date || null,
        pickup: input.pickup_location || null,
        drop_off: input.destination || null,
        vehicle_type: carName,
      },
      attribution: headers ? traceFrom(headers.get("cookie")) : undefined,
    },
    headers ? visitorOf(headers) : undefined,
  );

  posthogLogger?.emit({
    body: "inquiry sent to Renta",
    severityNumber: SeverityNumber.INFO,
    attributes: { route: "/api/inquiries", reference },
  });

  await sendNotificationEmails(
    "inquiry",
    {
      source: input.source as EmailSourceType,
      name: input.name,
      phone: input.phone,
      email: input.email ?? "",
      rental_type: input.rental_type,
      start_date: input.pickup_date,
      end_date: input.return_date,
      pickup_location: input.pickup_location,
      destination: input.destination,
      vehicle_name: carName,
      message: input.message,
    },
    reference,
  );

  return { reference };
}
