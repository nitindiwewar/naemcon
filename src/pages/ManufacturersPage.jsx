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
            <div className="animate-rule-draw gold-rule-gradient mb-4 h-[2px] w-14 rounded-full" aria-hidden="true" />
            <h1 className="m-0 font-display text-[clamp(2.15rem,4.4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-navy">
              Manufacturers
            </h1>
            <p className="m-0 mt-3 text-[1rem] leading-[1.64] text-ink-secondary">
              Explore reference manufacturer profiles across compute, power, RF, memory, analog, and
              sensing families. Select any tile to filter directly to its parts.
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
