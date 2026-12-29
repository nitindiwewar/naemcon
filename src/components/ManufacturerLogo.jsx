import React from "react";
import { getManufacturerLogo } from "../data/manufacturerLogos.js";

/**
 * Shared manufacturer logo renderer used on both the homepage marquee and the
 * dedicated Manufacturers page. Renders approved SVG/PNG logo assets when
 * configured in `src/data/manufacturerLogos.js`; otherwise renders a clean,
 * restrained typographic placeholder fallback (never a fabricated brand mark).
 */
export function ManufacturerLogo({
  manufacturer,
  variant = "marquee",
  theme = "light",
  showFallbackNote = false,
  className = "",
}) {
  if (!manufacturer) return null;
  const entry = getManufacturerLogo(manufacturer.id);
  const resolvedSrc =
    theme === "dark" && entry?.darkLogoSrc ? entry.darkLogoSrc : entry?.logoSrc;

  if (resolvedSrc) {
    const imgSizeClass =
      variant === "card"
        ? "h-9 max-h-9 w-auto max-w-[168px] sm:h-11 sm:max-h-11 sm:max-w-[205px]"
        : "h-10 max-h-10 w-auto max-w-[180px] sm:h-12 sm:max-h-12 sm:max-w-[215px]";
    return (
      <img
        src={resolvedSrc}
        alt={`${manufacturer.name} logo`}
        loading="lazy"
        decoding="async"
        className={`block shrink-0 object-contain object-left ${imgSizeClass} ${className}`}
      />
    );
  }

  const wordmark = entry?.wordmark || manufacturer.shortName.toUpperCase();
  const descriptor = entry?.descriptor || "";
  const tracking = entry?.tracking || "0.16em";
  const weight = entry?.weight || "600";

  if (variant === "card") {
    return (
      <div
        className={`flex flex-col items-start justify-center ${className}`}
        aria-label={`${manufacturer.name} (temporary wordmark fallback)`}
      >
        <span
          className="block leading-none text-[#0B1929]"
          style={{
            fontSize: "1.18rem",
            fontWeight: weight,
            letterSpacing: tracking,
          }}
        >
          {wordmark}
        </span>
        {descriptor && (
          <span className="tabular-mono mt-1 block text-[0.58rem] font-medium uppercase tracking-[0.2em] text-[#64748B]">
            {descriptor}
          </span>
        )}
        {showFallbackNote && (
          <span className="mt-2 inline-block text-[0.65rem] font-medium text-[#64748B]/85">
            Logo asset pending
          </span>
        )}
      </div>
    );
  }

  // Clean optical marquee lockup — no heavy box border
  return (
    <span
      className={`inline-flex flex-col items-center justify-center whitespace-nowrap leading-none text-[#334155] transition-colors duration-200 group-hover:text-[#0B1929] ${className}`}
    >
      <span
        style={{
          fontSize: "1.05rem",
          fontWeight: weight,
          letterSpacing: tracking,
        }}
      >
        {wordmark}
      </span>
      {descriptor && (
        <span className="tabular-mono mt-1 text-[0.55rem] font-medium uppercase tracking-[0.22em] text-[#64748B]">
          {descriptor}
        </span>
      )}
    </span>
  );
}
