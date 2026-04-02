import { NextRequest, NextResponse } from "next/server";
import { bookingsStore, generateId, type Booking } from "@/lib/db";
import { sendBookingNotification } from "@/lib/email";

// ─── GET /api/bookings ─────────────────────────────────────────────────────
// Returns all bookings (in production, protect with auth middleware)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const service = searchParams.get("service");
  const date = searchParams.get("date");
  const status = searchParams.get("status");

  let results = [...bookingsStore];

  if (service) results = results.filter((b) => b.service.includes(service));
  if (date) results = results.filter((b) => b.date === date);
  if (status) results = results.filter((b) => b.status === status);

  return NextResponse.json({ success: true, count: results.length, data: results });
}

// ─── POST /api/bookings ────────────────────────────────────────────────────
// Create a new booking
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, service, date, time, guests, notes } = body;

    // Validation
    const missing: string[] = [];
    if (!name)    missing.push("name");
    if (!email)   missing.push("email");
    if (!phone)   missing.push("phone");
    if (!service) missing.push("service");
    if (!date)    missing.push("date");
    if (!time)    missing.push("time");

    if (missing.length > 0) {
      return NextResponse.json(
        { success: false, error: `Missing required fields: ${missing.join(", ")}` },
        { status: 400 }
      );
    }

    // Email format check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Date must not be in the past
    if (new Date(date) < new Date(new Date().toDateString())) {
      return NextResponse.json(
        { success: false, error: "Booking date cannot be in the past" },
        { status: 400 }
      );
    }

    const booking: Booking = {
      id: generateId("bk"),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      service,
      date,
      time,
      guests: guests ?? "1",
      notes: notes?.trim(),
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    bookingsStore.push(booking);

    // Send email notification (non-blocking)
    sendBookingNotification(booking).catch((err) =>
      console.error("Email notification failed:", err)
    );

    return NextResponse.json(
      { success: true, message: "Booking confirmed!", data: booking },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    );
  }
}
