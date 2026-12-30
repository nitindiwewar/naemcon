import React, { useState } from "react";
import { ManufacturersSection } from "../components/ManufacturersSection.jsx";
import { LINE_CARD_BRANDS } from "../data/manufacturerLogos.js";
import { SearchIcon } from "../components/Icons.jsx";

export function ManufacturersPage({ onNavigate }) {
  const defaultBrand =
    LINE_CARD_BRANDS.find((b) => b.id === "avago-technologies") || LINE_CARD_BRANDS[0];
  const [spotlightId, setSpotlightId] = useState(defaultBrand?.id || "");
  const [query, setQuery] = useState("");

  const spotlight =
    LINE_CARD_BRANDS.find((b) => b.id === spotlightId) || defaultBrand;

  const trimmed = query.trim().toLowerCase();
  const filteredBrands = trimmed
    ? LINE_CARD_BRANDS.filter(
        (b) =>
          b.name.toLowerCase().includes(trimmed) ||
          (b.description || "").toLowerCase().includes(trimmed) ||
          (b.tags || []).some((t) => t.toLowerCase().includes(trimmed))
      )
    : LINE_CARD_BRANDS;

  // Arrange 9 brands into 3 staggered columns matching the visual showcase
  const col1 = [LINE_CARD_BRANDS[0], LINE_CARD_BRANDS[3], LINE_CARD_BRANDS[6]].filter(Boolean);
  const col2 = [LINE_CARD_BRANDS[1], LINE_CARD_BRANDS[4], LINE_CARD_BRANDS[7]].filter(Boolean);
  const col3 = [LINE_CARD_BRANDS[2], LINE_CARD_BRANDS[5], LINE_CARD_BRANDS[8]].filter(Boolean);

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate?.(path);
  };

  const handleSelectBrand = (brandName) => {
    onNavigate?.(`/products?brand=${encodeURIComponent(brandName)}`);
  };

  const renderTile = (brand) => {
    const isActive = brand.id === spotlight?.id;
    return (
      <button
        key={brand.id}
        type="button"
        onMouseEnter={() => setSpotlightId(brand.id)}
        onFocus={() => setSpotlightId(brand.id)}
        onClick={() => {
          if (isActive) {
            handleSelectBrand(brand.name);
          } else {
            setSpotlightId(brand.id);
          }
        }}
        aria-pressed={isActive}
        aria-label={`Preview ${brand.name}`}
        title={brand.name}
        className={`group flex h-[68px] w-full items-center justify-center rounded-xl border px-2.5 py-2.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[90px] sm:rounded-2xl sm:px-4 lg:h-[100px] ${
          isActive
            ? "scale-[1.03] border-[#1749AD] bg-white shadow-[0_12px_28px_rgba(23,73,173,0.13)] ring-1 ring-[#1749AD]/20"
            : "border-[#E2E8F0] bg-[#F7F9FC] hover:border-[#CBD8EA] hover:bg-white hover:shadow-[0_8px_20px_rgba(11,25,41,0.06)]"
        }`}
      >
        <img
          src={brand.logoSrc}
          alt={brand.name}
          loading="lazy"
          decoding="async"
          className={`block max-h-[30px] w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.05] sm:max-h-[36px] ${brand.gridClass}`}
        />
      </button>
    );
  };

  return (
    <div className="bg-white pt-[68px]">
      {/* Split Hero: Left Heading + Live Spotlight Card | Right Compact Staggered 3×3 Logo Wall */}
      <section className="overflow-x-clip border-b border-[#E2E8F0] bg-white py-6 md:py-8 lg:py-9">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-7 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Left: Heading + Interactive Spotlight Preview */}
          <div className="lg:col-span-5">
            <p className="m-0 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#1749AD]">
              Line Card
            </p>
            <h1 className="m-0 mt-1.5 text-[clamp(1.85rem,3.4vw,2.55rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0B1929]">
              Manufacturers
            </h1>
            <p className="m-0 mt-2 max-w-[38ch] text-[0.88rem] leading-[1.52] text-[#475569]">
              Hover any tile to preview a brand, or explore the full visual directory below.
            </p>

            {/* Interactive Spotlight Card */}
            {spotlight && (
              <div
                key={spotlight.id}
                className="animate-page-enter mt-5 max-w-[440px] rounded-2xl border border-[#CBD8EA] bg-gradient-to-br from-[#F7F9FC] via-white to-[#EDF3FA] p-4 shadow-[0_10px_26px_rgba(11,25,41,0.06)] sm:p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#1749AD]">
                    Spotlight
                  </span>
                  <span className="tabular-mono text-[0.7rem] font-medium text-[#64748B]">
                    {spotlight.origin}
                  </span>
                </div>

                <div className="my-3.5 flex min-h-[38px] items-center">
                  <img
                    src={spotlight.logoSrc}
                    alt={spotlight.name}
                    className={`block max-h-[36px] w-auto max-w-[210px] object-contain object-left ${spotlight.spotlightClass}`}
                  />
                </div>

                {spotlight.description && (
                  <p className="m-0 mb-4 line-clamp-2 max-w-[40ch] text-[0.82rem] leading-[1.52] text-[#475569]">
                    {spotlight.description}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(spotlight.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#CBD8EA] bg-white px-2.5 py-0.5 text-[0.7rem] font-medium text-[#1749AD]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="/request-quote"
                    onClick={(e) => go(e, "/request-quote")}
                    className="btn-soft inline-flex h-8 shrink-0 items-center justify-center rounded-full bg-[#1749AD] px-4 text-[0.76rem] font-semibold text-white hover:bg-[#123B8C]"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right: Compact Staggered 3-column Interactive Logo Wall */}
          <div className="relative w-full lg:col-span-7 lg:ml-auto lg:max-w-[560px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(23,73,173,0.07)_0%,rgba(237,243,250,0)_72%)]"
            />

            {/* Desktop/Tablet staggered 3 columns */}
            <div className="hidden grid-cols-3 items-start gap-3 sm:grid lg:gap-3.5">
              <div className="flex flex-col gap-3 pt-4 lg:gap-3.5 lg:pt-5">
                {col1.map(renderTile)}
              </div>
              <div className="flex flex-col gap-3 lg:gap-3.5">
                {col2.map(renderTile)}
              </div>
              <div className="flex flex-col gap-3 pt-5 lg:gap-3.5 lg:pt-7">
                {col3.map(renderTile)}
              </div>
            </div>

            {/* Mobile compact 3×3 logo grid (tap to update spotlight card above) */}
            <div className="grid grid-cols-3 gap-2 sm:hidden">
              {LINE_CARD_BRANDS.map(renderTile)}
            </div>
          </div>
        </div>
      </section>

      {/* Searchable Cardless Full Visual Directory Below */}
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-4 px-4 pt-8 sm:px-6 md:pt-10 lg:px-8">
        <div>
          <h2 className="m-0 text-[1.25rem] font-semibold tracking-[-0.02em] text-[#0B1929]">
            All Manufacturers
          </h2>
        </div>

        <div className="relative w-full sm:max-w-[280px]">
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
            placeholder="Search brand or family..."
            className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white pl-9 pr-3 text-base text-[#0B1929] placeholder:text-[#64748B] focus:border-[#1749AD] focus:outline-none sm:text-[0.84rem]"
          />
        </div>
      </div>

      <ManufacturersSection
        brands={filteredBrands}
        onSelectBrand={handleSelectBrand}
      />
    </div>
  );
}
