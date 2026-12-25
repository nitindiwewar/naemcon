import React from "react";
import { Reveal } from "./Reveal.jsx";
import { ArrowRightIcon } from "./Icons.jsx";

export function ManufacturersSection({
  manufacturers,
  manufacturerCounts,
  activeManufacturer,
  onSelectManufacturer,
}) {
  return (
    <section id="manufacturers" className="bg-paper pb-20 pt-12 md:pb-24 md:pt-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {manufacturers.map((mfr, idx) => {
            const count = manufacturerCounts[mfr.id] || 0;
            const isSelected = activeManufacturer === mfr.id;
            const stagger = idx % 3 === 1 ? "lg:translate-y-7" : idx % 3 === 2 ? "lg:translate-y-3" : "";
            return (
              <Reveal key={mfr.id} delay={idx * 50} className={stagger}>
                <article
                  className={`card-motion flex h-full min-w-0 flex-col rounded-2xl border p-6 ${
                    isSelected
                      ? "border-brand bg-brand-wash"
                      : "border-line bg-white hover:border-brand"
                  }`}
                >
                <div className="mb-3 flex items-start justify-between gap-2">
                  <span className="tabular-mono rounded-full bg-gold-wash px-2.5 py-0.5 text-[0.68rem] font-bold text-gold-text">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="tabular-mono shrink-0 rounded-full bg-brand-wash px-2.5 py-0.5 text-[0.7rem] font-bold text-brand">
                    {count} {count === 1 ? "part" : "parts"}
                  </span>
                </div>

                <h2 className="m-0 font-display text-[1.18rem] font-semibold leading-[1.28] text-navy">{mfr.name}</h2>
                <span className="mt-0.5 text-[0.78rem] text-ink-muted">{mfr.region}</span>

                <p className="m-0 mt-3 mb-4 text-[0.86rem] leading-[1.58] text-ink-secondary">
                  {mfr.description}
                </p>

                <dl className="m-0 mb-5 space-y-1.5 border-t border-line pt-3 text-[0.78rem]">
                  <div className="flex flex-wrap justify-between gap-x-2">
                    <dt className="text-ink-muted">Process</dt>
                    <dd className="tabular-mono m-0 text-navy">{mfr.processFocus}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-x-2">
                    <dt className="text-ink-muted">Standards Note</dt>
                    <dd className="tabular-mono m-0 text-gold-text">{mfr.certifications}</dd>
                  </div>
                </dl>

                <div className="mt-auto">
                  <button
                    type="button"
                    className={`btn-soft group inline-flex w-full items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-[0.82rem] font-semibold ${
                      isSelected
                        ? "border-navy bg-navy text-white hover:bg-brand"
                        : "border-brand-border bg-white text-brand hover:border-navy hover:bg-navy hover:text-white"
                    }`}
                    onClick={() => onSelectManufacturer(mfr.id)}
                    aria-pressed={isSelected}
                  >
                    <span>
                      {isSelected ? `Filtering ${mfr.shortName}` : `View ${mfr.shortName} Products`}
                    </span>
                    <ArrowRightIcon size={13} className="arrow-nudge" />
                  </button>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
