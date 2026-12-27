import React from "react";
import { ManufacturerLogo } from "./ManufacturerLogo.jsx";
import { ArrowRightIcon } from "./Icons.jsx";

export function ManufacturersSection({
  manufacturers,
  manufacturerCounts,
  activeManufacturer,
  onSelectManufacturer,
}) {
  return (
    <section id="manufacturers" className="bg-white py-7 md:py-9">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {manufacturers.length === 0 ? (
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] px-6 py-12 text-center text-[0.9rem] text-[#475569]">
            No matching manufacturers found.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {manufacturers.map((mfr) => {
              const count = manufacturerCounts[mfr.id] || 0;
              const isSelected = activeManufacturer === mfr.id;
              return (
                <article
                  key={mfr.id}
                  className={`group flex h-full min-w-0 flex-col rounded-2xl border p-5 transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(11,25,41,0.06)] sm:p-6 ${
                    isSelected
                      ? "border-[#1749AD] bg-[#EDF3FA]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD8EA]"
                  }`}
                >
                  {/* Prominent manufacturer logo header */}
                  <div className="mb-5 flex min-h-[76px] flex-wrap items-center justify-between gap-2.5 rounded-xl bg-[#F7F9FC] px-3.5 py-3.5 sm:min-h-[84px] sm:flex-nowrap sm:px-4 sm:py-4">
                    <ManufacturerLogo
                      manufacturer={mfr}
                      variant="card"
                      className="min-w-0"
                    />
                    <span className="tabular-mono shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[0.68rem] font-medium text-[#1749AD] ring-1 ring-[#E2E8F0] sm:text-[0.7rem]">
                      {count} {count === 1 ? "part" : "parts"}
                    </span>
                  </div>

                  <h2 className="m-0 text-[1.12rem] font-semibold leading-snug text-[#0B1929]">
                    {mfr.name}
                  </h2>
                  <p className="m-0 mt-1 text-[0.8rem] font-medium text-[#64748B]">
                    {mfr.focus}
                  </p>

                  <p className="m-0 mb-5 mt-3 text-[0.87rem] leading-[1.6] text-[#475569]">
                    {mfr.description}
                  </p>

                  <dl className="m-0 mb-5 space-y-1.5 border-t border-[#E2E8F0] pt-3.5 text-[0.78rem]">
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-[#64748B]">Process</dt>
                      <dd className="tabular-mono m-0 text-right text-[#0B1929]">
                        {mfr.processFocus}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => onSelectManufacturer(mfr.id)}
                    className={`btn-soft mt-auto inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border text-[0.84rem] font-medium ${
                      isSelected
                        ? "border-[#1749AD] bg-[#1749AD] text-white hover:bg-[#123B8C]"
                        : "border-[#E2E8F0] bg-[#F7F9FC] text-[#0B1929] hover:border-[#1749AD] hover:bg-[#EDF3FA] hover:text-[#1749AD]"
                    }`}
                  >
                    <span>Browse Products</span>
                    <ArrowRightIcon size={14} className="arrow-nudge" />
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
