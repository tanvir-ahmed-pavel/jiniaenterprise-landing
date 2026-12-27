import { NextRequest, NextResponse } from "next/server";
import { bookingProblem, createBookingRequest } from "@/lib/bookings/create";
import { StoreError } from "@/lib/renta/renta-store";

/**
 * A booking request from the website, booked natively in Renta: it lands in the office's inbox as a booking request
 * (confirmed into a booking in one step) with the visitor's trace. Bookings are managed in Renta, not read back here.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // Only the phone number and the date are needed; the office's inbox still needs something to call the visitor.
    body.name = String(body.name ?? "").trim() || "Website visitor";

    // Same rules for the website form and the MCP tool.
    const problem = bookingProblem(body);
    if (problem) {
      return NextResponse.json({ error: problem }, { status: 400 });
    }

    const { id, whatsapp_url } = await createBookingRequest(
      { ...body, source: body.source ?? "booking_direct" },
      { headers: request.headers },
    );

    return NextResponse.json({
      success: true,
      message: "Booking request received. Our team will contact you shortly.",
      id,
      reference: id,
      whatsapp_url,
    });
  } catch (error) {
    if (error instanceof StoreError && (error.status === 422 || error.status === 429)) {
      const message = (error.body as { message?: string } | undefined)?.message ?? "Please check the details and try again.";
      return NextResponse.json({ error: message }, { status: error.status === 429 ? 429 : 400 });
    }
    console.error("Booking error:", error);
    return NextResponse.json({ error: "Failed to process booking request" }, { status: 500 });
  }
}
