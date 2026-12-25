import React, { useState, useEffect } from "react";
import { ProductCard } from "./ProductCard.jsx";
import { ProductTable } from "./ProductTable.jsx";
import {
  SearchIcon,
  CloseIcon,
  FilterIcon,
  GridIcon,
  TableIcon,
  DownloadIcon,
} from "./Icons.jsx";

const CATEGORY_SPEC_CHIPS = {
  "power-gan": ["650v", "1200v", "pmic", "half bridge"],
  "mcu-soc": ["5nm", "risc-v", "lockstep", "sub-1v"],
  "rf-photonics": ["28ghz", "77ghz", "400g", "beamformer"],
  memory: ["lpddr5x", "mram", "nor", "security"],
  "analog-adc": ["32bit", "20bit", "precision", "low noise"],
  "sensors-mems": ["imu", "tof", "lidar", "aerospace"],
};

function exportProductsCsv(products, categoryMap, manufacturerMap) {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const header = ["Part Number", "Product Name", "Category", "Manufacturer", "Grade", "Package", "Mount", "Lead Time"];
  const rows = products.map((p) => [
    p.partNumber,
    p.name,
    categoryMap[p.category] || p.category,
    manufacturerMap[p.manufacturerId]?.name || "",
    p.grade,
    p.package,
    p.mount,
    p.leadTime,
  ]);
  const csv = [header, ...rows].map((r) => r.map(esc).join(",")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "naemcon-filtered-catalog.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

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
      label: `Search: "${filters.search.trim()}"`,
      clear: () => onChangeFilter("search", ""),
    });
  }
  if (filters.category !== "all") {
    const cat = categories.find((c) => c.id === filters.category);
    activeChips.push({
      key: "category",
      label: `Category: ${cat ? cat.shortName : filters.category}`,
      clear: () => onChangeFilter("category", "all"),
    });
  }
  if (filters.manufacturer !== "all") {
    const mfr = manufacturers.find((m) => m.id === filters.manufacturer);
    activeChips.push({
      key: "manufacturer",
      label: `Manufacturer: ${mfr ? mfr.shortName : filters.manufacturer}`,
      clear: () => onChangeFilter("manufacturer", "all"),
    });
  }
  if (filters.grade !== "all") {
    activeChips.push({
      key: "grade",
      label: `Grade: ${filters.grade}`,
      clear: () => onChangeFilter("grade", "all"),
    });
  }
  if (filters.pkg !== "all") {
    activeChips.push({
      key: "pkg",
      label: `Package: ${filters.pkg}`,
      clear: () => onChangeFilter("pkg", "all"),
    });
  }
  if (filters.availability !== "all") {
    activeChips.push({
      key: "availability",
      label: "Sample Available Only",
      clear: () => onChangeFilter("availability", "all"),
    });
  }
  if (filters.maxPrice < 100) {
    activeChips.push({
      key: "maxPrice",
      label: `Ref. ≤ $${filters.maxPrice}`,
      clear: () => onChangeFilter("maxPrice", 100),
    });
  }

  return (
    <section id="catalog" className="py-7 md:py-10">
      <div className="mx-auto max-w-[1280px] px-3 sm:px-4 md:px-7">
        {/* Pill category filter bar */}
        <div className="mb-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by product family">
          <button
            type="button"
            onClick={() => onChangeFilter("category", "all")}
            aria-pressed={filters.category === "all"}
            className={`rounded-full border px-3.5 py-1.5 text-[0.8rem] font-semibold transition-all active:scale-95 ${
              filters.category === "all"
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-ink-secondary hover:border-brand hover:text-brand"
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
                className={`rounded-full border px-3.5 py-1.5 text-[0.8rem] font-semibold transition-all active:scale-95 ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-ink-secondary hover:border-brand hover:text-brand"
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>

        {/* Shortcut presets + dynamic category parametric chips */}
        <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Quick parametric filter presets">
          <span className="mr-1 text-[0.78rem] font-bold text-ink-muted">
            {CATEGORY_SPEC_CHIPS[filters.category] ? "Parametric Chips:" : "Quick Filters:"}
          </span>
          {CATEGORY_SPEC_CHIPS[filters.category]
            ? CATEGORY_SPEC_CHIPS[filters.category].map((chip) => {
                const isActive = filters.search.trim().toLowerCase() === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => onChangeFilter("search", isActive ? "" : chip)}
                    className={`tabular-mono rounded-full border px-3 py-1 text-[0.74rem] font-semibold uppercase transition-colors ${
                      isActive
                        ? "border-gold-dark bg-gold-dark text-navy-deep"
                        : "border-gold-border bg-gold-wash text-gold-text hover:bg-gold-dark hover:text-navy-deep"
                    }`}
                  >
                    {chip}
                  </button>
                );
              })
            : shortcuts.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  className="rounded-full border border-line bg-paper px-3 py-1 text-[0.76rem] font-semibold text-navy transition-colors hover:border-gold-dark hover:bg-gold-wash"
                  onClick={() => onApplyShortcut(sc)}
                >
                  {sc.label}
                </button>
              ))}
        </div>

        {/* Catalog toolbar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full min-w-0 flex-1 basis-full sm:basis-64">
            <SearchIcon
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-mid"
            />
            <label htmlFor="catalog-search" className="sr-only">
              Search part numbers, manufacturers, categories, packages, or specifications
            </label>
            <input
              ref={searchInputRef}
              id="catalog-search"
              type="search"
              value={filters.search}
              onChange={(e) => onChangeFilter("search", e.target.value)}
              placeholder="Search part #, manufacturer, GaN, 5nm, BGA, mmWave..."
              autoComplete="off"
              className="h-11 w-full rounded border border-line-strong bg-white pl-10 pr-9 text-[0.9rem] text-ink placeholder:text-ink-muted focus:border-brand"
            />
            {filters.search && (
              <button
                type="button"
                className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-[2px] text-ink-muted hover:bg-brand-wash hover:text-brand"
                onClick={() => onChangeFilter("search", "")}
                aria-label="Clear search query"
              >
                <CloseIcon size={15} />
              </button>
            )}
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:gap-2.5">
            <button
              type="button"
              className="inline-flex h-10 items-center gap-1.5 rounded border border-line-strong bg-white px-3 text-[0.82rem] font-bold text-navy hover:border-brand hover:bg-brand-wash hover:text-brand lg:hidden"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              aria-controls="catalog-filters-panel"
            >
              <FilterIcon size={15} />
              <span>Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ""}</span>
            </button>

            <div className="min-w-0 flex-1 sm:flex-none">
              <label htmlFor="catalog-sort" className="sr-only">
                Sort parts
              </label>
              <select
                id="catalog-sort"
                value={filters.sort}
                onChange={(e) => onChangeFilter("sort", e.target.value)}
                className="h-10 w-full rounded border border-line-strong bg-white px-3 text-[0.86rem] text-ink sm:h-11 sm:w-auto"
              >
                <option value="featured">Sort: Featured</option>
                <option value="part-asc">Part Number: A–Z</option>
                <option value="node-asc">Newest / Node First</option>
                <option value="price-asc">Ref. Price: Low to High</option>
                <option value="price-desc">Ref. Price: High to Low</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => exportProductsCsv(filteredProducts, categoryMap, manufacturerMap)}
              disabled={filteredProducts.length === 0}
              className="btn-soft inline-flex h-10 items-center gap-1.5 rounded border border-line-strong bg-white px-3 text-[0.8rem] font-semibold text-navy hover:border-brand hover:bg-brand-wash hover:text-brand disabled:opacity-40 sm:h-11"
              title="Export matching catalog rows to CSV"
            >
              <DownloadIcon size={14} />
              <span>CSV</span>
            </button>

            <div
              className="inline-flex shrink-0 overflow-hidden rounded border border-line-strong bg-white"
              role="group"
              aria-label="Catalog display view"
            >
              <button
                type="button"
                className={`inline-flex h-[38px] w-[38px] items-center justify-center sm:h-[42px] sm:w-[42px] ${
                  viewMode === "grid" ? "bg-brand text-white" : "text-ink-muted hover:bg-paper"
                }`}
                onClick={() => onChangeViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                aria-label="Card grid view"
                title="Grid view"
              >
                <GridIcon size={16} />
              </button>
              <button
                type="button"
                className={`inline-flex h-[38px] w-[38px] items-center justify-center sm:h-[42px] sm:w-[42px] ${
                  viewMode === "table" ? "bg-brand text-white" : "text-ink-muted hover:bg-paper"
                }`}
                onClick={() => onChangeViewMode("table")}
                aria-pressed={viewMode === "table"}
                aria-label="Parametric table view"
                title="Table view"
              >
                <TableIcon size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-7">
          {/* Filters sidebar */}
          <aside
            id="catalog-filters-panel"
            className={`${
              mobileFiltersOpen ? "animate-slide-down block" : "hidden"
            } min-w-0 rounded-2xl border border-line bg-paper px-5 py-5 lg:sticky lg:top-[84px] lg:block`}
            aria-label="Catalog filter controls"
          >
            <div className="mb-4 flex items-center justify-between border-b border-line pb-2.5">
              <h3 className="m-0 font-display text-[0.9rem] font-bold uppercase tracking-[0.06em] text-navy">
                Filters
              </h3>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  className="text-[0.8rem] font-semibold text-brand-mid hover:text-navy hover:underline"
                  onClick={onResetFilters}
                >
                  Reset All
                </button>
                <button
                  type="button"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-line-strong bg-white text-navy lg:hidden"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters panel"
                >
                  <CloseIcon size={16} />
                </button>
              </div>
            </div>

            <div className="mb-4 border-b border-line pb-4">
              <label htmlFor="filter-category" className="mb-2 block text-[0.76rem] font-bold text-navy">
                Category
              </label>
              <select
                id="filter-category"
                value={filters.category}
                onChange={(e) => onChangeFilter("category", e.target.value)}
                className="h-[38px] w-full rounded border border-line-strong bg-white px-2.5 text-[0.86rem] text-ink"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4 border-b border-line pb-4">
              <label htmlFor="filter-manufacturer" className="mb-2 block text-[0.76rem] font-bold text-navy">
                Manufacturer (Sample)
              </label>
              <select
                id="filter-manufacturer"
                value={filters.manufacturer}
                onChange={(e) => onChangeFilter("manufacturer", e.target.value)}
                className="h-[38px] w-full rounded border border-line-strong bg-white px-2.5 text-[0.86rem] text-ink"
              >
                <option value="all">All Manufacturers</option>
                {manufacturers.map((mfr) => (
                  <option key={mfr.id} value={mfr.id}>
                    {mfr.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4 border-b border-line pb-4">
              <span className="mb-2 block text-[0.76rem] font-bold text-navy">
                Qualification Grade
              </span>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by grade">
                <button
                  type="button"
                  className={`rounded border px-2.5 py-1 text-[0.75rem] transition-colors ${
                    filters.grade === "all"
                      ? "border-brand bg-brand font-semibold text-white"
                      : "border-line-strong bg-white font-medium text-ink-secondary hover:border-brand"
                  }`}
                  onClick={() => onChangeFilter("grade", "all")}
                  aria-pressed={filters.grade === "all"}
                >
                  All
                </button>
                {grades.map((grade) => (
                  <button
                    key={grade}
                    type="button"
                    className={`rounded border px-2.5 py-1 text-[0.75rem] transition-colors ${
                      filters.grade === grade
                        ? "border-brand bg-brand font-semibold text-white"
                        : "border-line-strong bg-white font-medium text-ink-secondary hover:border-brand"
                    }`}
                    onClick={() => onChangeFilter("grade", grade)}
                    aria-pressed={filters.grade === grade}
                  >
                    {grade}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4 border-b border-line pb-4">
              <label htmlFor="filter-package" className="mb-2 block text-[0.76rem] font-bold text-navy">
                Package Footprint
              </label>
              <select
                id="filter-package"
                value={filters.pkg}
                onChange={(e) => onChangeFilter("pkg", e.target.value)}
                className="h-[38px] w-full rounded border border-line-strong bg-white px-2.5 text-[0.86rem] text-ink"
              >
                <option value="all">All Packages</option>
                {packages.map((pkg) => (
                  <option key={pkg} value={pkg}>
                    {pkg}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4 border-b border-line pb-4">
              <label
                htmlFor="filter-availability"
                className="flex cursor-pointer items-center gap-2 text-[0.8rem] font-medium text-ink-secondary"
              >
                <input
                  id="filter-availability"
                  type="checkbox"
                  checked={filters.availability === "sample"}
                  onChange={(e) =>
                    onChangeFilter("availability", e.target.checked ? "sample" : "all")
                  }
                  className="h-4 w-4 accent-brand"
                />
                <span>Sample Available Only</span>
              </label>
            </div>

            <div className="mb-3">
              <div className="mb-1.5 flex items-center justify-between text-[0.76rem] font-bold text-navy">
                <label htmlFor="filter-price">Max Ref. Price (1+)</label>
                <span className="tabular-mono text-gold-text">
                  {filters.maxPrice >= 100 ? "Any" : `$${filters.maxPrice}`}
                </span>
              </div>
              <input
                id="filter-price"
                type="range"
                min="5"
                max="100"
                step="5"
                value={filters.maxPrice}
                onChange={(e) => onChangeFilter("maxPrice", Number(e.target.value))}
                className="w-full accent-brand"
              />
              <div className="tabular-mono mt-0.5 flex justify-between text-[0.68rem] text-ink-muted">
                <span>$5</span>
                <span>$50</span>
                <span>$100+</span>
              </div>
            </div>

            <div className="mt-3.5 rounded-md border border-line bg-white px-3 py-2 text-[0.73rem] text-ink-muted">
              Reference catalog — view only. Use Request Quote to prepare an inquiry.
            </div>
          </aside>

          {/* Results area */}
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="m-0 text-[0.88rem] text-ink-secondary" aria-live="polite">
                Showing <strong className="tabular-mono text-navy">{filteredProducts.length}</strong>{" "}
                {filteredProducts.length === 1 ? "sample part" : "sample parts"}
              </p>

              {activeChips.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      className="animate-chip-in inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-wash px-3 py-0.5 text-[0.74rem] font-semibold text-navy transition-colors hover:border-brand"
                      onClick={chip.clear}
                      aria-label={`Remove filter ${chip.label}`}
                    >
                      <span>{chip.label}</span>
                      <CloseIcon size={12} />
                    </button>
                  ))}
                  <button
                    type="button"
                    className="px-1 text-[0.8rem] font-semibold text-brand-mid hover:text-navy hover:underline"
                    onClick={onResetFilters}
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-md border border-dashed border-line-strong bg-paper px-6 py-12 text-center">
                <h3 className="m-0 mb-2 font-display text-[1.15rem] font-bold text-navy">
                  No matching sample components
                </h3>
                <p className="mx-auto mb-5 max-w-[44ch] text-[0.9rem] text-ink-secondary">
                  Try broadening your search keywords, changing the manufacturer filter, or clearing
                  active filters.
                </p>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded border border-brand bg-brand px-5 py-2.5 text-[0.9rem] font-bold text-white hover:bg-brand-hover"
                  onClick={onResetFilters}
                >
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product, idx) => (
                  <div
                    key={product.id}
                    className="animate-stagger-in flex min-w-0"
                    style={{ animationDelay: `${Math.min(idx, 9) * 35}ms` }}
                  >
                    <ProductCard
                      product={product}
                      categoryLabel={categoryMap[product.category] || product.category}
                      manufacturer={manufacturerMap[product.manufacturerId] || null}
                      onNavigate={onNavigate}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="animate-panel-in">
                <ProductTable
                  products={filteredProducts}
                  categoryMap={categoryMap}
                  manufacturerMap={manufacturerMap}
                  onNavigate={onNavigate}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
