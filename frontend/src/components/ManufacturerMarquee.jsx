import React from "react";
import { LINE_CARD_BRANDS } from "../data/manufacturerLogos.js";
import { ArrowRightIcon } from "./Icons.jsx";

export function ManufacturerMarquee({ brands = LINE_CARD_BRANDS, onNavigate }) {
  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const renderGroup = (suffix) => (
    <div
      className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-20 lg:pr-20"
      aria-hidden={suffix === "b"}
    >
      {brands.map((brand) => {
        const href = `/products?brand=${encodeURIComponent(brand.name)}`;
        return (
          <a
            key={`${suffix}-${brand.id}`}
            href={href}
            tabIndex={suffix === "b" ? -1 : 0}
            onClick={(e) => go(e, href)}
            aria-label={`Inquire about ${brand.name} components`}
            title={brand.name}
            className="group inline-flex min-h-[60px] shrink-0 items-center justify-center px-1 py-2 opacity-95 transition-transform duration-250 hover:scale-[1.06] hover:opacity-100 focus-visible:opacity-100"
          >
            <img
              src={brand.logoSrc}
              alt={brand.name}
              loading="lazy"
              decoding="async"
              className={`block w-auto max-w-[190px] object-contain ${brand.marqueeClass}`}
            />
          </a>
        );
      })}
    </div>
  );

  return (
    <section
      className="overflow-x-clip border-b border-[#E2E8F0] bg-white py-14 text-[#0B1929] md:py-18"
      aria-labelledby="manufacturers-heading"
    >
      {/* Clean white-theme compact header */}
      <div className="mx-auto mb-9 flex max-w-[1360px] items-end justify-between gap-4 px-4 sm:px-6 md:mb-11 lg:px-8">
        <div>
          <p className="m-0 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#1749AD]">
            Line Card
          </p>
          <h2
            id="manufacturers-heading"
            className="m-0 mt-1.5 text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0B1929]"
          >
            Manufacturers
          </h2>
        </div>

        <a
          href="/manufacturers"
          onClick={(e) => go(e, "/manufacturers")}
          className="group inline-flex shrink-0 items-center gap-1.5 text-[0.86rem] font-medium text-[#1749AD] transition-colors hover:text-[#123B8C] sm:text-[0.9rem]"
        >
          <span>View all</span>
          <ArrowRightIcon size={14} className="arrow-nudge" />
        </a>
      </div>

      {/* Pure white background — only the official brand logos carry color */}
      <div className="manufacturer-marquee-wrap relative w-full overflow-hidden bg-white py-6 md:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-24"
        />

        <div className="manufacturer-marquee-track flex w-max items-center">
          {renderGroup("a")}
          {renderGroup("b")}
        </div>
      </div>

      {/* Accessible static fallback shown only for prefers-reduced-motion */}
      <div className="manufacturer-marquee-reduced hidden w-full flex-wrap items-center justify-center gap-x-10 gap-y-6 bg-white px-4 py-6 sm:px-6 md:py-8 lg:px-8">
        {brands.map((brand) => {
          const href = `/products?brand=${encodeURIComponent(brand.name)}`;
          return (
            <a
              key={`static-${brand.id}`}
              href={href}
              onClick={(e) => go(e, href)}
              title={brand.name}
              className="group inline-flex min-h-[52px] items-center justify-center px-2 py-2 opacity-95 transition-opacity hover:opacity-100"
            >
              <img
                src={brand.logoSrc}
                alt={brand.name}
                loading="lazy"
                decoding="async"
                className={`block w-auto max-w-[180px] object-contain ${brand.marqueeClass}`}
              />
            </a>
          );
        })}
      </div>
    </section>
  );
}
