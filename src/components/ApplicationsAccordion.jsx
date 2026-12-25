import React, { useState } from "react";
import { getCategoryMedia } from "../data/media.js";
import { ArrowRightIcon } from "./Icons.jsx";

export function ApplicationsAccordion({ categories, categoryCounts, onNavigate }) {
  const [activeId, setActiveId] = useState(categories[0]?.id || "");

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="border-b border-line bg-white py-10 md:py-14" aria-labelledby="apps-heading">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[60ch]">
            <p className="tabular-mono m-0 mb-2 text-[0.75rem] font-medium uppercase tracking-[0.09em] text-brand-mid">
              Applications &amp; Families
            </p>
            <h2
              id="apps-heading"
              className="m-0 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.14] tracking-[-0.022em] text-navy"
            >
              Six core semiconductor families
            </h2>
          </div>
          <a
            href="/products"
            onClick={(e) => go(e, "/products")}
            className="inline-flex items-center gap-1.5 text-[0.88rem] font-bold text-brand hover:text-navy hover:underline"
          >
            All products <ArrowRightIcon size={14} />
          </a>
        </div>

        {/* Horizontal accordion on lg+, vertical stack on smaller screens */}
        <div
          className="flex flex-col gap-2.5 lg:h-[420px] lg:flex-row"
          role="tablist"
          aria-label="Product family applications"
        >
          {categories.map((cat, idx) => {
            const isOpen = cat.id === activeId;
            const num = String(idx + 1).padStart(2, "0");
            const count = categoryCounts[cat.id] || 0;

            return (
              <div
                key={cat.id}
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    setActiveId(cat.id);
                  }
                }}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-navy bg-paper lg:flex-[5]"
                    : "border-line bg-white hover:border-brand/60 lg:w-[68px] lg:flex-none"
                }`}
              >
                {isOpen ? (
                  <div className="animate-panel-in grid h-full grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
                    <div className="flex flex-col justify-between p-6 sm:p-8">
                      <div>
                        <div className="mb-4 flex items-center justify-between gap-2">
                          <span className="tabular-mono rounded-full bg-navy px-3 py-0.5 text-[0.72rem] font-bold text-gold-dark">
                            {num}
                          </span>
                          <span className="tabular-mono rounded-full bg-brand-wash px-2.5 py-0.5 text-[0.7rem] font-bold text-brand">
                            {count} {count === 1 ? "part" : "parts"}
                          </span>
                        </div>
                        <h3 className="m-0 mb-2 font-display text-[1.5rem] font-semibold tracking-[-0.02em] text-navy">
                          {cat.name}
                        </h3>
                        <p className="tabular-mono m-0 mb-4 text-[0.74rem] font-semibold text-gold-text">
                          {cat.nodeRange}
                        </p>
                        <p className="m-0 mb-3 text-[0.94rem] font-medium text-ink">
                          {cat.tagline}
                        </p>
                        <p className="m-0 text-[0.86rem] leading-[1.62] text-ink-secondary">
                          {cat.uses}
                        </p>
                      </div>

                      <div className="mt-6">
                        <a
                          href={`/products?category=${encodeURIComponent(cat.id)}`}
                          onClick={(e) => go(e, `/products?category=${encodeURIComponent(cat.id)}`)}
                          className="btn-motion group inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[0.84rem] font-semibold text-white hover:bg-brand"
                        >
                          Browse {cat.shortName} <ArrowRightIcon size={14} className="arrow-nudge" />
                        </a>
                      </div>
                    </div>

                    <div className="relative min-h-[240px] overflow-hidden border-t border-line bg-navy-deep lg:h-full lg:border-l lg:border-t-0">
                      <img
                        src={getCategoryMedia(cat.id).src}
                        alt={getCategoryMedia(cat.id).alt}
                        loading="lazy"
                        decoding="async"
                        className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/55 via-transparent to-transparent"
                      />
                      <span className="tabular-mono pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#071222]/75 px-3 py-1 text-[0.68rem] font-medium text-[#d8e6f5] backdrop-blur-sm">
                        {getCategoryMedia(cat.id).label}
                      </span>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={false}
                    onClick={() => setActiveId(cat.id)}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left lg:h-full lg:flex-col lg:items-center lg:justify-between lg:px-2 lg:py-6"
                  >
                    <span className="tabular-mono text-[0.78rem] font-bold text-gold-text">
                      {num}
                    </span>
                    <span className="flex-1 text-[0.92rem] font-semibold text-navy lg:flex-none lg:whitespace-nowrap lg:[writing-mode:vertical-rl] lg:rotate-180">
                      {cat.shortName}
                    </span>
                    <span className="tabular-mono text-[0.68rem] text-ink-muted">{count}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
