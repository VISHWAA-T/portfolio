import nodemailer from "nodemailer";

export function isMailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

export async function sendContactEmail({ name, email, subject, message }) {
  if (!isMailConfigured()) {
    return { sent: false, reason: "SMTP credentials not configured." };
  }

  const port = Number(process.env.SMTP_PORT) || 587;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const receiver = process.env.CONTACT_RECEIVER_EMAIL || process.env.SMTP_USER;

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
    to: receiver,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;background:#0b0b12;color:#ffffff;border-radius:12px;border:1px solid rgba(168,85,247,0.35);">
        <h2 style="margin:0 0 12px;color:#a855f7;">New Portfolio Inquiry</h2>
        <p style="margin:4px 0;color:#a1a1aa;"><strong style="color:#fff;">Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:4px 0;color:#a1a1aa;"><strong style="color:#fff;">Email:</strong> ${escapeHtml(email)}</p>
        <p style="margin:4px 0 16px;color:#a1a1aa;"><strong style="color:#fff;">Subject:</strong> ${escapeHtml(subject)}</p>
        <div style="padding:14px;background:#11111b;border-radius:8px;white-space:pre-wrap;color:#f4f4f5;">${escapeHtml(message)}</div>
      </div>
    `,
  });

  return { sent: true };
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
