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
  address: (import.meta.env.VITE_OFFICE_ADDRESS || "").trim() || "Nagpur, Maharashtra, India",
  businessHours: (import.meta.env.VITE_BUSINESS_HOURS || "").trim(),
  mapsEmbedUrl:
    (import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || "").trim() ||
    "https://maps.google.com/maps?q=Nagpur,+Maharashtra,+India&t=&z=12&ie=UTF8&iwloc=&output=embed",
  mapsDirectionsUrl:
    (import.meta.env.VITE_GOOGLE_MAPS_DIRECTIONS_URL || "").trim() ||
    "https://www.google.com/maps/dir/?api=1&destination=Nagpur%2C+Maharashtra%2C+India",
  apiEndpoint: (import.meta.env.VITE_RFQ_API_URL || "/api/rfq").trim(),
};
