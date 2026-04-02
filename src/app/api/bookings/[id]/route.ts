import { NextRequest, NextResponse } from "next/server";
import { bookingsStore, type BookingStatus } from "@/lib/db";

type Params = { params: Promise<{ id: string }> };

// ─── GET /api/bookings/:id ─────────────────────────────────────────────────
export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = await params;
  const booking = bookingsStore.find((b) => b.id === id);
  if (!booking) {
    return NextResponse.json({ success: false, error: "Booking not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: booking });
}

// ─── PATCH /api/bookings/:id ───────────────────────────────────────────────
// Update booking status or details
export async function PATCH(req: NextRequest, { params }: Params) {
  const { id } = await params;
  const idx = bookingsStore.findIndex((b) => b.id === id);
  if (idx === -1) {
    return NextResponse.json({ success: false, error: "Booking not found" }, { status: 404 });
  }

  const body = await req.json();
  const allowedStatuses: BookingStatus[] = ["pending", "confirmed", "cancelled"];

  if (body.status && !allowedStatuses.includes(body.status)) {
    return NextResponse.json(
      { success: false, error: `Invalid status. Must be one of: ${allowedStatuses.join(", ")}` },
      { status: 400 }
    );
  }

  bookingsStore[idx] = {
    ...bookingsStore[idx],
    ...(body.status && { status: body.status }),
    ...(body.notes !== undefined && { notes: body.notes }),
    ...(body.date && { date: body.date }),
    ...(body.time && { time: body.time }),
    ...(body.guests && { guests: body.guests }),
  };

  return NextResponse.json({ success: true, data: bookingsStore[idx] });
}

// ─── DELETE /api/bookings/:id ──────────────────────────────────────────────
export async function DELETE(_req: NextRequest, { params }: Params) {
  const { id } = await params;
  const idx = bookingsStore.findIndex((b) => b.id === id);
  if (idx === -1) {
    return NextResponse.json({ success: false, error: "Booking not found" }, { status: 404 });
  }

  bookingsStore.splice(idx, 1);
  return NextResponse.json({ success: true, message: "Booking deleted" });
}
