import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "./Icons.jsx";
import { RequestQuoteSection } from "./RequestQuoteSection.jsx";

export function RequestQuoteModal({
  open,
  products,
  manufacturers,
  initialPartId,
  onClose,
  onNavigate,
}) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#060f1d]/70 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-quote-modal-title"
        className="animate-modal-pop flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_32px_80px_rgba(0,0,0,0.45)]"
      >
        <header className="z-10 flex shrink-0 items-center justify-between gap-4 border-b border-line bg-white px-4 py-3.5 sm:px-6">
          <div>
            <h2
              id="request-quote-modal-title"
              className="m-0 font-display text-[1.15rem] font-semibold text-navy"
            >
              Request a Quote
            </h2>
            <p className="m-0 mt-0.5 text-[0.78rem] text-ink-secondary">
              Build a validated quote draft for your parts.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close quote request"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-paper text-ink-secondary hover:border-brand hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            <CloseIcon size={15} />
          </button>
        </header>
        <div className="min-h-0 overflow-y-auto overscroll-contain">
          <RequestQuoteSection
            products={products}
            manufacturers={manufacturers}
            initialPartId={initialPartId}
            onNavigate={onNavigate}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
