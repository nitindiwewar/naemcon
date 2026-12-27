import React, { useState } from "react";
import { getCategoryMedia } from "../data/media.js";
import { ArrowRightIcon } from "./Icons.jsx";

// Five primary categories selected from the actual product database (`CATEGORIES`)
const FEATURED_CATEGORY_IDS = [
  "mcu-soc",
  "power-gan",
  "rf-photonics",
  "memory",
  "sensors-mems",
];

export function CategoryStrips({ categories, products = [], onNavigate }) {
  const orderedCategories = FEATURED_CATEGORY_IDS.map((id) =>
    categories.find((c) => c.id === id)
  ).filter(Boolean);

  const [activeId, setActiveId] = useState(orderedCategories[0]?.id || "");

  const counts = {};
  products.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });

  const handleStripClick = (e, catId, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    // First tap expands the strip (on mobile/touch); tapping an already expanded strip navigates
    if (catId !== activeId) {
      e.preventDefault();
      setActiveId(catId);
      return;
    }
    e.preventDefault();
    onNavigate(href);
  };

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      className="border-b border-[#E2E8F0] bg-[#F7F9FC] py-14 md:py-24"
      aria-labelledby="categories-heading"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
          <div>
            <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
              Component Catalog
            </p>
            <h2
              id="categories-heading"
              className="m-0 mt-1.5 text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1929]"
            >
              Browse Categories
            </h2>
          </div>

          <a
            href="/products"
            onClick={(e) => go(e, "/products")}
            className="group inline-flex items-center gap-1.5 text-[0.86rem] font-medium text-[#1749AD] hover:text-[#123B8C] sm:text-[0.88rem]"
          >
            <span>View All Categories</span>
            <ArrowRightIcon size={14} className="arrow-nudge" />
          </a>
        </div>

        {/* Vertical expanding strips on mobile/tablet; horizontal expanding strips on lg+ */}
        <div
          className="flex h-[540px] flex-col gap-2.5 sm:h-[600px] lg:h-[460px] lg:flex-row lg:gap-3"
          role="list"
          aria-label="Primary semiconductor categories"
        >
          {orderedCategories.map((cat, idx) => {
            const media = getCategoryMedia(cat.id);
            const href = `/products?category=${encodeURIComponent(cat.id)}`;
            const isExpanded = cat.id === activeId;
            const num = String(idx + 1).padStart(2, "0");
            const count = counts[cat.id] || 0;

            return (
              <a
                key={cat.id}
                role="listitem"
                href={href}
                data-active={isExpanded ? "true" : "false"}
                onMouseEnter={() => setActiveId(cat.id)}
                onFocus={() => setActiveId(cat.id)}
                onClick={(e) => handleStripClick(e, cat.id, href)}
                aria-expanded={isExpanded}
                className="category-strip group relative flex overflow-hidden rounded-2xl bg-[#0B1929] outline-offset-4"
              >
                <img
                  src={media.src}
                  alt={media.alt}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isExpanded ? "scale-[1.06]" : "scale-100"
                  }`}
                />

                {/* Restrained dark gradient overlay for consistent text readability */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    isExpanded
                      ? "bg-gradient-to-t from-[#071222]/92 via-[#071222]/42 to-[#071222]/15"
                      : "bg-gradient-to-r from-[#071222]/88 via-[#071222]/55 to-[#071222]/32 lg:bg-gradient-to-t lg:from-[#071222]/90 lg:via-[#071222]/48 lg:to-[#071222]/30"
                  }`}
                />

                {/* Top index + part count */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 items-center justify-between p-4 lg:flex lg:p-5 ${
                    isExpanded ? "flex" : "hidden lg:flex"
                  }`}
                >
                  <span className="tabular-mono text-[0.72rem] font-medium tracking-[0.12em] text-white/85">
                    {num}
                  </span>
                  {isExpanded && count > 0 && (
                    <span className="tabular-mono rounded-full bg-white/15 px-2.5 py-0.5 text-[0.68rem] font-medium text-white backdrop-blur-xs">
                      {count} {count === 1 ? "part" : "parts"}
                    </span>
                  )}
                </div>

                {/* Strip content: compact row when collapsed on mobile, full card when expanded, vertical column on lg+ */}
                <div
                  className={`relative flex w-full text-white ${
                    isExpanded
                      ? "mt-auto flex-col justify-end p-5"
                      : "flex-row items-center justify-between px-5 lg:mt-auto lg:flex-col lg:items-start lg:justify-end lg:p-5"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3 lg:block">
                    {!isExpanded && (
                      <span className="tabular-mono shrink-0 text-[0.7rem] font-medium text-white/75 lg:hidden">
                        {num}
                      </span>
                    )}
                    <h3
                      className={`m-0 font-semibold leading-snug tracking-[-0.015em] text-white ${
                        isExpanded
                          ? "text-[1.18rem] lg:text-[1.22rem]"
                          : "truncate text-[1rem] lg:whitespace-normal lg:text-[1.1rem]"
                      }`}
                    >
                      {isExpanded ? cat.name : cat.shortName}
                    </h3>
                  </div>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isExpanded ? "grid-rows-[1fr] opacity-100" : "hidden lg:grid lg:grid-rows-[0fr] lg:opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="m-0 mt-1.5 max-w-[36ch] text-[0.84rem] leading-[1.48] text-white/80 lg:mt-2 lg:text-[0.86rem] lg:leading-[1.52]">
                        {cat.tagline}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-white lg:mt-3.5">
                        <span className="border-b border-white/50 pb-0.5">Explore Category</span>
                        <ArrowRightIcon size={14} className="arrow-nudge" />
                      </span>
                    </div>
                  </div>

                  {!isExpanded && (
                    <span className="inline-flex shrink-0 items-center text-white/80 transition-transform duration-300 group-hover:translate-x-0.5 lg:mt-2.5">
                      <ArrowRightIcon size={15} />
                    </span>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
