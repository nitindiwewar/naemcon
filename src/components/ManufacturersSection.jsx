import React from "react";
import { ArrowRightIcon } from "./Icons.jsx";

function getMonogram(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function ManufacturersSection({
  manufacturers,
  manufacturerCounts,
  activeManufacturer,
  onSelectManufacturer,
}) {
  return (
    <section id="manufacturers" className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {manufacturers.length === 0 ? (
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] px-6 py-12 text-center text-[0.9rem] text-[#475569]">
            No matching manufacturers found.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {manufacturers.map((mfr) => {
              const count = manufacturerCounts[mfr.id] || 0;
              const isSelected = activeManufacturer === mfr.id;
              return (
                <article
                  key={mfr.id}
                  className={`flex h-full min-w-0 flex-col rounded-xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(11,25,41,0.06)] ${
                    isSelected
                      ? "border-[#1749AD] bg-[#EDF3FA]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD8EA]"
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="tabular-mono flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] text-[0.92rem] font-semibold text-[#0B1929]"
                    >
                      {getMonogram(mfr.name)}
                    </span>
                    <span className="tabular-mono rounded-full bg-[#EDF3FA] px-3 py-0.5 text-[0.72rem] font-medium text-[#1749AD]">
                      {count} {count === 1 ? "part" : "parts"}
                    </span>
                  </div>

                  <h2 className="m-0 text-[1.12rem] font-semibold leading-snug text-[#0B1929]">
                    {mfr.name}
                  </h2>
                  <p className="m-0 mt-1 text-[0.8rem] text-[#64748B]">{mfr.focus}</p>

                  <p className="m-0 mb-5 mt-3 text-[0.86rem] leading-[1.6] text-[#475569]">
                    {mfr.description}
                  </p>

                  <dl className="m-0 mb-5 space-y-1.5 border-t border-[#E2E8F0] pt-3 text-[0.78rem]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#64748B]">Process</dt>
                      <dd className="tabular-mono m-0 text-[#0B1929]">{mfr.processFocus}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => onSelectManufacturer(mfr.id)}
                    className={`btn-soft group mt-auto inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border text-[0.84rem] font-medium ${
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
