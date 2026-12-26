/**
 * Destination contact details for outgoing RFQ requests.
 * - whatsappNumber: digits only including country code (e.g. "919876543210").
 *   Leave empty to open WhatsApp with the prefilled RFQ message so the sender picks a contact.
 * - email: recipient email address (e.g. "sales@naemcon.com").
 *   Leave empty to open the user's default mail client with the prefilled RFQ.
 */
export const CONTACT_CONFIG = {
  whatsappNumber: "",
  email: "",
};
