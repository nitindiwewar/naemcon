import React from "react";
import { ManufacturerLogo } from "./ManufacturerLogo.jsx";
import { ArrowRightIcon } from "./Icons.jsx";

export function ManufacturerMarquee({ manufacturers, onNavigate }) {
  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const renderGroup = (suffix) => (
    <div
      className="flex shrink-0 items-center gap-8 pr-8 sm:gap-14 sm:pr-14"
      aria-hidden={suffix === "b"}
    >
      {manufacturers.map((mfr) => {
        const href = `/products?manufacturer=${encodeURIComponent(mfr.id)}`;
        return (
          <a
            key={`${suffix}-${mfr.id}`}
            href={href}
            tabIndex={suffix === "b" ? -1 : 0}
            onClick={(e) => go(e, href)}
            className="group inline-flex min-h-[56px] shrink-0 items-center justify-center px-2 py-2 opacity-80 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100"
            aria-label={`Browse ${mfr.name} components`}
          >
            <ManufacturerLogo manufacturer={mfr} variant="marquee" />
          </a>
        );
      })}
    </div>
  );

  return (
    <section
      className="overflow-x-clip border-b border-[#E2E8F0] bg-[#F7F9FC] py-16 md:py-22"
      aria-labelledby="manufacturers-heading"
    >
      <div className="mx-auto mb-10 flex max-w-[1360px] flex-wrap items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div>
          <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
            Line Card
          </p>
          <h2
            id="manufacturers-heading"
            className="m-0 mt-1.5 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1929]"
          >
            Explore Manufacturers
          </h2>
          <p className="m-0 mt-2 max-w-[54ch] text-[0.94rem] text-[#475569]">
            Browse catalog components by reference manufacturer profile.
          </p>
        </div>

        <a
          href="/manufacturers"
          onClick={(e) => go(e, "/manufacturers")}
          className="group inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#1749AD] hover:text-[#123B8C]"
        >
          <span>View All Manufacturers</span>
          <ArrowRightIcon size={14} className="arrow-nudge" />
        </a>
      </div>

      {/* Seamless continuous horizontal marquee (pauses on hover & keyboard focus; static under reduced motion) */}
      <div className="manufacturer-marquee-wrap relative mx-auto max-w-[1680px] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F7F9FC] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F7F9FC] to-transparent sm:w-24"
        />

        <div className="manufacturer-marquee-track flex w-max items-center">
          {renderGroup("a")}
          {renderGroup("b")}
        </div>
      </div>

      {/* Accessible static fallback shown only for prefers-reduced-motion */}
      <div className="manufacturer-marquee-reduced mx-auto hidden max-w-[1360px] flex-wrap items-center justify-center gap-x-12 gap-y-6 px-4 sm:px-6 lg:px-8">
        {manufacturers.map((mfr) => {
          const href = `/products?manufacturer=${encodeURIComponent(mfr.id)}`;
          return (
            <a
              key={`static-${mfr.id}`}
              href={href}
              onClick={(e) => go(e, href)}
              className="group inline-flex min-h-[52px] items-center justify-center px-2 py-2 opacity-85 transition-opacity hover:opacity-100"
            >
              <ManufacturerLogo manufacturer={mfr} variant="marquee" />
            </a>
          );
        })}
      </div>
    </section>
  );
}
