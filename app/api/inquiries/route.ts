import { NextResponse } from "next/server";
import { bookingProblem, createBookingRequest } from "@/lib/bookings/create";
import { createLead } from "@/lib/bookings/lead";

/**
 * The quick quote widgets and the inquiry forms. A request with a date (and the details a booking needs) is booked
 * natively in Renta, like the booking form; anything else is a lead in the office's inbox. Both keep the visitor's trace.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      phone,
      rental_type,
      start_date,
      end_date,
      vehicle_id,
      vehicle_name,
      pickup_location,
      destination,
      callback = false,
      source = "contact_page",
    } = body;

    // A phone number is all we need to answer someone. Everything else helps, and is optional.
    if (typeof phone !== "string" || !/^\+?\d{7,15}$/.test(phone.replace(/[\s\-()]/g, ""))) {
      return NextResponse.json({ error: "Enter a valid phone number" }, { status: 400 });
    }
    const name = String(body.name ?? "").trim() || "Website visitor";
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim() || "Please contact me about a car.";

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

    // A dated request is a booking: book it natively. Someone who asked for a call gets a call.
    if (start_date && !callback && !bookingProblem(booking)) {
      try {
        const { id: reference } = await createBookingRequest(booking, { headers });
        return NextResponse.json({ success: true, message: "Inquiry submitted successfully", reference }, { status: 200 });
      } catch (error) {
        console.error("Booking from an inquiry failed, sending it as a lead:", error);
      }
    }

    const { reference } = await createLead(
      { ...booking, type: callback ? "callback" : source === "hero_widget" || source === "home_booking_rail" ? "quote" : "inquiry" },
      headers,
    );

    return NextResponse.json({ success: true, message: "Inquiry submitted successfully", reference }, { status: 200 });
  } catch (error) {
    console.error("Error processing inquiry:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
