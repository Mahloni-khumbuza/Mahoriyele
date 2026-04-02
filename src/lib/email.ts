import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export interface BookingEmailData {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  guests: string;
  notes?: string;
}

export async function sendBookingNotification(booking: BookingEmailData) {
  await transporter.sendMail({
    from: `"Mahoriyele Bookings" <${process.env.EMAIL_USER}>`,
    to: "mahoriyelecomplex@gmail.com",
    subject: `New Booking – ${booking.name} (${booking.service})`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#1a1a1a;color:#fff;border-radius:12px;overflow:hidden;">
        <div style="background:#e85d04;padding:24px 32px;">
          <h1 style="margin:0;font-size:22px;">New Booking Received</h1>
          <p style="margin:4px 0 0;opacity:0.85;font-size:14px;">Mahoriyele Complex</p>
        </div>
        <div style="padding:32px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:10px 0;color:#aaa;width:140px;">Booking ID</td><td style="padding:10px 0;font-weight:bold;">${booking.id}</td></tr>
            <tr style="border-top:1px solid #333;"><td style="padding:10px 0;color:#aaa;">Name</td><td style="padding:10px 0;">${booking.name}</td></tr>
            <tr style="border-top:1px solid #333;"><td style="padding:10px 0;color:#aaa;">Phone</td><td style="padding:10px 0;">${booking.phone}</td></tr>
            <tr style="border-top:1px solid #333;"><td style="padding:10px 0;color:#aaa;">Email</td><td style="padding:10px 0;">${booking.email}</td></tr>
            <tr style="border-top:1px solid #333;"><td style="padding:10px 0;color:#aaa;">Service</td><td style="padding:10px 0;">${booking.service}</td></tr>
            <tr style="border-top:1px solid #333;"><td style="padding:10px 0;color:#aaa;">Date</td><td style="padding:10px 0;">${booking.date}</td></tr>
            <tr style="border-top:1px solid #333;"><td style="padding:10px 0;color:#aaa;">Time</td><td style="padding:10px 0;">${booking.time}</td></tr>
            <tr style="border-top:1px solid #333;"><td style="padding:10px 0;color:#aaa;">Guests</td><td style="padding:10px 0;">${booking.guests}</td></tr>
            ${booking.notes ? `<tr style="border-top:1px solid #333;"><td style="padding:10px 0;color:#aaa;">Notes</td><td style="padding:10px 0;">${booking.notes}</td></tr>` : ""}
          </table>
        </div>
        <div style="background:#111;padding:16px 32px;font-size:12px;color:#666;">
          Mahoriyele Complex · Ka-Mapayeni, 0826, South Africa
        </div>
      </div>
    `,
  });
}
