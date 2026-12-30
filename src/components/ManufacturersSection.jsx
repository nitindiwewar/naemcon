import React from "react";
import { ManufacturerLogo } from "./ManufacturerLogo.jsx";

export function ManufacturersSection({
  manufacturers,
  manufacturerCounts,
  activeManufacturer,
  onSelectManufacturer,
}) {
  return (
    <section id="manufacturers" className="bg-white py-6 md:py-10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {manufacturers.length === 0 ? (
          <div className="py-12 text-center text-[0.9rem] text-[#64748B]">
            No matching manufacturers found.
          </div>
        ) : (
          <div
            className="grid grid-cols-2 border-t border-[#E2E8F0] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
            role="list"
            aria-label="Manufacturers directory"
          >
            {manufacturers.map((mfr) => {
              const count = manufacturerCounts[mfr.id] || 0;
              const isSelected = activeManufacturer === mfr.id;
              return (
                <button
                  key={mfr.id}
                  role="listitem"
                  type="button"
                  title={mfr.name}
                  aria-label={`Browse ${mfr.name} (${count} ${count === 1 ? "part" : "parts"})`}
                  onClick={() => onSelectManufacturer(mfr.id)}
                  className={`group flex min-h-[112px] w-full min-w-0 flex-col items-center justify-center gap-2 border-b border-[#E2E8F0] px-3 py-6 text-center transition-colors duration-200 hover:bg-[#F7F9FC] sm:min-h-[126px] sm:px-5 ${
                    isSelected ? "bg-[#EDF3FA]" : "bg-white"
                  }`}
                >
                  <ManufacturerLogo
                    manufacturer={mfr}
                    variant="marquee"
                    theme="light"
                    className="!h-8 !max-w-full !object-center transition-transform duration-200 group-hover:scale-[1.04] sm:!h-10"
                  />
                  <span className="tabular-mono text-[0.68rem] font-medium text-[#64748B] transition-colors group-hover:text-[#1749AD]">
                    {count} {count === 1 ? "part" : "parts"}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
