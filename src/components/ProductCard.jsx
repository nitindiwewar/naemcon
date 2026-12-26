import React from "react";
import { getProductMedia } from "../data/media.js";
import { getLowestPrice, formatCurrency } from "../utils/pricing.js";
import { ArrowRightIcon } from "./Icons.jsx";

export function ProductCard({
  product,
  categoryLabel,
  manufacturer,
  onNavigate,
}) {
  const detailPath = `/products/${encodeURIComponent(product.id)}`;
  const primarySpec = product.keySpecs?.[0] || null;
  const lowestPrice = getLowestPrice(product);

  const go = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(detailPath);
  };

  return (
    <article className="group flex w-full min-w-0 flex-col overflow-hidden rounded border border-[#DCE3EC] bg-white transition-colors hover:border-[#1649B8]">
      <a
        href={detailPath}
        onClick={go}
        className="block h-[104px] w-full overflow-hidden border-b border-[#E6ECF3] bg-[#0E1826]"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={getProductMedia(product).src}
          alt={getProductMedia(product).alt}
          loading="lazy"
          decoding="async"
          className="block h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </a>

      <div className="flex flex-1 flex-col p-3">
        <div className="mb-1 flex items-center justify-between gap-1.5">
          <span className="truncate text-[0.66rem] text-[#5D7088]">
            {manufacturer?.shortName || categoryLabel}
          </span>
          <span className="shrink-0 rounded-sm border border-[#E2E8F0] bg-[#F6F8FB] px-1 py-px text-[0.58rem] font-medium uppercase tracking-[0.04em] text-[#42546D]">
            {product.grade}
          </span>
        </div>

        <a
          href={detailPath}
          onClick={go}
          className="tabular-mono truncate text-[0.75rem] font-medium text-[#1649B8] hover:underline"
        >
          {product.partNumber}
        </a>

        <h3 className="m-0 mt-0.5 line-clamp-2 font-display text-[0.88rem] font-normal leading-[1.24] text-[#0F1E34]">
          <a href={detailPath} onClick={go} className="hover:text-[#1649B8]">
            {product.name}
          </a>
        </h3>

        <dl className="m-0 mb-2.5 mt-2 space-y-0.5 border-t border-[#EDF1F6] pt-2 text-[0.68rem]">
          <div className="flex items-baseline justify-between gap-2">
            <dt className="text-[#64748B]">Pkg</dt>
            <dd className="tabular-mono m-0 truncate text-[#102442]">{product.package}</dd>
          </div>
          {primarySpec && (
            <div className="flex items-baseline justify-between gap-2">
              <dt className="truncate text-[#64748B]">{primarySpec.label}</dt>
              <dd className="tabular-mono m-0 shrink-0 text-[#102442]">{primarySpec.value}</dd>
            </div>
          )}
        </dl>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#E6ECF3] pt-2">
          <span className="tabular-mono text-[0.72rem] text-[#42546D]">
            {formatCurrency(lowestPrice)}+
          </span>
          <a
            href={detailPath}
            onClick={go}
            className="inline-flex items-center gap-1 text-[0.74rem] font-medium text-[#102442] transition-colors hover:text-[#1649B8]"
          >
            <span>Details</span>
            <ArrowRightIcon size={12} />
          </a>
        </div>
      </div>
    </article>
  );
}
