/**
 * Reference pricing tier and local RFQ summary helpers.
 * Note: All pricing values are indicative sample data only — no live quote
 * generation, transmission, or order checkout exists.
 */

export function formatCurrency(value) {
  return `$${Number(value || 0).toFixed(2)}`;
}

export function getUnitPriceForQty(product, qty) {
  const safeQty = Math.max(1, Math.floor(Number(qty) || 1));
  const sorted = [...product.pricingTiers].sort((a, b) => a.minQty - b.minQty);
  let matched = sorted[0];
  for (const tier of sorted) {
    if (safeQty >= tier.minQty) {
      matched = tier;
    }
  }
  return matched;
}

export function getLowestPrice(product) {
  return Math.min(...product.pricingTiers.map((t) => t.unitPrice));
}

export function getBasePrice(product) {
  return product.pricingTiers[0].unitPrice;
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
