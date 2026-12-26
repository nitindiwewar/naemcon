import React, { useState } from "react";
import { CONTACT_CONFIG } from "../data/contact.js";

export function ContactPage({ onNavigate }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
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
    if (!message.trim()) next.message = "Please enter your message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
          message: message.trim(),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Unable to send inquiry. Please verify backend email configuration.",
        });
        return;
      }

      setStatus({
        type: "success",
        text: "Your inquiry has been accepted for delivery. Thank you for contacting NAEMCON.",
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
      setErrors({});
    } catch {
      setStatus({
        type: "error",
        text: "Network error — the contact email service could not be reached. Please try again later.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (hasErr) =>
    `h-11 w-full rounded-lg border bg-white px-3.5 text-[0.9rem] text-[#0B1929] placeholder:text-[#64748B] focus:border-[#1749AD] focus:outline-none ${
      hasErr ? "border-[#DC2626]" : "border-[#CBD5E1]"
    }`;

  return (
    <div className="bg-white pt-[68px]">
      <section className="border-b border-[#E2E8F0] bg-[#F7F9FC] py-10 md:py-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-3 text-[0.8rem] text-[#64748B]">
            <a href="/" onClick={(e) => go(e, "/")} className="hover:text-[#1749AD]">
              Home
            </a>
            <span className="mx-2 text-[#CBD5E1]">/</span>
            <span className="text-[#0B1929]">Contact Us</span>
          </nav>

          <div className="max-w-[58ch]">
            <h1 className="m-0 text-[clamp(2.25rem,4.5vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0B1929]">
              Contact Us
            </h1>
            <p className="m-0 mt-3 text-[0.98rem] leading-[1.6] text-[#475569]">
              Reach out with component questions, sourcing inquiries, or general business messages.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details + Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F7F9FC] p-6">
              <h2 className="m-0 mb-4 text-[1.15rem] font-semibold text-[#0B1929]">
                {CONTACT_CONFIG.companyName}
              </h2>
              <dl className="m-0 space-y-3.5 text-[0.9rem]">
                <div>
                  <dt className="text-[0.74rem] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
                    Office Address
                  </dt>
                  <dd className="m-0 mt-1 text-[#0B1929]">
                    {CONTACT_CONFIG.address || (
                      <span className="text-[#64748B]">
                        Pending configuration (<code>VITE_OFFICE_ADDRESS</code>)
                      </span>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="text-[0.74rem] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
                    Email
                  </dt>
                  <dd className="m-0 mt-1">
                    {CONTACT_CONFIG.email ? (
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="font-medium text-[#1749AD] hover:underline"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    ) : (
                      <span className="text-[#64748B]">
                        Pending configuration (<code>VITE_CONTACT_EMAIL</code>)
                      </span>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="text-[0.74rem] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
                    Phone
                  </dt>
                  <dd className="m-0 mt-1">
                    {CONTACT_CONFIG.phone ? (
                      <a
                        href={`tel:${CONTACT_CONFIG.phone.replace(/[^\d+]/g, "")}`}
                        className="font-medium text-[#1749AD] hover:underline"
                      >
                        {CONTACT_CONFIG.phone}
                      </a>
                    ) : (
                      <span className="text-[#64748B]">
                        Pending configuration (<code>VITE_CONTACT_PHONE</code>)
                      </span>
                    )}
                  </dd>
                </div>

                {CONTACT_CONFIG.businessHours && (
                  <div>
                    <dt className="text-[0.74rem] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
                      Business Hours
                    </dt>
                    <dd className="m-0 mt-1 text-[#0B1929]">{CONTACT_CONFIG.businessHours}</dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Interactive Google Maps Embed (configured only with verified office location) */}
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F9FC]">
              {CONTACT_CONFIG.mapsEmbedUrl ? (
                <div>
                  <iframe
                    src={CONTACT_CONFIG.mapsEmbedUrl}
                    title={`${CONTACT_CONFIG.companyName} office location`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-[280px] w-full border-0"
                    allowFullScreen
                  />
                  {CONTACT_CONFIG.mapsDirectionsUrl && (
                    <div className="border-t border-[#E2E8F0] bg-white px-4 py-3 text-right">
                      <a
                        href={CONTACT_CONFIG.mapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[0.82rem] font-medium text-[#1749AD] hover:underline"
                      >
                        Open in Google Maps →
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex h-[220px] flex-col items-center justify-center p-6 text-center">
                  <p className="m-0 text-[0.9rem] font-medium text-[#0B1929]">
                    Google Maps location pending configuration
                  </p>
                  <p className="m-0 mt-1.5 max-w-[36ch] text-[0.8rem] text-[#64748B]">
                    Set <code>VITE_GOOGLE_MAPS_EMBED_URL</code> with the verified office map embed
                    URL to display the interactive map.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_6px_24px_rgba(11,25,41,0.04)] sm:p-8"
            >
              <h2 className="m-0 text-[1.25rem] font-semibold text-[#0B1929]">Send a Message</h2>
              <p className="m-0 mb-6 mt-1 text-[0.88rem] text-[#64748B]">
                Fields marked with * are required.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-[0.8rem] font-medium text-[#0B1929]">
                    Full Name <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }));
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    className={inputClass(Boolean(errors.fullName))}
                  />
                  {errors.fullName && (
                    <p role="alert" className="m-0 mt-1 text-[0.76rem] text-[#DC2626]">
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
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    className={inputClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p role="alert" className="m-0 mt-1 text-[0.76rem] text-[#DC2626]">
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
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 / +91 ..."
                    className={inputClass(false)}
                  />
                </div>

                <div>
                  <label htmlFor="contact-company" className="mb-1.5 block text-[0.8rem] font-medium text-[#0B1929]">
                    Company Name
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className={inputClass(false)}
                  />
                </div>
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
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-[0.9rem] text-[#0B1929] placeholder:text-[#64748B] focus:border-[#1749AD] focus:outline-none ${
                    errors.message ? "border-[#DC2626]" : "border-[#CBD5E1]"
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="m-0 mt-1 text-[0.76rem] text-[#DC2626]">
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
                  className="btn-soft inline-flex h-11 items-center justify-center rounded-lg bg-[#1749AD] px-6 text-[0.9rem] font-medium text-white hover:bg-[#123B8C] disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
