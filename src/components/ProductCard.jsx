import React from "react";
import { getProductMedia } from "../data/media.js";
import { ArrowRightIcon } from "./Icons.jsx";

export function ProductCard({
  product,
  categoryLabel,
  onNavigate,
}) {
  const detailPath = `/products/${encodeURIComponent(product.id)}`;
  const go = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(detailPath);
  };

  return (
    <article className="card-motion group flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white hover:border-brand">
      <a
        href={detailPath}
        onClick={go}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-navy-deep text-left"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={getProductMedia(product).src}
          alt={getProductMedia(product).alt}
          loading="lazy"
          decoding="async"
          className="block h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/35 via-transparent to-transparent"
        />
      </a>

      <div className="flex flex-1 flex-col p-5">
        <span className="mb-1.5 text-[0.74rem] font-medium text-brand-mid">
          {categoryLabel}
        </span>

        <span className="tabular-mono text-[0.8rem] font-medium text-gold-text">
          {product.partNumber}
        </span>

        <h3 className="mb-5 mt-1 font-display text-[1.08rem] font-semibold leading-[1.3] text-navy">
          <a href={detailPath} onClick={go} className="hover:text-brand hover:underline">
            {product.name}
          </a>
        </h3>

        <div className="mt-auto border-t border-line pt-3.5">
          <a
            href={detailPath}
            onClick={go}
            className="btn-motion group/btn inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-navy px-4 py-2 text-[0.82rem] font-semibold text-white hover:bg-brand"
          >
            <span>View Details</span>
            <ArrowRightIcon size={13} className="arrow-nudge" />
          </a>
        </div>
      </div>
    </article>
  );
}
