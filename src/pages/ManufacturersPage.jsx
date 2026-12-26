import React from "react";
import { ManufacturersSection } from "../components/ManufacturersSection.jsx";

export function ManufacturersPage({
  manufacturers,
  manufacturerCounts,
  activeManufacturer,
  onViewManufacturerProducts,
}) {
  return (
    <>
      <section className="border-b border-line bg-white py-8 md:py-11">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[60ch]">
            <h1 className="m-0 font-display text-[clamp(2rem,4vw,2.9rem)] font-normal leading-[1.1] tracking-[-0.024em] text-navy">
              Manufacturers
            </h1>
            <p className="m-0 mt-2.5 text-[0.98rem] leading-[1.55] text-ink-secondary">
              Select a manufacturer to filter its parts.
            </p>
          </div>
        </div>
      </section>

      <ManufacturersSection
        manufacturers={manufacturers}
        manufacturerCounts={manufacturerCounts}
        activeManufacturer={activeManufacturer}
        onSelectManufacturer={onViewManufacturerProducts}
      />
    </>
  );
}
