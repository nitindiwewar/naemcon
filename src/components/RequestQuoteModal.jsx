import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CONTACT_CONFIG } from "../data/contact.js";
import { CloseIcon } from "./Icons.jsx";

export function RequestQuoteModal({
  open,
  products,
  manufacturers,
  initialPartId = "",
  onClose,
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prevFocusRef = useRef(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [productName, setProductName] = useState("");
  const [partNumber, setPartNumber] = useState("");
  const [manufacturerName, setManufacturerName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({ type: "", text: "" });

  // Prefill product info whenever modal opens with a selected part
  useEffect(() => {
    if (!open) return;
    setSubmitState({ type: "", text: "" });
    setErrors({});
    if (initialPartId) {
      const matched = products.find((p) => p.id === initialPartId);
      if (matched) {
        const mfr = manufacturers.find((m) => m.id === matched.manufacturerId);
        setProductName(matched.name);
        setPartNumber(matched.partNumber);
        setManufacturerName(mfr?.name || "");
      }
    } else {
      setProductName("");
      setPartNumber("");
      setManufacturerName("");
    }
  }, [open, initialPartId, products, manufacturers]);

  // Modal accessibility: scroll lock, Escape close, focus trap, focus restore
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    prevFocusRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (prevFocusRef.current instanceof HTMLElement) {
        prevFocusRef.current.focus();
      }
    };
  }, [open, onClose]);

  const validate = () => {
    const next = {};
    if (!fullName.trim()) next.fullName = "Full name is required.";
    if (!email.trim()) {
      next.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    const phoneDigits = phone.replace(/\D/g, "");
    if (!phone.trim()) {
      next.phone = "Phone number is required.";
    } else if (phoneDigits.length < 7 || phoneDigits.length > 16) {
      next.phone = "Enter a valid phone number (include country code if applicable).";
    }
    if (!company.trim()) next.company = "Company name is required.";

    if (quantity.trim()) {
      const q = Number(quantity);
      if (!Number.isInteger(q) || q < 1 || q > 10000000) {
        next.quantity = "Enter a positive whole number.";
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitState({ type: "", text: "" });
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch(CONTACT_CONFIG.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "rfq",
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          productName: productName.trim(),
          partNumber: partNumber.trim(),
          manufacturerName: manufacturerName.trim(),
          quantity: quantity.trim() ? Number(quantity) : null,
          targetDate: targetDate.trim(),
          message: message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setSubmitState({
          type: "error",
          text:
            data.error ||
            "Request could not be submitted. Please check backend email configuration and try again.",
        });
        return;
      }

      setSubmitState({
        type: "success",
        text: "Your quote request has been accepted for delivery. Our team will follow up.",
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setQuantity("");
      setTargetDate("");
      setMessage("");
      if (!initialPartId) {
        setProductName("");
        setPartNumber("");
        setManufacturerName("");
      }
      setErrors({});
    } catch {
      setSubmitState({
        type: "error",
        text: "Network error — the RFQ email service could not be reached. Please try again later.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  const inputClass = (hasErr) =>
    `h-11 w-full rounded-lg border bg-white px-3 text-base text-[#0B1929] placeholder:text-[#64748B] focus:border-[#1749AD] focus:outline-none sm:h-10 sm:text-[0.88rem] ${
      hasErr ? "border-[#DC2626]" : "border-[#CBD5E1]"
    }`;

  return createPortal(
    <div
      className="animate-backdrop-in fixed inset-0 z-[120] flex items-center justify-center bg-[#0B1929]/55 p-3 backdrop-blur-xs sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="rfq-modal-title"
        className="animate-modal-pop flex max-h-[92dvh] w-full max-w-[660px] flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_70px_rgba(11,25,41,0.22)]"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E2E8F0] px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <h2
              id="rfq-modal-title"
              className="m-0 text-[1.3rem] font-semibold tracking-[-0.015em] text-[#0B1929]"
            >
              Request a Quote
            </h2>
            <p className="m-0 mt-1 text-[0.86rem] text-[#64748B]">
              Share your requirements with our team.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close Request a Quote modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] text-[#475569] transition-colors hover:border-[#1749AD] hover:text-[#1749AD]"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="min-h-0 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6"
        >
          {/* 4 Mandatory Contact Fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="rfq-full-name" className="mb-1 block text-[0.78rem] font-medium text-[#0B1929]">
                Full Name <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="rfq-full-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }));
                }}
                aria-required="true"
                aria-invalid={Boolean(errors.fullName)}
                className={inputClass(Boolean(errors.fullName))}
              />
              {errors.fullName && (
                <p role="alert" className="m-0 mt-1 text-[0.74rem] text-[#DC2626]">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="rfq-email" className="mb-1 block text-[0.78rem] font-medium text-[#0B1929]">
                Email Address <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="rfq-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                }}
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                className={inputClass(Boolean(errors.email))}
              />
              {errors.email && (
                <p role="alert" className="m-0 mt-1 text-[0.74rem] text-[#DC2626]">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="rfq-phone" className="mb-1 block text-[0.78rem] font-medium text-[#0B1929]">
                Phone Number <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="rfq-phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
                }}
                placeholder="+1 / +91 ..."
                aria-required="true"
                aria-invalid={Boolean(errors.phone)}
                className={inputClass(Boolean(errors.phone))}
              />
              {errors.phone && (
                <p role="alert" className="m-0 mt-1 text-[0.74rem] text-[#DC2626]">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="rfq-company" className="mb-1 block text-[0.78rem] font-medium text-[#0B1929]">
                Company Name <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="rfq-company"
                type="text"
                autoComplete="organization"
                value={company}
                onChange={(e) => {
                  setCompany(e.target.value);
                  if (errors.company) setErrors((p) => ({ ...p, company: "" }));
                }}
                aria-required="true"
                aria-invalid={Boolean(errors.company)}
                className={inputClass(Boolean(errors.company))}
              />
              {errors.company && (
                <p role="alert" className="m-0 mt-1 text-[0.74rem] text-[#DC2626]">
                  {errors.company}
                </p>
              )}
            </div>
          </div>

          {/* Optional Product & Requirement Fields */}
          <div className="mt-5 border-t border-[#E2E8F0] pt-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="rfq-product" className="mb-1 block text-[0.78rem] font-medium text-[#475569]">
                  Product Name
                </label>
                <input
                  id="rfq-product"
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className={inputClass(false)}
                />
              </div>

              <div>
                <label htmlFor="rfq-mpn" className="mb-1 block text-[0.78rem] font-medium text-[#475569]">
                  Manufacturer Part Number
                </label>
                <input
                  id="rfq-mpn"
                  type="text"
                  value={partNumber}
                  onChange={(e) => setPartNumber(e.target.value)}
                  className={`tabular-mono ${inputClass(false)}`}
                />
              </div>

              <div>
                <label htmlFor="rfq-mfr" className="mb-1 block text-[0.78rem] font-medium text-[#475569]">
                  Manufacturer
                </label>
                <input
                  id="rfq-mfr"
                  type="text"
                  value={manufacturerName}
                  onChange={(e) => setManufacturerName(e.target.value)}
                  className={inputClass(false)}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                <div>
                  <label htmlFor="rfq-qty" className="mb-1 block text-[0.78rem] font-medium text-[#475569]">
                    Quantity
                  </label>
                  <input
                    id="rfq-qty"
                    type="number"
                    min="1"
                    step="1"
                    value={quantity}
                    onChange={(e) => {
                      setQuantity(e.target.value);
                      if (errors.quantity) setErrors((p) => ({ ...p, quantity: "" }));
                    }}
                    aria-invalid={Boolean(errors.quantity)}
                    className={`tabular-mono ${inputClass(Boolean(errors.quantity))}`}
                  />
                  {errors.quantity && (
                    <p role="alert" className="m-0 mt-1 text-[0.72rem] text-[#DC2626]">
                      {errors.quantity}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="rfq-date" className="mb-1 block text-[0.78rem] font-medium text-[#475569]">
                    Target Date
                  </label>
                  <input
                    id="rfq-date"
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className={inputClass(false)}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="rfq-message" className="mb-1 block text-[0.78rem] font-medium text-[#475569]">
                Additional Requirements / Message
              </label>
              <textarea
                id="rfq-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-y rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-base text-[#0B1929] placeholder:text-[#64748B] focus:border-[#1749AD] focus:outline-none sm:text-[0.88rem]"
              />
            </div>
          </div>

          {submitState.text && (
            <div
              role={submitState.type === "error" ? "alert" : "status"}
              className={`mt-4 rounded-lg border px-4 py-3 text-[0.84rem] ${
                submitState.type === "error"
                  ? "border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]"
                  : "border-[#BBF7D0] bg-[#F0FDF4] text-[#16A34A]"
              }`}
            >
              {submitState.text}
            </div>
          )}

          <div className="mt-6 flex flex-col-reverse items-stretch justify-end gap-2.5 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="btn-soft inline-flex h-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-4 text-[0.85rem] font-medium text-[#475569] hover:border-[#CBD5E1] hover:text-[#0B1929] sm:h-10"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-soft inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1749AD] px-6 text-[0.86rem] font-medium text-white hover:bg-[#123B8C] disabled:opacity-60 sm:h-10"
            >
              {submitting && (
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
                  <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              )}
              <span>{submitting ? "Submitting..." : "Submit Request"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
