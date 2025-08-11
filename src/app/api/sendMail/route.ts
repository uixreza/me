import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    let transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // SSL
      auth: {
        user: "ciroox9@gmail.com",
        pass: "jfrdkiokbuoppqat", // app password (no spaces)
      },
    });

    await transporter.sendMail({
      from: `"${name}" <ciroox9@gmail.com>`,
      to: "ciroox9@gmail.com",
      subject: "New Contact Message",
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    return res
      .status(200)
      .json({ success: true, message: "Email sent successfully" });
  } catch (error: unknown) {
    console.error("Email sending error:", error);
    let errorMessage = "Unknown error";
    if (error instanceof Error) errorMessage = error.message;
    return res
      .status(500)
      .json({ error: "Failed to send message", details: errorMessage });
  }
}
