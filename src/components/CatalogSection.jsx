import React, { useState, useEffect } from "react";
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
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && mobileFiltersOpen) setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileFiltersOpen]);

  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c.shortName]));
  const manufacturerMap = Object.fromEntries(manufacturers.map((m) => [m.id, m]));

  const activeChips = [];
  if (filters.search.trim()) {
    activeChips.push({
      key: "search",
      label: `"${filters.search.trim()}"`,
      clear: () => onChangeFilter("search", ""),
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
      label: mfr ? mfr.shortName : filters.manufacturer,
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

  return (
    <section id="catalog" className="bg-white py-8 md:py-10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Product family pills */}
        <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Product family filters">
          <button
            type="button"
            onClick={() => onChangeFilter("category", "all")}
            aria-pressed={filters.category === "all"}
            className={`btn-soft rounded-full border px-4 py-1.5 text-[0.82rem] font-medium ${
              filters.category === "all"
                ? "border-[#0B1929] bg-[#0B1929] text-white"
                : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#1749AD] hover:text-[#1749AD]"
            }`}
          >
            All Families
          </button>
          {categories.map((cat) => {
            const active = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChangeFilter("category", active ? "all" : cat.id)}
                aria-pressed={active}
                className={`btn-soft rounded-full border px-4 py-1.5 text-[0.82rem] font-medium ${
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

        {/* Quick filters */}
        <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Quick filters">
          <span className="mr-1 text-[0.78rem] font-medium text-[#64748B]">Quick Filters:</span>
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
                className={`btn-soft rounded-full border px-3 py-1 text-[0.76rem] font-medium ${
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
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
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
              className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white pl-10 pr-9 text-[0.86rem] text-[#0B1929] placeholder:text-[#64748B] focus:border-[#1749AD] focus:outline-none"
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
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              aria-controls="catalog-filters-panel"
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

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[240px_minmax(0,1fr)]">
          {/* Clean light filter sidebar */}
          <aside
            id="catalog-filters-panel"
            className={`${
              mobileFiltersOpen ? "block" : "hidden"
            } rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-5 lg:sticky lg:top-[90px] lg:block lg:border-0 lg:border-r lg:rounded-none lg:bg-transparent lg:p-0 lg:pr-6`}
            aria-label="Catalog filters"
          >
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
                  className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#CBD5E1] bg-white text-[#0B1929] lg:hidden"
                >
                  <CloseIcon size={14} />
                </button>
              </div>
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
                <option value="all">All Manufacturers</option>
                {manufacturers.map((mfr) => (
                  <option key={mfr.id} value={mfr.id}>
                    {mfr.name}
                  </option>
                ))}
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
          </aside>

          {/* Results */}
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="m-0 text-[0.85rem] text-[#475569]" aria-live="polite">
                Showing{" "}
                <strong className="tabular-mono font-semibold text-[#0B1929]">
                  {filteredProducts.length}
                </strong>{" "}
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
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] px-6 py-14 text-center">
                <h3 className="m-0 text-[1.1rem] font-semibold text-[#0B1929]">
                  No matching components found
                </h3>
                <p className="mx-auto mt-2 max-w-[42ch] text-[0.88rem] text-[#475569]">
                  Try adjusting your search keywords or clearing active filters.
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="btn-soft mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-[#1749AD] px-5 text-[0.85rem] font-medium text-white hover:bg-[#123B8C]"
                >
                  Clear Filters
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
    </section>
  );
}
