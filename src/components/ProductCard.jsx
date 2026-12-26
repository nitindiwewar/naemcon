import React from "react";
import { getProductMedia } from "../data/media.js";

export function ProductCard({
  product,
  categoryLabel,
  manufacturer,
  onNavigate,
  showQuoteButton = true,
}) {
  const detailPath = `/products/${encodeURIComponent(product.id)}`;
  const quotePath = `/request-quote?part=${encodeURIComponent(product.id)}`;
  const keySpecs = (product.keySpecs || []).slice(0, 2);

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <article className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-all duration-250 hover:-translate-y-0.5 hover:border-[#CBD8EA] hover:shadow-[0_12px_30px_rgba(11,25,41,0.06)]">
      <a
        href={detailPath}
        onClick={(e) => go(e, detailPath)}
        className="block aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F7F9FC]"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={getProductMedia(product).src}
          alt={getProductMedia(product).alt}
          loading="lazy"
          decoding="async"
          className="block h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      </a>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="truncate text-[0.72rem] font-medium text-[#64748B]">
            {manufacturer?.name || categoryLabel}
          </span>
          <span className="shrink-0 text-[0.68rem] font-medium text-[#475569]">
            {categoryLabel}
          </span>
        </div>

        <h3 className="m-0 text-[0.98rem] font-semibold leading-[1.35] text-[#0B1929]">
          <a
            href={detailPath}
            onClick={(e) => go(e, detailPath)}
            className="transition-colors hover:text-[#1749AD]"
          >
            {product.name}
          </a>
        </h3>

        <a
          href={detailPath}
          onClick={(e) => go(e, detailPath)}
          className="tabular-mono mt-1 truncate text-[0.76rem] font-medium text-[#1749AD] hover:underline"
        >
          {product.partNumber}
        </a>

        <dl className="m-0 mb-4 mt-3 space-y-1 border-t border-[#E2E8F0] pt-2.5 text-[0.74rem]">
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-[#64748B]">Package</dt>
            <dd className="tabular-mono m-0 truncate text-[#0B1929]">{product.package}</dd>
          </div>
          {keySpecs.map((spec) => (
            <div key={spec.label} className="flex items-baseline justify-between gap-2">
              <dt className="truncate text-[#64748B]">{spec.label}</dt>
              <dd className="tabular-mono m-0 shrink-0 text-[#0B1929]">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div
          className={`mt-auto flex items-center gap-2 border-t border-[#E2E8F0] pt-3 ${
            showQuoteButton ? "justify-between" : "justify-end"
          }`}
        >
          <a
            href={detailPath}
            onClick={(e) => go(e, detailPath)}
            className="btn-soft inline-flex h-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] px-3 text-[0.76rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
          >
            View Details
          </a>
          {showQuoteButton && (
            <a
              href={quotePath}
              onClick={(e) => go(e, quotePath)}
              className="btn-soft inline-flex h-8 items-center justify-center rounded-lg bg-[#1749AD] px-3 text-[0.76rem] font-medium text-white hover:bg-[#123B8C]"
            >
              Request Quote
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
