import React from "react";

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
      className="w-full max-w-full overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white"
      role="region"
      aria-label="Product specifications table"
      tabIndex={0}
    >
      <table className="w-full border-collapse text-[0.82rem]">
        <thead>
          <tr className="bg-[#F7F9FC] text-left text-[0.7rem] font-semibold uppercase tracking-[0.06em] text-[#475569]">
            <th scope="col" className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3">Part Number</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3">Product</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3">Manufacturer</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3">Category</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3">Package</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3">Key Spec</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3">Pricing</th>
            <th scope="col" className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const detailPath = `/products/${encodeURIComponent(product.id)}`;
            const quotePath = `/request-quote?part=${encodeURIComponent(product.id)}`;
            const mfr = manufacturerMap[product.manufacturerId];
            const primarySpec = product.keySpecs?.[0];
            return (
              <tr key={product.id} className="transition-colors hover:bg-[#EDF3FA]/60">
                <td className="tabular-mono whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3">
                  <a
                    href={detailPath}
                    onClick={(e) => go(e, detailPath)}
                    className="font-medium text-[#1749AD] hover:underline"
                  >
                    {product.partNumber}
                  </a>
                </td>
                <td className="border-b border-[#E2E8F0] px-4 py-3 font-medium text-[#0B1929]">
                  {product.name}
                </td>
                <td className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3 text-[#475569]">
                  {mfr?.shortName || "—"}
                </td>
                <td className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3 text-[#475569]">
                  {categoryMap[product.category] || product.category}
                </td>
                <td className="tabular-mono whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3 text-[#475569]">
                  {product.package}
                </td>
                <td className="tabular-mono whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3 text-[#0B1929]">
                  {primarySpec ? primarySpec.value : "—"}
                </td>
                <td className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3 text-[#64748B]">
                  Quote on request
                </td>
                <td className="whitespace-nowrap border-b border-[#E2E8F0] px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <a
                      href={detailPath}
                      onClick={(e) => go(e, detailPath)}
                      className="text-[0.78rem] font-medium text-[#0B1929] hover:text-[#1749AD] hover:underline"
                    >
                      Details
                    </a>
                    <a
                      href={quotePath}
                      onClick={(e) => go(e, quotePath)}
                      className="rounded-md bg-[#1749AD] px-2.5 py-1 text-[0.74rem] font-medium text-white hover:bg-[#123B8C]"
                    >
                      RFQ Form
                    </a>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
