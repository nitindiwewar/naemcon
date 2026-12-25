import React from "react";
import { RequestQuoteSection } from "../components/RequestQuoteSection.jsx";

export function RequestQuotePage({ products, manufacturers, initialPartId = "", onNavigate }) {
  return (
    <>
      <section className="border-b border-line bg-white py-8 md:py-11">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[60ch]">
            <div className="animate-rule-draw gold-rule-gradient mb-4 h-[2px] w-14 rounded-full" aria-hidden="true" />
            <h1 className="m-0 font-display text-[clamp(2.15rem,4.4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-navy">
              Request Quote
            </h1>
            <p className="m-0 mt-3 text-[1rem] leading-[1.64] text-ink-secondary">
              List the part numbers and quantities you need to generate a validated quote draft in
              your browser.
            </p>
          </div>
        </div>
      </section>

      <RequestQuoteSection
        products={products}
        manufacturers={manufacturers}
        initialPartId={initialPartId}
        onNavigate={onNavigate}
      />
    </>
  );
}
