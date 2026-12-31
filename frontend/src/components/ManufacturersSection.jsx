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
            className="grid grid-cols-1 border-t border-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-3"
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
                className="group flex w-full min-w-0 flex-col items-center justify-center border-b border-[#E2E8F0] bg-white px-5 py-7 text-center transition-colors duration-200 hover:bg-[#F7F9FC] sm:px-7 sm:py-8"
              >
                <div className="flex h-11 w-full items-center justify-center">
                  <img
                    src={brand.logoSrc}
                    alt={brand.name}
                    loading="lazy"
                    decoding="async"
                    className={`block w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.06] ${brand.gridClass}`}
                  />
                </div>
                {brand.description && (
                  <p className="m-0 mt-3.5 line-clamp-2 max-w-[38ch] text-[0.82rem] leading-[1.5] text-[#64748B]">
                    {brand.description}
                  </p>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
