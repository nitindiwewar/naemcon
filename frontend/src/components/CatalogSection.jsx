import React, { useState, useEffect, useMemo } from "react";
import { ProductCard } from "./ProductCard.jsx";
import { ProductTable } from "./ProductTable.jsx";
import {
  SearchIcon,
  CloseIcon,
  FilterIcon,
  GridIcon,
  TableIcon,
} from "./Icons.jsx";

export function CatalogSection({
  categories,
  subcategoriesByCategory = [],
  manufacturers,
  manufacturerCounts = {},
  grades,
  packages,
  shortcuts,
  filteredProducts,
  totalProductCount,
  filters,
  activeFamilyLabel = "",
  onChangeFilter,
  onResetFilters,
  onApplyShortcut,
  viewMode,
  onChangeViewMode,
  searchInputRef,
  onNavigate,
}) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (!mobileFiltersOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileFiltersOpen]);

  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c.shortName]));
  const manufacturerMap = Object.fromEntries(manufacturers.map((m) => [m.id, m]));

  const visibleSubcategoryGroups = useMemo(() => {
    if (filters.category && filters.category !== "all") {
      return subcategoriesByCategory.filter(
        (g) => g.category.toLowerCase() === filters.category.toLowerCase()
      );
    }
    return subcategoriesByCategory;
  }, [subcategoriesByCategory, filters.category]);

  const sortedManufacturers = useMemo(
    () => [...manufacturers].sort((a, b) => a.name.localeCompare(b.name)),
    [manufacturers]
  );

  const activeChips = [];
  if (filters.search.trim()) {
    activeChips.push({
      key: "search",
      label: `"${filters.search.trim()}"`,
      clear: () => onChangeFilter("search", ""),
    });
  }
  if (filters.family || filters.brand) {
    activeChips.push({
      key: "family",
      label: activeFamilyLabel || filters.brand || filters.family,
      clear: () => onChangeFilter("family", ""),
    });
  }
  if (filters.sub) {
    activeChips.push({
      key: "sub",
      label: activeFamilyLabel && !filters.family && !filters.brand ? activeFamilyLabel : filters.sub,
      clear: () => onChangeFilter("sub", ""),
    });
  }
  if (filters.category !== "all") {
    const cat = categories.find((c) => c.id === filters.category);
    activeChips.push({
      key: "category",
      label: cat ? cat.shortName : filters.category,
      clear: () => onChangeFilter("category", "all"),
    });
  }
  if (filters.manufacturer !== "all") {
    const mfr = manufacturers.find((m) => m.id === filters.manufacturer);
    activeChips.push({
      key: "manufacturer",
      label: mfr ? mfr.shortName || mfr.name : filters.manufacturer,
      clear: () => onChangeFilter("manufacturer", "all"),
    });
  }
  if (filters.grade !== "all") {
    activeChips.push({
      key: "grade",
      label: filters.grade,
      clear: () => onChangeFilter("grade", "all"),
    });
  }
  if (filters.pkg !== "all") {
    activeChips.push({
      key: "pkg",
      label: filters.pkg,
      clear: () => onChangeFilter("pkg", "all"),
    });
  }

  const filterControls = (
    <>
      <div className="mb-4 flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
        <h2 className="m-0 text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
          Filters
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResetFilters}
            className="text-[0.78rem] font-medium text-[#1749AD] hover:underline"
          >
            Clear Filters
          </button>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(false)}
            aria-label="Close filters panel"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0B1929] lg:hidden"
          >
            <CloseIcon size={14} />
          </button>
        </div>
      </div>

      <div className="mb-4 border-b border-[#E2E8F0] pb-4">
        <label htmlFor="filter-subcategory" className="mb-1.5 block text-[0.76rem] font-medium text-[#475569]">
          Sub-Category
        </label>
        <select
          id="filter-subcategory"
          value={filters.sub || ""}
          onChange={(e) => onChangeFilter("sub", e.target.value)}
          className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:h-9 sm:text-[0.84rem]"
        >
          <option value="">
            {filters.category !== "all"
              ? `All in ${categoryMap[filters.category] || filters.category}`
              : "All Sub-Categories"}
          </option>
          {filters.category !== "all"
            ? visibleSubcategoryGroups.flatMap((group) =>
                group.subcategories.map((sub) => (
                  <option key={sub.name} value={sub.name}>
                    {sub.name} ({sub.count})
                  </option>
                ))
              )
            : visibleSubcategoryGroups.map((group) => (
                <optgroup key={group.category} label={group.category}>
                  {group.subcategories.map((sub) => (
                    <option key={`${group.category}::${sub.name}`} value={sub.name}>
                      {sub.name} ({sub.count})
                    </option>
                  ))}
                </optgroup>
              ))}
        </select>
      </div>

      <div className="mb-4 border-b border-[#E2E8F0] pb-4">
        <label htmlFor="filter-manufacturer" className="mb-1.5 block text-[0.76rem] font-medium text-[#475569]">
          Manufacturer
        </label>
        <select
          id="filter-manufacturer"
          value={filters.manufacturer}
          onChange={(e) => onChangeFilter("manufacturer", e.target.value)}
          className="h-9 w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-[0.84rem] text-[#0B1929] focus:border-[#1749AD] focus:outline-none"
        >
          <option value="all">All Manufacturers ({sortedManufacturers.length})</option>
          {sortedManufacturers.map((mfr) => {
            const cnt = manufacturerCounts[mfr.id] || 0;
            return (
              <option key={mfr.id} value={mfr.id}>
                {mfr.name} ({cnt})
              </option>
            );
          })}
        </select>
      </div>

      <div className="mb-4 border-b border-[#E2E8F0] pb-4">
        <span className="mb-2 block text-[0.76rem] font-medium text-[#475569]">Grade</span>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by grade">
          <button
            type="button"
            onClick={() => onChangeFilter("grade", "all")}
            aria-pressed={filters.grade === "all"}
            className={`rounded-md border px-2.5 py-1 text-[0.74rem] font-medium transition-colors ${
              filters.grade === "all"
                ? "border-[#1749AD] bg-[#1749AD] text-white"
                : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#1749AD]"
            }`}
          >
            All
          </button>
          {grades.map((grade) => (
            <button
              key={grade}
              type="button"
              onClick={() => onChangeFilter("grade", grade)}
              aria-pressed={filters.grade === grade}
              className={`rounded-md border px-2.5 py-1 text-[0.74rem] font-medium transition-colors ${
                filters.grade === grade
                  ? "border-[#1749AD] bg-[#1749AD] text-white"
                  : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#1749AD]"
              }`}
            >
              {grade}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="filter-package" className="mb-1.5 block text-[0.76rem] font-medium text-[#475569]">
          Package Type
        </label>
        <select
          id="filter-package"
          value={filters.pkg}
          onChange={(e) => onChangeFilter("pkg", e.target.value)}
          className="h-9 w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-[0.84rem] text-[#0B1929] focus:border-[#1749AD] focus:outline-none"
        >
          <option value="all">All Packages</option>
          {packages.map((pkg) => (
            <option key={pkg} value={pkg}>
              {pkg}
            </option>
          ))}
        </select>
      </div>
    </>
  );

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section id="catalog" className="bg-white py-8 md:py-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Product family pills — single swipeable row on mobile, wrapping on sm+ */}
        <div
          className="no-scrollbar mb-3 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
          role="group"
          aria-label="Product family filters"
        >
          <button
            type="button"
            onClick={() => onChangeFilter("category", "all")}
            aria-pressed={filters.category === "all" && !filters.family && !filters.brand}
            className={`btn-soft shrink-0 rounded-full border px-4 py-2 text-[0.82rem] font-medium sm:py-1.5 ${
              filters.category === "all" && !filters.family && !filters.brand
                ? "border-[#0B1929] bg-[#0B1929] text-white"
                : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#1749AD] hover:text-[#1749AD]"
            }`}
          >
            All Families
          </button>
          {categories.map((cat) => {
            const active = filters.category === cat.id && !filters.family && !filters.brand;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChangeFilter("category", active ? "all" : cat.id)}
                aria-pressed={active}
                className={`btn-soft shrink-0 rounded-full border px-4 py-2 text-[0.82rem] font-medium sm:py-1.5 ${
                  active
                    ? "border-[#0B1929] bg-[#0B1929] text-white"
                    : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#1749AD] hover:text-[#1749AD]"
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>

        {/* Quick filters — swipeable on mobile */}
        <div
          className="no-scrollbar mb-6 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
          role="group"
          aria-label="Quick filters"
        >
          <span className="mr-1 shrink-0 text-[0.78rem] font-medium text-[#64748B]">Quick Filters:</span>
          {shortcuts.map((sc) => {
            const isSelected =
              (sc.grade && filters.grade === sc.grade) ||
              (sc.category && sc.category !== "all" && filters.category === sc.category) ||
              (sc.query && filters.search.trim().toLowerCase() === sc.query.toLowerCase());
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => onApplyShortcut(sc)}
                className={`btn-soft shrink-0 rounded-full border px-3 py-1.5 text-[0.76rem] font-medium sm:py-1 ${
                  isSelected
                    ? "border-[#1749AD] bg-[#EDF3FA] text-[#1749AD]"
                    : "border-[#E2E8F0] bg-[#F7F9FC] text-[#475569] hover:border-[#1749AD] hover:text-[#1749AD]"
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>

        {/* Search, Sort & View toggle toolbar */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div className="relative w-full min-w-0 flex-1 basis-full sm:basis-72">
            <SearchIcon
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
            />
            <label htmlFor="catalog-search" className="sr-only">
              Search products
            </label>
            <input
              ref={searchInputRef}
              id="catalog-search"
              type="search"
              value={filters.search}
              onChange={(e) => onChangeFilter("search", e.target.value)}
              placeholder="Search part number, product name, manufacturer, or keyword..."
              autoComplete="off"
              className="h-11 w-full rounded-lg border border-[#CBD5E1] bg-white pl-10 pr-9 text-base text-[#0B1929] placeholder:text-[#64748B] focus:border-[#1749AD] focus:outline-none sm:h-10 sm:text-[0.86rem]"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => onChangeFilter("search", "")}
                aria-label="Clear search query"
                className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#0B1929]"
              >
                <CloseIcon size={14} />
              </button>
            )}
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              aria-expanded={mobileFiltersOpen}
              aria-controls="mobile-catalog-filters"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 text-[0.82rem] font-medium text-[#0B1929] hover:border-[#1749AD] lg:hidden"
            >
              <FilterIcon size={14} />
              <span>Filters{activeChips.length ? ` (${activeChips.length})` : ""}</span>
            </button>

            <label htmlFor="catalog-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="catalog-sort"
              value={filters.sort}
              onChange={(e) => onChangeFilter("sort", e.target.value)}
              className="h-10 flex-1 rounded-lg border border-[#CBD5E1] bg-white px-3 text-[0.84rem] text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:flex-none"
            >
              <option value="featured">Sort: Relevance</option>
              <option value="name-asc">Name: A–Z</option>
              <option value="name-desc">Name: Z–A</option>
              <option value="manufacturer">Manufacturer</option>
              <option value="part-asc">Part Number: A–Z</option>
            </select>

            <div
              className="inline-flex shrink-0 overflow-hidden rounded-lg border border-[#CBD5E1] bg-white"
              role="group"
              aria-label="Catalog display view"
            >
              <button
                type="button"
                onClick={() => onChangeViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                aria-label="Card grid view"
                className={`inline-flex h-[38px] w-[38px] items-center justify-center transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#1749AD] text-white"
                    : "text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#0B1929]"
                }`}
              >
                <GridIcon size={15} />
              </button>
              <button
                type="button"
                onClick={() => onChangeViewMode("table")}
                aria-pressed={viewMode === "table"}
                aria-label="Table view"
                className={`inline-flex h-[38px] w-[38px] items-center justify-center border-l border-[#CBD5E1] transition-colors ${
                  viewMode === "table"
                    ? "bg-[#1749AD] text-white"
                    : "text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#0B1929]"
                }`}
              >
                <TableIcon size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop optimized sidebar (224px) + container-aware 3-column product grid */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[224px_minmax(0,1fr)] lg:gap-8">
          <aside
            className="hidden lg:sticky lg:top-[90px] lg:block lg:border-r lg:border-[#E2E8F0] lg:pr-6"
            aria-label="Catalog filters"
          >
            {filterControls}
          </aside>

          <div className="catalog-results-container min-w-0">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <p className="m-0 text-[0.85rem] text-[#475569]" aria-live="polite">
                Showing{" "}
                <strong className="tabular-mono font-semibold text-[#0B1929]">
                  {filteredProducts.length}
                </strong>
                {typeof totalProductCount === "number" && totalProductCount !== filteredProducts.length
                  ? ` of ${totalProductCount}`
                  : ""}{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
              </p>

              {activeChips.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={chip.clear}
                      className="inline-flex items-center gap-1 rounded-full border border-[#CBD8EA] bg-[#EDF3FA] px-2.5 py-0.5 text-[0.74rem] font-medium text-[#1749AD] hover:border-[#1749AD]"
                    >
                      <span>{chip.label}</span>
                      <CloseIcon size={11} />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="px-1 text-[0.76rem] font-medium text-[#475569] hover:text-[#1749AD] hover:underline"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F7F9FC] px-6 py-14 text-center">
                <h3 className="m-0 text-[1.12rem] font-semibold text-[#0B1929]">
                  {activeFamilyLabel
                    ? `${activeFamilyLabel} — Request Sourcing`
                    : "No matching components found"}
                </h3>
                <p className="mx-auto mt-2 max-w-[46ch] text-[0.88rem] text-[#475569]">
                  {activeFamilyLabel
                    ? `No reference SKUs are currently listed under ${activeFamilyLabel} in the local catalog. Contact our team for sourcing inquiries or browse all available families.`
                    : "Try adjusting your search keywords or clearing active filters."}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="btn-soft inline-flex h-10 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-5 text-[0.85rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
                  >
                    View All Products
                  </button>
                  {activeFamilyLabel && (
                    <a
                      href="/request-quote"
                      onClick={(e) => go(e, "/request-quote")}
                      className="btn-soft inline-flex h-10 items-center justify-center rounded-lg bg-[#1749AD] px-5 text-[0.85rem] font-medium text-white hover:bg-[#123B8C]"
                    >
                      RFQ Form
                    </a>
                  )}
                </div>
              </div>
            ) : viewMode === "grid" ? (
              <div className="catalog-results-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    categoryLabel={categoryMap[product.category] || product.category}
                    manufacturer={manufacturerMap[product.manufacturerId]}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            ) : (
              <ProductTable
                products={filteredProducts}
                categoryMap={categoryMap}
                manufacturerMap={manufacturerMap}
                onNavigate={onNavigate}
              />
            )}
          </div>
        </div>
      </div>

      {/* Accessible mobile filter drawer */}
      {mobileFiltersOpen && (
        <div
          className="animate-backdrop-in fixed inset-0 z-[105] flex bg-[#0B1929]/50 backdrop-blur-xs lg:hidden"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setMobileFiltersOpen(false);
          }}
        >
          <div
            id="mobile-catalog-filters"
            role="dialog"
            aria-modal="true"
            aria-label="Filter catalog products"
            className="flex h-full w-full max-w-[calc(100vw-40px)] flex-col overflow-y-auto bg-white p-5 pb-7 shadow-2xl sm:max-w-[320px]"
          >
            {filterControls}
            <div className="mt-auto border-t border-[#E2E8F0] pt-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="btn-soft inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#1749AD] px-4 text-[0.88rem] font-medium text-white hover:bg-[#123B8C]"
              >
                Show {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "Product" : "Products"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
