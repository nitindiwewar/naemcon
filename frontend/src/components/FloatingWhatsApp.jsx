import React, { useState } from "react";
import { CONTACT_CONFIG } from "../data/contact.js";

function WhatsAppGlyph() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.85 11.85 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8a9.85 9.85 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.87 9.87 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

export function FloatingWhatsApp({ hidden = false }) {
  const [noticeOpen, setNoticeOpen] = useState(false);

  if (hidden) return null;

  const hasNumber = Boolean(CONTACT_CONFIG.whatsappNumber);
  const href = hasNumber
    ? `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        CONTACT_CONFIG.whatsappPrefill
      )}`
    : "";

  return (
    <div className="no-print fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 flex flex-col items-end gap-2 sm:bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:right-[max(1.25rem,env(safe-area-inset-right))]">
      {noticeOpen && !hasNumber && (
        <div
          role="status"
          className="max-w-[260px] rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[0.78rem] text-[#475569] shadow-[0_12px_30px_rgba(11,25,41,0.14)]"
        >
          Direct WhatsApp chat will be enabled once the business number is finalized. Please use
          the Contact Us form in the meantime.
        </div>
      )}

      {hasNumber ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.34)] transition-transform duration-200 hover:scale-105 hover:bg-[#1FB858] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1749AD] sm:h-13 sm:w-13"
        >
          <WhatsAppGlyph />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => setNoticeOpen((o) => !o)}
          aria-label="WhatsApp inquiry information"
          title="Chat on WhatsApp"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.3)] transition-transform duration-200 hover:scale-105 hover:bg-[#1FB858] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1749AD] sm:h-13 sm:w-13"
        >
          <WhatsAppGlyph />
        </button>
      )}
    </div>
  );
}
