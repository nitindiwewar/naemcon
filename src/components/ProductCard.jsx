import React from "react";
import { getProductMedia } from "../data/media.js";
import { ArrowRightIcon } from "./Icons.jsx";

export function ProductCard({
  product,
  categoryLabel,
  manufacturer,
  onNavigate,
  showQuoteButton = true,
}) {
  const detailPath = `/products/${encodeURIComponent(product.id)}`;
  const quotePath = `/request-quote?part=${encodeURIComponent(product.id)}`;
  const primarySpec = product.keySpecs?.[0];

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="group flex h-full w-full min-w-0 flex-col bg-transparent">
      {/* Standalone large rounded product photograph (~75% visual weight) */}
      <a
        href={detailPath}
        onClick={(e) => go(e, detailPath)}
        className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EEF2F7] sm:rounded-2xl"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={getProductMedia(product).src}
          alt={getProductMedia(product).alt}
          loading="lazy"
          decoding="async"
          className="block h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />
      </a>

      {/* Concise product metadata directly on the page background (no boxed card border) */}
      <div className="flex flex-1 flex-col px-0.5 pt-2.5 sm:pt-4">
        <div className="flex items-center justify-between gap-2 text-[0.68rem] text-[#64748B] sm:text-[0.73rem]">
          <span className="truncate font-medium">
            {manufacturer?.name || categoryLabel}
          </span>
          <span className="hidden shrink-0 text-[0.7rem] text-[#64748B] sm:inline">
            {categoryLabel}
          </span>
        </div>

        <h3 className="m-0 mt-0.5 text-[0.86rem] font-semibold leading-[1.3] tracking-[-0.012em] text-[#0B1929] sm:mt-1 sm:text-[1.04rem] sm:leading-[1.32]">
          <a
            href={detailPath}
            onClick={(e) => go(e, detailPath)}
            className="transition-colors hover:text-[#1749AD]"
          >
            {product.name}
          </a>
        </h3>

        <p className="m-0 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.68rem] text-[#64748B] sm:text-[0.75rem]">
          <a
            href={detailPath}
            onClick={(e) => go(e, detailPath)}
            className="tabular-mono truncate font-medium text-[#1749AD] hover:underline"
          >
            {product.partNumber}
          </a>
          {primarySpec && (
            <>
              <span aria-hidden="true" className="hidden text-[#CBD5E1] sm:inline">
                ·
              </span>
              <span className="tabular-mono hidden truncate text-[#475569] sm:inline">
                {primarySpec.value}
              </span>
            </>
          )}
        </p>

        <div className="mt-auto flex flex-col items-stretch gap-1.5 pt-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2.5 sm:pt-3.5">
          <a
            href={detailPath}
            onClick={(e) => go(e, detailPath)}
            className="inline-flex min-h-[28px] items-center justify-center gap-1 text-[0.74rem] font-medium text-[#0B1929] transition-colors hover:text-[#1749AD] sm:min-h-0 sm:justify-start sm:text-[0.8rem]"
          >
            <span>View Details</span>
            <ArrowRightIcon size={12} className="arrow-nudge text-[#1749AD]" />
          </a>

          {showQuoteButton && (
            <a
              href={quotePath}
              onClick={(e) => go(e, quotePath)}
              className="btn-soft inline-flex h-8 w-full shrink-0 items-center justify-center rounded-lg bg-[#1749AD] px-2.5 text-[0.72rem] font-medium text-white hover:bg-[#123B8C] sm:w-auto sm:px-3.5 sm:text-[0.76rem]"
            >
              Request Quote
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
