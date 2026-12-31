/**
 * Serverless RFQ & Contact Email API (Vercel / Node 18+ ES module).
 *
 * Required environment variables (NEVER prefix with VITE_):
 * - RESEND_API_KEY
 * - RFQ_TO_EMAIL
 * - RFQ_FROM_EMAIL
 *
 * Returns 503 honestly when email credentials are not configured.
 */

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 8;
const rateBuckets = new Map();

function stripHeaderBreaks(value) {
  return String(value ?? "").replace(/[\r\n]+/g, " ").trim();
}

function cleanText(value, maxLen = 2000) {
  return String(value ?? "").replace(/\0/g, "").trim().slice(0, maxLen);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  return true;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const ip =
    stripHeaderBreaks(req.headers["x-forwarded-for"] || "").split(",")[0] ||
    req.socket?.remoteAddress ||
    "unknown";
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.RFQ_TO_EMAIL;
  const fromEmail = process.env.RFQ_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    return res.status(503).json({
      error:
        "Email service is not configured. Set RESEND_API_KEY, RFQ_TO_EMAIL, and RFQ_FROM_EMAIL in server environment variables.",
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON payload." });
    }
  }
  if (!body || typeof body !== "object") {
    return res.status(400).json({ error: "Request body is required." });
  }

  const source = body.source === "contact" ? "contact" : "rfq";
  const fullName = cleanText(body.fullName, 160);
  const email = stripHeaderBreaks(body.email).slice(0, 200);
  const phone = cleanText(body.phone, 40);
  const company = cleanText(body.company, 160);
  const inquiryType = cleanText(body.inquiryType, 120);
  const productName = cleanText(body.productName, 200);
  const partNumber = cleanText(body.partNumber, 120);
  const manufacturerName = cleanText(body.manufacturerName, 160);
  const targetDate = cleanText(body.targetDate, 40);
  const message = cleanText(body.message, 4000);
  const qtyRaw = body.quantity;

  if (!fullName) return res.status(400).json({ error: "Full name is required." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "A valid email address is required." });
  }

  if (source === "rfq") {
    const digits = phone.replace(/\D/g, "");
    if (!phone || digits.length < 7 || digits.length > 16) {
      return res.status(400).json({ error: "A valid phone number is required." });
    }
    if (!company) return res.status(400).json({ error: "Company name is required." });
  } else if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  let quantity = "";
  if (qtyRaw !== null && qtyRaw !== undefined && String(qtyRaw).trim() !== "") {
    const n = Number(qtyRaw);
    if (!Number.isInteger(n) || n < 1 || n > 10000000) {
      return res.status(400).json({ error: "Quantity must be a positive whole number." });
    }
    quantity = String(n);
  }

  const submittedAt = new Date().toISOString();
  const safeCompany = stripHeaderBreaks(company || fullName);
  const subject =
    source === "rfq"
      ? `New RFQ Request — ${safeCompany}`
      : `New Contact Inquiry — ${safeCompany}`;

  const rows = [
    ["Full Name", fullName],
    ["Email Address", email],
    ["Phone Number", phone || "Not provided"],
    ["Company Name", company || "Not provided"],
    inquiryType ? ["Inquiry Type", inquiryType] : null,
    productName ? ["Product Name", productName] : null,
    partNumber ? ["Manufacturer Part Number", partNumber] : null,
    manufacturerName ? ["Manufacturer", manufacturerName] : null,
    quantity ? ["Required Quantity", quantity] : null,
    targetDate ? ["Target Delivery Date", targetDate] : null,
    ["Submitted At (UTC)", submittedAt],
  ].filter(Boolean);

  const textBody = [
    subject,
    "------------------------------------------------------------",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message / Additional Requirements:",
    message || "None provided",
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Inter, Arial, sans-serif; color: #0B1929; line-height: 1.5;">
      <h2 style="margin: 0 0 16px; color: #1749AD;">${escapeHtml(subject)}</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        ${rows
          .map(
            ([k, v]) =>
              `<tr>
                <td style="padding: 8px 12px; border: 1px solid #E2E8F0; background: #F7F9FC; font-weight: 600; width: 38%;">${escapeHtml(k)}</td>
                <td style="padding: 8px 12px; border: 1px solid #E2E8F0;">${escapeHtml(v)}</td>
              </tr>`
          )
          .join("")}
      </table>
      ${
        message
          ? `<div style="margin-top: 16px; max-width: 600px;">
              <strong>Message / Additional Requirements</strong>
              <p style="margin: 6px 0 0; white-space: pre-wrap; color: #475569;">${escapeHtml(message)}</p>
            </div>`
          : ""
      }
    </div>
  `;

  try {
    const providerRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!providerRes.ok) {
      return res.status(502).json({
        error: "Email provider rejected the request. Check sender verification and API credentials.",
      });
    }

    const result = await providerRes.json().catch(() => ({}));
    return res.status(200).json({ ok: true, id: result.id || null });
  } catch {
    return res.status(502).json({
      error: "Unable to communicate with the email provider. Please try again later.",
    });
  }
}
