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
    <section id="catalog" className="bg-white py-6 md:py-8">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Clean flat catalog toolbar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE4ED] pb-4">
          <div className="relative w-full min-w-0 flex-1 basis-full sm:basis-72">
            <SearchIcon
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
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
              placeholder="Search part number, manufacturer, package, or spec..."
              autoComplete="off"
              className="h-10 w-full rounded-md border border-[#C9D3E0] bg-white pl-9 pr-8 text-[0.86rem] text-[#102442] placeholder:text-[#6B7B90] focus:border-[#1649B8] focus:outline-none"
            />
            {filters.search && (
              <button
                type="button"
                className="absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-[#64748B] hover:bg-[#F1F5FA] hover:text-[#102442]"
                onClick={() => onChangeFilter("search", "")}
                aria-label="Clear search query"
              >
                <CloseIcon size={14} />
              </button>
            )}
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <button
              type="button"
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#C9D3E0] bg-white px-3 text-[0.82rem] font-medium text-[#102442] hover:border-[#1649B8] hover:text-[#1649B8] lg:hidden"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              aria-controls="catalog-filters-panel"
            >
              <FilterIcon size={14} />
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
                className="h-10 w-full rounded-md border border-[#C9D3E0] bg-white px-3 text-[0.84rem] text-[#102442] focus:border-[#1649B8] focus:outline-none sm:w-auto"
              >
                <option value="featured">Featured</option>
                <option value="part-asc">Part No. A–Z</option>
                <option value="node-asc">Process Node</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => exportProductsCsv(filteredProducts, categoryMap, manufacturerMap)}
              disabled={filteredProducts.length === 0}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#C9D3E0] bg-white px-3 text-[0.82rem] font-medium text-[#102442] transition-colors hover:border-[#1649B8] hover:bg-[#F4F7FB] hover:text-[#1649B8] disabled:opacity-40"
              title="Export matching rows to CSV"
            >
              <DownloadIcon size={14} />
              <span>CSV</span>
            </button>

            <div
              className="inline-flex shrink-0 overflow-hidden rounded-md border border-[#C9D3E0] bg-white"
              role="group"
              aria-label="Catalog display view"
            >
              <button
                type="button"
                className={`inline-flex h-[38px] w-[38px] items-center justify-center transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#102442] text-white"
                    : "text-[#5D7088] hover:bg-[#F4F7FB] hover:text-[#102442]"
                }`}
                onClick={() => onChangeViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                aria-label="Card grid view"
                title="Grid view"
              >
                <GridIcon size={15} />
              </button>
              <button
                type="button"
                className={`inline-flex h-[38px] w-[38px] items-center justify-center border-l border-[#C9D3E0] transition-colors ${
                  viewMode === "table"
                    ? "bg-[#102442] text-white"
                    : "text-[#5D7088] hover:bg-[#F4F7FB] hover:text-[#102442]"
                }`}
                onClick={() => onChangeViewMode("table")}
                aria-pressed={viewMode === "table"}
                aria-label="Parametric table view"
                title="Table view"
              >
                <TableIcon size={15} />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-8">
          {/* Flat architectural filter rail */}
          <aside
            id="catalog-filters-panel"
            className={`${
              mobileFiltersOpen ? "block" : "hidden"
            } min-w-0 border border-[#DCE3EC] bg-[#FAFBFD] p-4 lg:sticky lg:top-[84px] lg:block lg:border-0 lg:border-r lg:border-[#E2E8F0] lg:bg-transparent lg:p-0 lg:pr-6`}
            aria-label="Catalog filter controls"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
              <h3 className="m-0 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.1em] text-[#102442]">
                Filters
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="text-[0.76rem] font-medium text-[#1649B8] hover:underline"
                  onClick={onResetFilters}
                >
                  Reset
                </button>
                <button
                  type="button"
                  className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#C9D3E0] bg-white text-[#102442] lg:hidden"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters panel"
                >
                  <CloseIcon size={14} />
                </button>
              </div>
            </div>

            <div className="mb-4 border-b border-[#E8EDF3] pb-4">
              <label htmlFor="filter-category" className="mb-1.5 block text-[0.75rem] font-medium text-[#334660]">
                Category
              </label>
              <select
                id="filter-category"
                value={filters.category}
                onChange={(e) => onChangeFilter("category", e.target.value)}
                className="h-9 w-full rounded border border-[#C9D3E0] bg-white px-2.5 text-[0.84rem] text-[#102442] focus:border-[#1649B8] focus:outline-none"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4 border-b border-[#E8EDF3] pb-4">
              <label htmlFor="filter-manufacturer" className="mb-1.5 block text-[0.75rem] font-medium text-[#334660]">
                Manufacturer
              </label>
              <select
                id="filter-manufacturer"
                value={filters.manufacturer}
                onChange={(e) => onChangeFilter("manufacturer", e.target.value)}
                className="h-9 w-full rounded border border-[#C9D3E0] bg-white px-2.5 text-[0.84rem] text-[#102442] focus:border-[#1649B8] focus:outline-none"
              >
                <option value="all">All Manufacturers</option>
                {manufacturers.map((mfr) => (
                  <option key={mfr.id} value={mfr.id}>
                    {mfr.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4 border-b border-[#E8EDF3] pb-4">
              <span className="mb-2 block text-[0.75rem] font-medium text-[#334660]">
                Grade
              </span>
              <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by grade">
                <button
                  type="button"
                  className={`rounded border px-2 py-1 text-[0.74rem] transition-colors ${
                    filters.grade === "all"
                      ? "border-[#102442] bg-[#102442] font-medium text-white"
                      : "border-[#C9D3E0] bg-white text-[#364A66] hover:border-[#1649B8] hover:text-[#1649B8]"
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
                    className={`rounded border px-2 py-1 text-[0.74rem] transition-colors ${
                      filters.grade === grade
                        ? "border-[#102442] bg-[#102442] font-medium text-white"
                        : "border-[#C9D3E0] bg-white text-[#364A66] hover:border-[#1649B8] hover:text-[#1649B8]"
                    }`}
                    onClick={() => onChangeFilter("grade", grade)}
                    aria-pressed={filters.grade === grade}
                  >
                    {grade}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4 border-b border-[#E8EDF3] pb-4">
              <label htmlFor="filter-package" className="mb-1.5 block text-[0.75rem] font-medium text-[#334660]">
                Package
              </label>
              <select
                id="filter-package"
                value={filters.pkg}
                onChange={(e) => onChangeFilter("pkg", e.target.value)}
                className="h-9 w-full rounded border border-[#C9D3E0] bg-white px-2.5 text-[0.84rem] text-[#102442] focus:border-[#1649B8] focus:outline-none"
              >
                <option value="all">All Packages</option>
                {packages.map((pkg) => (
                  <option key={pkg} value={pkg}>
                    {pkg}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4 border-b border-[#E8EDF3] pb-4">
              <label
                htmlFor="filter-availability"
                className="flex cursor-pointer items-center gap-2 text-[0.8rem] text-[#364A66]"
              >
                <input
                  id="filter-availability"
                  type="checkbox"
                  checked={filters.availability === "sample"}
                  onChange={(e) =>
                    onChangeFilter("availability", e.target.checked ? "sample" : "all")
                  }
                  className="h-3.5 w-3.5 accent-[#1649B8]"
                />
                <span>In stock (sample)</span>
              </label>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-[0.75rem] text-[#334660]">
                <label htmlFor="filter-price" className="font-medium">
                  Max Price (1+)
                </label>
                <span className="tabular-mono text-[#102442]">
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
                className="w-full accent-[#1649B8]"
              />
              <div className="tabular-mono mt-0.5 flex justify-between text-[0.68rem] text-[#6B7B90]">
                <span>$5</span>
                <span>$50</span>
                <span>$100+</span>
              </div>
            </div>
          </aside>

          {/* Results area */}
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="m-0 text-[0.84rem] text-[#475569]" aria-live="polite">
                <strong className="tabular-mono font-medium text-[#102442]">
                  {filteredProducts.length}
                </strong>{" "}
                {filteredProducts.length === 1 ? "component" : "components"}
              </p>

              {activeChips.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      className="inline-flex items-center gap-1 rounded border border-[#C9D3E0] bg-[#F4F7FB] px-2 py-0.5 text-[0.74rem] text-[#102442] transition-colors hover:border-[#1649B8]"
                      onClick={chip.clear}
                      aria-label={`Remove filter ${chip.label}`}
                    >
                      <span>{chip.label}</span>
                      <CloseIcon size={11} />
                    </button>
                  ))}
                  <button
                    type="button"
                    className="px-1 text-[0.76rem] font-medium text-[#1649B8] hover:underline"
                    onClick={onResetFilters}
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-md border border-[#DCE3EC] bg-[#FAFBFD] px-6 py-12 text-center">
                <h3 className="m-0 mb-1.5 font-sans text-[1rem] font-medium text-[#102442]">
                  No matching components
                </h3>
                <p className="mx-auto mb-4 max-w-[40ch] text-[0.86rem] text-[#5D7088]">
                  Adjust your search or clear active filters.
                </p>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-md bg-[#102442] px-4 py-2 text-[0.84rem] font-medium text-white hover:bg-[#1649B8]"
                  onClick={onResetFilters}
                >
                  Reset Filters
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="flex min-w-0">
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
              <div>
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
