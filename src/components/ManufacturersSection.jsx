import React from "react";

export function ManufacturersSection({ brands = [], onSelectBrand }) {
  return (
    <section id="manufacturers" className="bg-white py-6 md:py-10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {brands.length === 0 ? (
          <div className="py-12 text-center text-[0.9rem] text-[#64748B]">
            No matching manufacturers found.
          </div>
        ) : (
          <div
            className="grid grid-cols-2 border-t border-[#E2E8F0] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
            role="list"
            aria-label="Manufacturers line card"
          >
            {brands.map((brand) => (
              <button
                key={brand.id}
                role="listitem"
                type="button"
                title={brand.name}
                aria-label={`Inquire about ${brand.name} components`}
                onClick={() => onSelectBrand(brand.name)}
                className="group flex min-h-[112px] w-full min-w-0 items-center justify-center border-b border-[#E2E8F0] bg-white px-4 py-6 transition-colors duration-200 hover:bg-[#F7F9FC] sm:min-h-[126px] sm:px-6"
              >
                <img
                  src={brand.logoSrc}
                  alt={brand.name}
                  loading="lazy"
                  decoding="async"
                  className={`block w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.06] ${brand.gridClass}`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
