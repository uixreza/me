import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>'"]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;",
      })[character] ?? character,
  );

export async function POST(request: Request) {
  try {
    const { name, email, subject, message, location } = await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const mailerConfigured = Boolean(
      process.env.SMTP_HOST &&
        process.env.SMTP_PORT &&
        process.env.SMTP_USER &&
        process.env.SMTP_PASS &&
        (process.env.RECEIVER_EMAIL || process.env.SMTP_USER),
    );

    if (!mailerConfigured) {
      return NextResponse.json(
        { error: "Contact delivery is not configured on the server." },
        { status: 503 },
      );
    }

    let locationInfo = location || "";
    if (!locationInfo) {
      const xff = request.headers.get("x-forwarded-for");
      locationInfo = `IP: ${xff?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "Unknown"}`;
    }

    const safe = {
      name: escapeHtml(String(name)),
      email: escapeHtml(String(email)),
      subject: escapeHtml(String(subject)),
      message: escapeHtml(String(message)),
      location: escapeHtml(String(locationInfo)),
    };

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"${safe.name}" <${safe.email}>`,
      to: process.env.RECEIVER_EMAIL || process.env.SMTP_USER,
      replyTo: safe.email,
      subject: `${safe.subject} — Portfolio Contact`,
      text: `Name: ${safe.name}\nEmail: ${safe.email}\nLocation: ${safe.location}\n\n${safe.message}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="margin: 0 0 12px;">New Contact Message</h2>
          <p><strong>Name:</strong> ${safe.name}</p>
          <p><strong>Email:</strong> ${safe.email}</p>
          <p><strong>Subject:</strong> ${safe.subject}</p>
          <p><strong>Location:</strong> ${safe.location}</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${safe.message}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact email failed:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 },
    );
  }
}
