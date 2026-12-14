import { NextResponse } from "next/server";
import { SeverityNumber } from "@opentelemetry/api-logs";
import { posthogLogger } from "@/instrumentation";
import { EmailSourceType } from "@/lib/email-templates";
import { bookingProblem, createBookingRequest, sendNotificationEmails } from "@/lib/bookings/create";
import { rentaStore, visitorOf } from "@/lib/renta/store";
import { traceFrom } from "@/lib/renta/trace";
import { getVehicle } from "@/lib/data/vehicles";

/**
 * The quick quote widgets and the inquiry forms. A request with a date (and the details a booking needs) is booked
 * natively in Renta, like the booking form; anything else is a lead in the office's inbox. Both keep the visitor's trace.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      phone,
      email,
      rental_type,
      start_date,
      end_date,
      message,
      vehicle_id,
      vehicle_name,
      pickup_location,
      destination,
      source = "contact_page",
    } = body;

    // Validate required fields
    if (!name || !phone || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const headers = new Headers(request.headers);
    const booking = {
      name,
      phone,
      email,
      pickup_date: start_date,
      return_date: end_date || null,
      rental_type,
      vehicle_id,
      vehicle_name,
      pickup_location,
      destination,
      message,
      source,
    };

    // A dated request is a booking: book it natively.
    if (start_date && !bookingProblem(booking)) {
      try {
        await createBookingRequest(booking, { headers });
        return NextResponse.json({ success: true, message: "Inquiry submitted successfully" }, { status: 200 });
      } catch (error) {
        console.error("Booking from an inquiry failed, sending it as a lead:", error);
      }
    }

    const store = rentaStore();
    if (!store) throw new Error("Renta store is not set up (RENTA_STORE_URL, RENTA_STORE_KEY)");
    const vehicle = vehicle_id ? await getVehicle(String(vehicle_id)) : null;
    const { reference } = await store.lead(
      {
        type: source === "hero_widget" || source === "home_booking_rail" ? "quote" : "inquiry",
        name,
        phone,
        email,
        message,
        listing: vehicle?.slug,
        locale: "en",
        fields: {
          source,
          rental_type: rental_type || null,
          start_date: start_date || null,
          end_date: end_date || null,
          pickup: pickup_location || null,
          drop_off: destination || null,
          vehicle_type: vehicle?.name ?? vehicle_name ?? null,
        },
        attribution: traceFrom(headers.get("cookie")),
      },
      visitorOf(headers),
    );

    posthogLogger?.emit({
      body: "inquiry sent to Renta",
      severityNumber: SeverityNumber.INFO,
      attributes: { route: "/api/inquiries", reference },
    });

    await sendNotificationEmails(
      "inquiry",
      {
        source: source as EmailSourceType,
        name,
        phone,
        email,
        rental_type,
        start_date,
        end_date,
        pickup_location,
        destination,
        vehicle_name: vehicle?.name ?? vehicle_name,
        message,
      },
      reference,
    );

    return NextResponse.json({ success: true, message: "Inquiry submitted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error processing inquiry:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
