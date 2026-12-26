/**
 * Public frontend contact & map configuration.
 * Values are loaded from Vite environment variables (VITE_*).
 * Leave unset when verified business details are not yet provided; the UI
 * explicitly indicates unconfigured items instead of displaying fake data.
 */
export const CONTACT_CONFIG = {
  companyName: "NAEMCON Semiconductors",
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  whatsappPrefill:
    "Hello, I would like to inquire about your semiconductor and electronic component products.",
  email: (import.meta.env.VITE_CONTACT_EMAIL || "").trim(),
  phone: (import.meta.env.VITE_CONTACT_PHONE || "").trim(),
  address: (import.meta.env.VITE_OFFICE_ADDRESS || "").trim(),
  businessHours: (import.meta.env.VITE_BUSINESS_HOURS || "").trim(),
  mapsEmbedUrl: (import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || "").trim(),
  mapsDirectionsUrl: (import.meta.env.VITE_GOOGLE_MAPS_DIRECTIONS_URL || "").trim(),
  apiEndpoint: (import.meta.env.VITE_RFQ_API_URL || "/api/rfq").trim(),
};
