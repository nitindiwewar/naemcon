import React from "react";
import { getBasePrice, formatCurrency } from "../utils/pricing.js";
import { ArrowRightIcon } from "./Icons.jsx";

export function ProductTable({
  products,
  categoryMap,
  manufacturerMap = {},
  onNavigate,
}) {
  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };
  return (
    <div
      className="w-full max-w-full overflow-x-auto rounded-md border border-[#DCE3EC] bg-white"
      role="region"
      aria-label="Product list table"
      tabIndex={0}
    >
      <table className="w-full border-collapse text-[0.82rem]">
        <thead>
          <tr className="bg-[#F4F7FB] text-left text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-[#42546D]">
            <th scope="col" className="whitespace-nowrap border-b border-[#DCE3EC] px-3.5 py-2.5">Part Number</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#DCE3EC] px-3.5 py-2.5">Description</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#DCE3EC] px-3.5 py-2.5">Manufacturer</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#DCE3EC] px-3.5 py-2.5">Package</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#DCE3EC] px-3.5 py-2.5">Grade</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#DCE3EC] px-3.5 py-2.5">Key Spec</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#DCE3EC] px-3.5 py-2.5 text-right">Ref. 1+</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#DCE3EC] px-3.5 py-2.5 text-right"></th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const detailPath = `/products/${encodeURIComponent(product.id)}`;
            const mfr = manufacturerMap[product.manufacturerId];
            const primarySpec = product.keySpecs?.[0];
            return (
              <tr key={product.id} className="transition-colors hover:bg-[#F7FAFE]">
                <td className="tabular-mono whitespace-nowrap border-b border-[#E8EDF3] px-3.5 py-2.5">
                  <a
                    href={detailPath}
                    onClick={(e) => go(e, detailPath)}
                    className="font-medium text-[#1649B8] hover:underline"
                  >
                    {product.partNumber}
                  </a>
                </td>
                <td className="border-b border-[#E8EDF3] px-3.5 py-2.5 text-[#0F1E34]">
                  {product.name}
                </td>
                <td className="whitespace-nowrap border-b border-[#E8EDF3] px-3.5 py-2.5 text-[#42546D]">
                  {mfr?.shortName || categoryMap[product.category] || "—"}
                </td>
                <td className="tabular-mono whitespace-nowrap border-b border-[#E8EDF3] px-3.5 py-2.5 text-[#42546D]">
                  {product.package}
                </td>
                <td className="whitespace-nowrap border-b border-[#E8EDF3] px-3.5 py-2.5 text-[#42546D]">
                  {product.grade}
                </td>
                <td className="tabular-mono whitespace-nowrap border-b border-[#E8EDF3] px-3.5 py-2.5 text-[#102442]">
                  {primarySpec ? primarySpec.value : "—"}
                </td>
                <td className="tabular-mono whitespace-nowrap border-b border-[#E8EDF3] px-3.5 py-2.5 text-right text-[#102442]">
                  {formatCurrency(getBasePrice(product))}
                </td>
                <td className="whitespace-nowrap border-b border-[#E8EDF3] px-3.5 py-2.5 text-right">
                  <a
                    href={detailPath}
                    onClick={(e) => go(e, detailPath)}
                    className="inline-flex items-center gap-1 font-medium text-[#102442] hover:text-[#1649B8]"
                    aria-label={`View details for ${product.partNumber}`}
                  >
                    <span>View</span>
                    <ArrowRightIcon size={12} />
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
