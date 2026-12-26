import React, { useState } from "react";
import { ManufacturersSection } from "../components/ManufacturersSection.jsx";
import { SearchIcon } from "../components/Icons.jsx";

export function ManufacturersPage({
  manufacturers,
  manufacturerCounts,
  activeManufacturer,
  onViewManufacturerProducts,
  onNavigate,
}) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();
  const filtered = trimmed
    ? manufacturers.filter((m) =>
        `${m.name} ${m.focus} ${m.processFocus} ${m.region}`
          .toLowerCase()
          .includes(trimmed)
      )
    : manufacturers;

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate?.(path);
  };

  return (
    <div className="bg-white pt-[68px]">
      <section className="border-b border-[#E2E8F0] bg-[#F7F9FC] py-10 md:py-12">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-3 text-[0.8rem] text-[#64748B]">
            <a href="/" onClick={(e) => go(e, "/")} className="hover:text-[#1749AD]">
              Home
            </a>
            <span className="mx-2 text-[#CBD5E1]">/</span>
            <span className="text-[#0B1929]">Manufacturers</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[58ch]">
              <h1 className="m-0 text-[clamp(2.25rem,4.5vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0B1929]">
                Manufacturers
              </h1>
              <p className="m-0 mt-3 text-[0.98rem] leading-[1.6] text-[#475569]">
                Reference manufacturer profiles listed in the catalog. Select any manufacturer to
                view its associated components.
              </p>
            </div>

            <div className="relative w-full max-w-[300px]">
              <SearchIcon
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
              />
              <label htmlFor="manufacturer-search" className="sr-only">
                Search manufacturers
              </label>
              <input
                id="manufacturer-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search manufacturers..."
                className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white pl-9 pr-3 text-[0.86rem] text-[#0B1929] placeholder:text-[#64748B] focus:border-[#1749AD] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <ManufacturersSection
        manufacturers={filtered}
        manufacturerCounts={manufacturerCounts}
        activeManufacturer={activeManufacturer}
        onSelectManufacturer={onViewManufacturerProducts}
      />
    </div>
  );
}
