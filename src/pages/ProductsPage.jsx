import React from "react";
import { CatalogSection } from "../components/CatalogSection.jsx";

export function ProductsPage({
  categories,
  manufacturers,
  grades,
  packages,
  shortcuts,
  filteredProducts,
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
    <div className="bg-white pt-[68px]">
      <h1 className="sr-only">Products</h1>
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
    </div>
  );
}
