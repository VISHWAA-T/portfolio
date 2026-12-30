import { isDBConnected } from "../config/db.js";
import { isMailConfigured, sendContactEmail } from "../config/mailer.js";
import { ContactMessage } from "../models/ContactMessage.js";

export function getHealth(_req, res) {
  res.json({
    ok: true,
    service: "vishwaa-portfolio-api",
    database: isDBConnected() ? "mongodb-connected" : "not-connected",
    email: isMailConfigured() ? "smtp-configured" : "not-configured",
    timestamp: new Date().toISOString(),
  });
}

export async function submitContact(req, res, next) {
  try {
    const name = String(req.body?.name || "").trim();
    const email = String(req.body?.email || "").trim().toLowerCase();
    const subject = String(req.body?.subject || "").trim();
    const message = String(req.body?.message || "").trim();

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        ok: false,
        error: "Please fill in Full Name, Email Address, Subject, and Message.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        ok: false,
        error: "Please enter a valid email address.",
      });
    }

    let stored = false;
    let emailSent = false;
    let docId = null;

    if (isDBConnected()) {
      const doc = await ContactMessage.create({ name, email, subject, message });
      stored = true;
      docId = doc._id;
    }

    if (isMailConfigured()) {
      try {
        const mailResult = await sendContactEmail({ name, email, subject, message });
        emailSent = Boolean(mailResult.sent);
      } catch (mailErr) {
        console.error("[mailer] Failed to send email:", mailErr.message);
        if (!stored) {
          return res.status(502).json({
            ok: false,
            error: "Failed to deliver email via SMTP. Please email vishwaat021@gmail.com directly.",
          });
        }
      }
    }

    if (!stored && !emailSent) {
      return res.status(503).json({
        ok: false,
        error:
          "Message could not be delivered yet because neither SMTP email nor MongoDB is configured on the server. Please reach out directly at vishwaat021@gmail.com.",
      });
    }

    const deliveryNote =
      emailSent && stored
        ? "Thank you! Your message has been sent via email and saved."
        : emailSent
        ? "Thank you! Your message has been delivered via email."
        : "Thank you! Your message has been saved to the database.";

    return res.status(201).json({
      ok: true,
      stored,
      emailSent,
      id: docId,
      message: deliveryNote,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        ok: false,
        error: Object.values(error.errors)
          .map((e) => e.message)
          .join(" "),
      });
    }
    next(error);
  }
}

export async function getMessages(req, res, next) {
  try {
    const adminToken = process.env.ADMIN_TOKEN;
    if (!adminToken || req.get("x-admin-token") !== adminToken) {
      return res.status(401).json({
        ok: false,
        error: "Unauthorized. Configure ADMIN_TOKEN and pass x-admin-token header.",
      });
    }

    if (!isDBConnected()) {
      return res.status(503).json({ ok: false, error: "MongoDB is not connected." });
    }

    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();
    return res.json({ ok: true, count: messages.length, messages });
  } catch (error) {
    next(error);
  }
}
