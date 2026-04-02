import { NextRequest, NextResponse } from "next/server";
import { contactStore, generateId, type ContactMessage } from "@/lib/db";

// ─── POST /api/contact ─────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "name, email and message are required" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email format" },
        { status: 400 }
      );
    }

    const msg: ContactMessage = {
      id: generateId("cm"),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject?.trim() || "General Enquiry",
      message: message.trim(),
      createdAt: new Date().toISOString(),
      read: false,
    };

    contactStore.push(msg);

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out! We will get back to you within 24 hours.",
        data: { id: msg.id, createdAt: msg.createdAt },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body" }, { status: 400 });
  }
}

// ─── GET /api/contact ──────────────────────────────────────────────────────
// Admin: view all messages
export async function GET() {
  return NextResponse.json({
    success: true,
    count: contactStore.length,
    unread: contactStore.filter((m) => !m.read).length,
    data: contactStore,
  });
}
