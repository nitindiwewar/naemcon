import React, { useState } from "react";
import { CONTACT_CONFIG } from "../data/contact.js";
import { ArrowRightIcon } from "../components/Icons.jsx";

const INQUIRY_TYPES = [
  "General Inquiry",
  "Component Sourcing",
  "Product Specifications",
  "Quote Follow-Up",
  "Business Partnership",
];

function isSafeHttpsUrl(value) {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function ContactGlyph({ kind }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  if (kind === "pin") {
    return (
      <svg {...props}>
        <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    );
  }
  if (kind === "mail") {
    return (
      <svg {...props}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    );
  }
  if (kind === "phone") {
    return (
      <svg {...props}>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function ContactPage({ onNavigate }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const validate = () => {
    const next = {};
    if (!fullName.trim()) next.fullName = "Full name is required.";
    if (!email.trim()) {
      next.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (phone.trim()) {
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 16) {
        next.phone = "Enter a valid phone number (7–16 digits).";
      }
    }
    if (!message.trim()) next.message = "Please enter your message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setStatus({ type: "", text: "" });
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch(CONTACT_CONFIG.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact",
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim() || "Contact Inquiry",
          inquiryType,
          message: message.trim(),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Your inquiry could not be delivered right now. Please try again later or reach our team directly.",
        });
        return;
      }

      setStatus({
        type: "success",
        text: "Thank you for contacting NAEMCON Semiconductors. Your message has been received and our team will respond shortly.",
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setInquiryType(INQUIRY_TYPES[0]);
      setMessage("");
      setErrors({});
    } catch {
      setStatus({
        type: "error",
        text: "Unable to reach the inquiry service right now. Please check your connection and try again later.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const hasSafeMapEmbed = isSafeHttpsUrl(CONTACT_CONFIG.mapsEmbedUrl);
  const directionsUrl = isSafeHttpsUrl(CONTACT_CONFIG.mapsDirectionsUrl)
    ? CONTACT_CONFIG.mapsDirectionsUrl
    : CONTACT_CONFIG.address
      ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
          CONTACT_CONFIG.address
        )}`
      : "";

  const inputClass = (hasErr) =>
    `h-11 w-full rounded-lg border bg-white px-3.5 text-base text-[#0B1929] placeholder:text-[#64748B] transition-colors focus:border-[#1749AD] focus:outline-none sm:text-[0.9rem] ${
      hasErr ? "border-[#DC2626]" : "border-[#CBD5E1]"
    }`;

  return (
    <div className="bg-white pt-[68px]">
      {/* Contact Hero */}
      <section className="border-b border-[#E2E8F0] bg-[#F7F9FC] py-6 md:py-8">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-2 text-[0.78rem] text-[#64748B]">
            <a href="/" onClick={(e) => go(e, "/")} className="hover:text-[#1749AD]">
              Home
            </a>
            <span className="mx-2 text-[#CBD5E1]">/</span>
            <span className="text-[#0B1929]">Contact Us</span>
          </nav>

          <div className="max-w-[58ch]">
            <h1 className="m-0 text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0B1929]">
              Let&apos;s Connect
            </h1>
            <p className="m-0 mt-2 text-[0.95rem] leading-[1.55] text-[#475569]">
              Get in touch with our team for semiconductor component inquiries, product
              information, and quote requests.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information + Inquiry Form */}
      <section className="border-b border-[#E2E8F0] py-8 md:py-10">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Structured Contact Information Panel */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F7F9FC] p-6 sm:p-8">
              <p className="m-0 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#1749AD]">
                Direct Details
              </p>
              <h2 className="m-0 mt-1.5 text-[1.28rem] font-semibold tracking-[-0.015em] text-[#0B1929]">
                {CONTACT_CONFIG.companyName}
              </h2>

              <dl className="m-0 mt-6 space-y-5 text-[0.9rem]">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1749AD] ring-1 ring-[#E2E8F0]">
                    <ContactGlyph kind="pin" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
                      Office Address
                    </dt>
                    <dd className="m-0 mt-1 leading-[1.55] text-[#0B1929]">
                      {CONTACT_CONFIG.address || (
                        <span className="text-[#475569]">
                          Office address details will be published here once confirmed.
                        </span>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1749AD] ring-1 ring-[#E2E8F0]">
                    <ContactGlyph kind="mail" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
                      Email Address
                    </dt>
                    <dd className="m-0 mt-1">
                      {CONTACT_CONFIG.email ? (
                        <a
                          href={`mailto:${CONTACT_CONFIG.email}`}
                          className="break-all font-medium text-[#1749AD] hover:underline"
                        >
                          {CONTACT_CONFIG.email}
                        </a>
                      ) : (
                        <span className="text-[#475569]">
                          Reach our team using the contact form on this page.
                        </span>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1749AD] ring-1 ring-[#E2E8F0]">
                    <ContactGlyph kind="phone" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
                      Phone Number
                    </dt>
                    <dd className="m-0 mt-1">
                      {CONTACT_CONFIG.phone ? (
                        <a
                          href={`tel:${CONTACT_CONFIG.phone.replace(/[^\d+]/g, "")}`}
                          className="tabular-mono font-medium text-[#1749AD] hover:underline"
                        >
                          {CONTACT_CONFIG.phone}
                        </a>
                      ) : (
                        <span className="text-[#475569]">
                          Direct phone details are shared upon inquiry.
                        </span>
                      )}
                    </dd>
                  </div>
                </div>

                {CONTACT_CONFIG.businessHours && (
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1749AD] ring-1 ring-[#E2E8F0]">
                      <ContactGlyph kind="clock" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
                        Business Hours
                      </dt>
                      <dd className="m-0 mt-1 leading-[1.55] text-[#0B1929]">
                        {CONTACT_CONFIG.businessHours}
                      </dd>
                    </div>
                  </div>
                )}
              </dl>

              <div className="mt-7 border-t border-[#E2E8F0] pt-6">
                <p className="m-0 text-[0.84rem] text-[#475569]">
                  Have a specific part number and required quantity ready?
                </p>
                <a
                  href="/request-quote"
                  onClick={(e) => go(e, "/request-quote")}
                  className="group mt-2.5 inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#1749AD] hover:text-[#123B8C]"
                >
                  <span>Open Request a Quote</span>
                  <ArrowRightIcon size={14} className="arrow-nudge" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:p-9"
            >
              <h2 className="m-0 text-[1.35rem] font-semibold tracking-[-0.015em] text-[#0B1929]">
                Send an Inquiry
              </h2>
              <p className="m-0 mb-6 mt-1 text-[0.88rem] text-[#64748B]">
                Fields marked with <span className="text-[#DC2626]">*</span> are required.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-[0.8rem] font-medium text-[#0B1929]">
                    Full Name <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }));
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "contact-name-error" : undefined}
                    className={inputClass(Boolean(errors.fullName))}
                  />
                  {errors.fullName && (
                    <p id="contact-name-error" role="alert" className="m-0 mt-1 text-[0.76rem] text-[#DC2626]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-[0.8rem] font-medium text-[#0B1929]">
                    Email Address <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={inputClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="m-0 mt-1 text-[0.76rem] text-[#DC2626]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-[0.8rem] font-medium text-[#0B1929]">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
                    }}
                    placeholder="+1 / +91 ..."
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                    className={inputClass(Boolean(errors.phone))}
                  />
                  {errors.phone && (
                    <p id="contact-phone-error" role="alert" className="m-0 mt-1 text-[0.76rem] text-[#DC2626]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-company" className="mb-1.5 block text-[0.8rem] font-medium text-[#0B1929]">
                    Company Name
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className={inputClass(false)}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="mb-1.5 block text-[0.8rem] font-medium text-[#0B1929]">
                  Subject / Inquiry Type
                </label>
                <select
                  id="contact-subject"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className={inputClass(false)}
                >
                  {INQUIRY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-1.5 block text-[0.8rem] font-medium text-[#0B1929]">
                  Message <span className="text-[#DC2626]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((p) => ({ ...p, message: "" }));
                  }}
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="Share part numbers, specifications, or how our team can help..."
                  className={`w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-base text-[#0B1929] placeholder:text-[#64748B] focus:border-[#1749AD] focus:outline-none sm:text-[0.9rem] ${
                    errors.message ? "border-[#DC2626]" : "border-[#CBD5E1]"
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="m-0 mt-1 text-[0.76rem] text-[#DC2626]">
                    {errors.message}
                  </p>
                )}
              </div>

              {status.text && (
                <div
                  role={status.type === "error" ? "alert" : "status"}
                  className={`mt-5 rounded-lg border px-4 py-3 text-[0.86rem] ${
                    status.type === "error"
                      ? "border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]"
                      : "border-[#BBF7D0] bg-[#F0FDF4] text-[#16A34A]"
                  }`}
                >
                  {status.text}
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-soft inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1749AD] px-7 text-[0.9rem] font-medium text-white hover:bg-[#123B8C] disabled:opacity-60 sm:w-auto"
                >
                  {submitting && (
                    <svg
                      className="h-4 w-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeOpacity="0.25"
                        strokeWidth="3"
                      />
                      <path
                        d="M22 12a10 10 0 0 0-10-10"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Full-Width Google Maps Section (verified office location only) */}
      <section className="overflow-x-clip bg-[#F7F9FC] py-10 md:py-16" aria-labelledby="map-heading">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
                Location
              </p>
              <h2
                id="map-heading"
                className="m-0 mt-1.5 text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.16] tracking-[-0.02em] text-[#0B1929]"
              >
                Visit Our Office
              </h2>
              {CONTACT_CONFIG.address && (
                <p className="m-0 mt-1.5 max-w-[60ch] text-[0.92rem] text-[#475569]">
                  {CONTACT_CONFIG.address}
                </p>
              )}
            </div>

            {directionsUrl && (
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-soft inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 text-[0.84rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD] sm:w-auto"
              >
                <span>Get Directions on Google Maps</span>
                <ArrowRightIcon size={14} />
              </a>
            )}
          </div>

          <div className="w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
            {hasSafeMapEmbed ? (
              <iframe
                src={CONTACT_CONFIG.mapsEmbedUrl}
                title={`${CONTACT_CONFIG.companyName} office location on Google Maps`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[280px] w-full border-0 sm:h-[320px] md:h-[350px] lg:h-[430px]"
                allowFullScreen
              />
            ) : (
              <div className="flex h-[280px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7F9FC] via-white to-[#EDF3FA] px-6 text-center sm:h-[320px] md:h-[350px]">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EDF3FA] text-[#1749AD]">
                  <ContactGlyph kind="pin" />
                </span>
                <p className="m-0 text-[1rem] font-semibold text-[#0B1929]">
                  Interactive Office Map Coming Soon
                </p>
                <p className="m-0 mt-1.5 max-w-[44ch] text-[0.86rem] leading-[1.6] text-[#64748B]">
                  Our verified office location map and directions will appear here once finalized.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
