import React from "react";
import { Reveal } from "./Reveal.jsx";
import { CATEGORY_MEDIA, SITE_MEDIA } from "../data/media.js";

const STEPS = [
  {
    num: "01",
    title: "Browse Families",
    body: "Filter by compute, power, RF, memory, analog, or MEMS device family.",
    image: CATEGORY_MEDIA["mcu-soc"],
  },
  {
    num: "02",
    title: "Inspect Specs",
    body: "Open each part page for package view, ratings, and reference volume tiers.",
    image: SITE_MEDIA.heroDie,
  },
  {
    num: "03",
    title: "Check Vendor",
    body: "Verify manufacturer region, process focus, and reference standards notes.",
    image: SITE_MEDIA.packageBga,
  },
  {
    num: "04",
    title: "Draft Quote",
    body: "Pre-fill part numbers and quantities to export a local TXT or JSON draft.",
    image: SITE_MEDIA.waferMacro,
  },
];

export function ProcessStrip() {
  return (
    <section className="border-b border-line bg-paper py-10 md:py-14" aria-labelledby="process-heading">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-7 max-w-[56ch]">
          <p className="tabular-mono m-0 mb-2 text-[0.75rem] font-medium uppercase tracking-[0.09em] text-gold-text">
            Workflow
          </p>
          <h2
            id="process-heading"
            className="m-0 font-display text-[clamp(1.75rem,3.2vw,2.45rem)] font-semibold leading-[1.14] tracking-[-0.022em] text-navy"
          >
            Four steps from lookup to quote draft
          </h2>
        </div>

        <div className="relative">
          {/* Thin numbered connecting line on lg+ */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-[18px] hidden h-[1.5px] bg-gradient-to-r from-gold-dark via-brand/40 to-gold-dark lg:block"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 65} className="relative min-w-0">
                <div className="mb-4 flex items-center gap-3">
                  <span className="tabular-mono relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-dark bg-white text-[0.76rem] font-bold text-navy">
                    {step.num}
                  </span>
                  <span className="h-[1px] flex-1 bg-line lg:hidden" aria-hidden="true" />
                </div>

                <div className="card-motion overflow-hidden rounded-2xl border border-line bg-white">
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-navy-deep">
                    <img
                      src={step.image.src}
                      alt={step.image.alt}
                      loading="lazy"
                      decoding="async"
                      className="block h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.05]"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="m-0 mb-1.5 font-display text-[1.08rem] font-semibold text-navy">
                      {step.title}
                    </h3>
                    <p className="m-0 text-[0.84rem] leading-[1.55] text-ink-secondary">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
