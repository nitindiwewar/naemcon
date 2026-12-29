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
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({ type: "", text: "" });

  // Prefill description when modal opens from a specific product
  useEffect(() => {
    if (!open) return;
    setSubmitState({ type: "", text: "" });
    setErrors({});
    if (initialPartId) {
      const matched = products.find((p) => p.id === initialPartId);
      if (matched) {
        const mfr = manufacturers.find((m) => m.id === matched.manufacturerId);
        setSelectedProduct({
          name: matched.name,
          partNumber: matched.partNumber,
          manufacturerName: mfr?.name || "",
        });
        setDescription(
          `Part: ${matched.name} (${matched.partNumber})${
            mfr?.name ? ` — ${mfr.name}` : ""
          }\nQuantity: `
        );
        return;
      }
    }
    setSelectedProduct(null);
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
    if (!company.trim()) next.company = "Company name is required.";
    if (!email.trim()) {
      next.email = "Work email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    const phoneDigits = phone.replace(/\D/g, "");
    if (!phone.trim()) {
      next.phone = "Phone number is required.";
    } else if (phoneDigits.length < 7 || phoneDigits.length > 16) {
      next.phone = "Enter a valid phone number.";
    }
    if (!description.trim()) {
      next.description = "Please describe your part numbers, quantities, or notes.";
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
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          productName: selectedProduct?.name || "",
          partNumber: selectedProduct?.partNumber || "",
          manufacturerName: selectedProduct?.manufacturerName || "",
          message: description.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setSubmitState({
          type: "error",
          text:
            data.error ||
            "Request could not be submitted right now. Please try again later.",
        });
        return;
      }

      setSubmitState({
        type: "success",
        text: "Your quote request has been received. Our team will follow up directly.",
      });
      setFullName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setDescription("");
      setSelectedProduct(null);
      setErrors({});
    } catch {
      setSubmitState({
        type: "error",
        text: "Unable to reach the quote service right now. Please check your connection and try again later.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  const inputClass = (hasErr) =>
    `h-11 w-full rounded-lg border bg-[#F7F9FC] px-3.5 text-base text-[#0B1929] placeholder:text-[#64748B] transition-colors focus:border-[#1749AD] focus:bg-white focus:outline-none sm:text-[0.9rem] ${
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
        className="animate-modal-pop flex max-h-[92dvh] w-full max-w-[580px] flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] border-t-[3px] border-t-[#1749AD] bg-white shadow-[0_24px_70px_rgba(11,25,41,0.22)]"
      >
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 px-5 pb-4 pt-6 sm:px-8 sm:pt-7">
          <div className="min-w-0">
            <p className="m-0 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
              Request for Quotation
            </p>
            <h2
              id="rfq-modal-title"
              className="m-0 mt-1 text-[1.65rem] font-semibold leading-tight tracking-[-0.025em] text-[#0B1929]"
            >
              RFQ Form
            </h2>
            <p className="m-0 mt-1.5 text-[0.9rem] leading-[1.5] text-[#475569]">
              Share your part numbers and quantities. Our team replies directly.
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close RFQ Form modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F7F9FC] text-[#475569] transition-colors hover:border-[#1749AD] hover:text-[#1749AD]"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-6 pt-1 sm:px-8 sm:pb-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="rfq-full-name"
                className="mb-1.5 block text-[0.8rem] font-semibold text-[#0B1929]"
              >
                Full Name <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="rfq-full-name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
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
              <label
                htmlFor="rfq-company"
                className="mb-1.5 block text-[0.8rem] font-semibold text-[#0B1929]"
              >
                Company Name <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="rfq-company"
                type="text"
                autoComplete="organization"
                placeholder="Company name"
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

            <div>
              <label
                htmlFor="rfq-email"
                className="mb-1.5 block text-[0.8rem] font-semibold text-[#0B1929]"
              >
                Work Email <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="rfq-email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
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
              <label
                htmlFor="rfq-phone"
                className="mb-1.5 block text-[0.8rem] font-semibold text-[#0B1929]"
              >
                Phone Number <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="rfq-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
                }}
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
          </div>

          <div className="mt-4">
            <label
              htmlFor="rfq-description"
              className="mb-1.5 block text-[0.8rem] font-semibold text-[#0B1929]"
            >
              Description <span className="text-[#DC2626]">*</span>
            </label>
            <textarea
              id="rfq-description"
              rows={4}
              placeholder="Part numbers, quantities, target delivery, or notes..."
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors((p) => ({ ...p, description: "" }));
              }}
              aria-required="true"
              aria-invalid={Boolean(errors.description)}
              className={`w-full resize-y rounded-lg border bg-[#F7F9FC] px-3.5 py-2.5 text-base text-[#0B1929] placeholder:text-[#64748B] transition-colors focus:border-[#1749AD] focus:bg-white focus:outline-none sm:text-[0.9rem] ${
                errors.description ? "border-[#DC2626]" : "border-[#CBD5E1]"
              }`}
            />
            {errors.description && (
              <p role="alert" className="m-0 mt-1 text-[0.74rem] text-[#DC2626]">
                {errors.description}
              </p>
            )}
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

          <button
            type="submit"
            disabled={submitting}
            className="btn-soft mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1749AD] px-6 text-[0.94rem] font-semibold text-white shadow-[0_6px_18px_rgba(23,73,173,0.2)] hover:bg-[#123B8C] disabled:opacity-60"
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
            <span>{submitting ? "Submitting..." : "Submit Quote Request"}</span>
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}
