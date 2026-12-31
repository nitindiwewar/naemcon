/**
 * Reference pricing tier and local RFQ summary helpers.
 * Note: All pricing values are indicative sample data only — no live quote
 * generation, transmission, or order checkout exists.
 */

export function formatCurrency(value) {
  return `$${Number(value || 0).toFixed(2)}`;
}

export function getUnitPriceForQty(product, qty) {
  const tiers = Array.isArray(product?.pricingTiers) ? product.pricingTiers : [];
  if (tiers.length === 0) return { minQty: 1, unitPrice: 0 };
  const safeQty = Math.max(1, Math.floor(Number(qty) || 1));
  const sorted = [...tiers].sort((a, b) => a.minQty - b.minQty);
  let matched = sorted[0];
  for (const tier of sorted) {
    if (safeQty >= tier.minQty) {
      matched = tier;
    }
  }
  return matched;
}

export function getLowestPrice(product) {
  const tiers = Array.isArray(product?.pricingTiers) ? product.pricingTiers : [];
  if (tiers.length === 0) return 0;
  return Math.min(...tiers.map((t) => Number(t.unitPrice) || 0));
}

export function getBasePrice(product) {
  const tiers = Array.isArray(product?.pricingTiers) ? product.pricingTiers : [];
  if (tiers.length === 0) return 0;
  return Number(tiers[0].unitPrice) || 0;
}

export function generateRequestSummaryText(requestRecord) {
  const lines = [
    "NAEMCON SEMICONDUCTOR — REQUEST FOR QUOTE DRAFT",
    "Note: Prepared locally in the browser. Not transmitted or submitted.",
    `Draft Reference: ${requestRecord.referenceId}`,
    `Created (Local): ${requestRecord.createdAt}`,
    `Request Type: ${requestRecord.requestType}`,
    "------------------------------------------------------------------------",
    "CONTACT & PROJECT DETAILS",
    `Name: ${requestRecord.contactName}`,
    `Email: ${requestRecord.email}`,
    `Company: ${requestRecord.company}`,
    requestRecord.phone ? `Phone: ${requestRecord.phone}` : null,
    requestRecord.targetDate ? `Target Need Date: ${requestRecord.targetDate}` : null,
    requestRecord.notes ? `Notes: ${requestRecord.notes}` : null,
    "------------------------------------------------------------------------",
    "REQUESTED PARTS & QUANTITIES",
    ...requestRecord.items.map(
      (item, idx) =>
        `${idx + 1}. ${item.partNumber} | ${item.name} (${item.manufacturerName}) | Qty: ${
          item.qty
        }${item.lineNote ? ` | Note: ${item.lineNote}` : ""}`
    ),
    "------------------------------------------------------------------------",
    `Total Line Items: ${requestRecord.items.length}`,
    `Total Requested Units: ${requestRecord.totalUnits}`,
    "Notice: No order, reservation, inventory allocation, or payment has occurred.",
  ];
  return lines.filter(Boolean).join("\n");
}

export function generateWhatsAppMessage(requestRecord) {
  const lines = [
    `*NAEMCON Semiconductor — ${requestRecord.requestType}*`,
    `Ref: ${requestRecord.referenceId}`,
    "",
    "*Contact Details*",
    `Name: ${requestRecord.contactName}`,
    `Company: ${requestRecord.company}`,
    `Email: ${requestRecord.email}`,
    requestRecord.phone ? `Phone: ${requestRecord.phone}` : null,
    requestRecord.targetDate ? `Target Date: ${requestRecord.targetDate}` : null,
    "",
    "*Requested Parts*",
    ...requestRecord.items.map(
      (item, idx) =>
        `${idx + 1}. *${item.partNumber}* — ${item.name} (${item.manufacturerName})\n   Qty: ${
          item.qty
        }${item.package ? ` | Pkg: ${item.package}` : ""}${
          item.lineNote ? ` | Note: ${item.lineNote}` : ""
        }`
    ),
    "",
    `Total Lines: ${requestRecord.items.length} | Total Units: ${requestRecord.totalUnits}`,
    requestRecord.notes ? `\n*Project Notes*\n${requestRecord.notes}` : null,
  ];
  return lines.filter((line) => line !== null).join("\n");
}

export function generateEmailBody(requestRecord) {
  const lines = [
    `Hello NAEMCON Semiconductor Team,`,
    "",
    `Please review the following ${requestRecord.requestType.toLowerCase()}:`,
    "",
    `Reference ID: ${requestRecord.referenceId}`,
    `Name: ${requestRecord.contactName}`,
    `Company: ${requestRecord.company}`,
    `Email: ${requestRecord.email}`,
    requestRecord.phone ? `Phone: ${requestRecord.phone}` : null,
    requestRecord.targetDate ? `Target Need Date: ${requestRecord.targetDate}` : null,
    "",
    "REQUESTED PARTS & QUANTITIES",
    "------------------------------------------------------------",
    ...requestRecord.items.map(
      (item, idx) =>
        `${idx + 1}. ${item.partNumber} | ${item.name} (${item.manufacturerName}) | Pkg: ${
          item.package
        } | Qty: ${item.qty}${item.lineNote ? ` | Note: ${item.lineNote}` : ""}`
    ),
    "------------------------------------------------------------",
    `Total Line Items: ${requestRecord.items.length}`,
    `Total Requested Units: ${requestRecord.totalUnits}`,
    requestRecord.notes ? `\nProject Notes:\n${requestRecord.notes}` : null,
    "",
    "Thank you,",
    requestRecord.contactName,
    requestRecord.company,
  ];
  return lines.filter((line) => line !== null).join("\n");
}

export function buildWhatsAppUrl(requestRecord, whatsappNumber = "") {
  const digits = String(whatsappNumber || "").replace(/\D/g, "");
  const text = encodeURIComponent(generateWhatsAppMessage(requestRecord));
  return digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
}

export function buildEmailUrl(requestRecord, recipientEmail = "") {
  const to = String(recipientEmail || "").trim();
  const subject = encodeURIComponent(
    `${requestRecord.requestType} — ${requestRecord.referenceId} (${requestRecord.company})`
  );
  const body = encodeURIComponent(generateEmailBody(requestRecord));
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
