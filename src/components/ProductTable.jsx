import React from "react";
import { ArrowRightIcon } from "./Icons.jsx";

export function ProductTable({
  products,
  categoryMap,
  onNavigate,
}) {
  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };
  return (
    <div
      className="w-full max-w-full overflow-x-auto rounded-lg border border-line bg-white"
      role="region"
      aria-label="Product list table"
      tabIndex={0}
    >
      <table className="w-full border-collapse text-[0.86rem]">
        <thead>
          <tr className="bg-paper text-left text-[0.72rem] font-semibold uppercase tracking-[0.05em] text-navy">
            <th scope="col" className="whitespace-nowrap border-b border-line px-4 py-3">Part Number</th>
            <th scope="col" className="whitespace-nowrap border-b border-line px-4 py-3">Product Name</th>
            <th scope="col" className="whitespace-nowrap border-b border-line px-4 py-3">Category</th>
            <th scope="col" className="whitespace-nowrap border-b border-line px-4 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const detailPath = `/products/${encodeURIComponent(product.id)}`;
            return (
              <tr key={product.id} className="hover:bg-brand-wash/70">
                <td className="tabular-mono whitespace-nowrap border-b border-line px-4 py-3.5">
                  <a
                    href={detailPath}
                    onClick={(e) => go(e, detailPath)}
                    className="font-semibold text-gold-text hover:text-brand hover:underline"
                  >
                    {product.partNumber}
                  </a>
                </td>
                <td className="border-b border-line px-4 py-3.5">
                  <strong className="font-semibold text-navy">{product.name}</strong>
                </td>
                <td className="whitespace-nowrap border-b border-line px-4 py-3.5 text-ink-secondary">
                  {categoryMap[product.category] || product.category}
                </td>
                <td className="whitespace-nowrap border-b border-line px-4 py-3.5 text-right">
                  <a
                    href={detailPath}
                    onClick={(e) => go(e, detailPath)}
                    className="btn-motion inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1.5 text-[0.78rem] font-semibold text-white hover:bg-brand"
                    aria-label={`View details for ${product.partNumber}`}
                  >
                    Details <ArrowRightIcon size={12} className="arrow-nudge" />
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
