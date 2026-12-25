import React from "react";
import { CatalogSection } from "../components/CatalogSection.jsx";

export function ProductsPage({
  categories,
  manufacturers,
  grades,
  packages,
  shortcuts,
  filteredProducts,
  totalProductCount,
  filters,
  onChangeFilter,
  onResetFilters,
  onApplyShortcut,
  viewMode,
  onChangeViewMode,
  searchInputRef,
  onNavigate,
}) {
  return (
    <>
      <section className="border-b border-line bg-white py-8 md:py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[64ch]">
              <div className="animate-rule-draw gold-rule-gradient mb-4 h-[2px] w-14 rounded-full" aria-hidden="true" />
              <h1 className="m-0 font-display text-[clamp(2.15rem,4.4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-navy">
                Products
              </h1>
              <p className="m-0 mt-3 text-[1rem] leading-[1.64] text-ink-secondary">
                Browse all {totalProductCount} reference components, filter by family or grade, and
                select Details on any part to view its full description and specifications.
              </p>
            </div>
            <span className="tabular-mono rounded-full border border-brand-border bg-brand-wash px-4 py-1.5 text-[0.78rem] font-bold text-brand">
              {filteredProducts.length} / {totalProductCount} shown
            </span>
          </div>
        </div>
      </section>

      <CatalogSection
        categories={categories}
        manufacturers={manufacturers}
        grades={grades}
        packages={packages}
        shortcuts={shortcuts}
        filteredProducts={filteredProducts}
        filters={filters}
        onChangeFilter={onChangeFilter}
        onResetFilters={onResetFilters}
        onApplyShortcut={onApplyShortcut}
        viewMode={viewMode}
        onChangeViewMode={onChangeViewMode}
        searchInputRef={searchInputRef}
        onNavigate={onNavigate}
      />
    </>
  );
}
