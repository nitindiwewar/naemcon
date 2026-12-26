import React from "react";
import { Hero } from "../components/Hero.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { CategoryIcon } from "../components/CategoryIcon.jsx";
import { Reveal } from "../components/Reveal.jsx";
import { BROWSE_CATEGORIES, buildCategoryHref } from "../data/categories.js";
import { ArrowRightIcon } from "../components/Icons.jsx";

function getMonogram(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Find Your Component",
    description: "Browse the catalog by category or search directly by part number.",
  },
  {
    step: "02",
    title: "Request a Quote",
    description: "Submit your required part numbers, quantities, and contact details.",
  },
  {
    step: "03",
    title: "Connect With Our Team",
    description: "Our team reviews your inquiry and follows up with next steps.",
  },
];

export function HomePage({ products, categories, manufacturers, onNavigate }) {
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c.shortName]));
  const manufacturerMap = Object.fromEntries(manufacturers.map((m) => [m.id, m]));

  // Distinct sets — no duplicate cards between Recommended & Featured
  const recommendedIds = ["ax-n900", "ax-g650", "ax-rf28", "ax-ad32"];
  const featuredIds = ["ax-m420", "ax-s1200", "ax-lp5x", "ax-imu6"];

  const recommendedProducts = recommendedIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
  const featuredProducts = featuredIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      {/* 2 & 3. Light Studio Hero + Scroll-Driven Chip Expansion Animation */}
      <Hero onNavigate={onNavigate} />

      {/* 4. Recommended Products (accurate label — no invented star ratings) */}
      <section id="recommended" className="border-b border-[#E2E8F0] bg-white py-16 md:py-20" aria-labelledby="recommended-heading">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2
              id="recommended-heading"
              className="m-0 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#0B1929]"
            >
              Recommended Products
            </h2>
            <a
              href="/products"
              onClick={(e) => go(e, "/products")}
              className="group inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#1749AD] hover:text-[#123B8C]"
            >
              <span>View All Products</span>
              <ArrowRightIcon size={14} className="arrow-nudge" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 45} className="h-full">
                <ProductCard
                  product={product}
                  categoryLabel={categoryMap[product.category] || product.category}
                  manufacturer={manufacturerMap[product.manufacturerId]}
                  onNavigate={onNavigate}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Product Categories — All 18 Required Categories */}
      <section
        className="border-b border-[#E2E8F0] bg-[#F7F9FC] py-16 md:py-20"
        aria-labelledby="categories-heading"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#1749AD]">
                Component Catalog
              </p>
              <h2
                id="categories-heading"
                className="m-0 mt-1.5 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#0B1929]"
              >
                Browse Categories
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => go(e, "/products")}
              className="btn-soft inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-4 text-[0.84rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
            >
              <span>View Catalog</span>
              <ArrowRightIcon size={14} />
            </a>
          </Reveal>

          <Reveal delay={60}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {BROWSE_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={buildCategoryHref(cat)}
                onClick={(e) => go(e, buildCategoryHref(cat))}
                className="group flex min-h-[72px] items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1749AD]/45 hover:bg-[#EDF3FA]/60 hover:shadow-[0_6px_18px_rgba(11,25,41,0.05)]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF3FA] text-[#1749AD] transition-colors group-hover:bg-[#1749AD] group-hover:text-white">
                  <CategoryIcon name={cat.iconKey} size={17} />
                </span>
                <span className="text-[0.82rem] font-medium leading-snug text-[#0B1929] group-hover:text-[#1749AD]">
                  {cat.name}
                </span>
              </a>
            ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Featured Products (distinct selection) */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 md:py-20" aria-labelledby="featured-heading">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2
              id="featured-heading"
              className="m-0 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#0B1929]"
            >
              Featured Products
            </h2>
            <a
              href="/products"
              onClick={(e) => go(e, "/products")}
              className="group inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#1749AD] hover:text-[#123B8C]"
            >
              <span>View All Products</span>
              <ArrowRightIcon size={14} className="arrow-nudge" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 45} className="h-full">
                <ProductCard
                  product={product}
                  categoryLabel={categoryMap[product.category] || product.category}
                  manufacturer={manufacturerMap[product.manufacturerId]}
                  onNavigate={onNavigate}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Explore Manufacturers */}
      <section
        className="border-b border-[#E2E8F0] bg-[#EDF3FA]/60 py-16 md:py-20"
        aria-labelledby="manufacturers-heading"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="manufacturers-heading"
                className="m-0 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#0B1929]"
              >
                Explore Manufacturers
              </h2>
              <p className="m-0 mt-2 text-[0.95rem] text-[#475569]">
                Filter catalog components by reference manufacturer profile.
              </p>
            </div>
            <a
              href="/manufacturers"
              onClick={(e) => go(e, "/manufacturers")}
              className="btn-soft inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#CBD8EA] bg-white px-4 text-[0.84rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
            >
              <span>View All Manufacturers</span>
              <ArrowRightIcon size={14} />
            </a>
          </Reveal>

          <Reveal delay={60}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {manufacturers.map((mfr) => (
              <a
                key={mfr.id}
                href={`/products?manufacturer=${encodeURIComponent(mfr.id)}`}
                onClick={(e) =>
                  go(e, `/products?manufacturer=${encodeURIComponent(mfr.id)}`)
                }
                className="group flex items-center gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1749AD]/45 hover:shadow-[0_10px_26px_rgba(11,25,41,0.06)]"
              >
                <span
                  aria-hidden="true"
                  className="tabular-mono flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] text-[0.92rem] font-semibold text-[#0B1929] transition-colors group-hover:border-[#1749AD] group-hover:bg-[#EDF3FA] group-hover:text-[#1749AD]"
                >
                  {getMonogram(mfr.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="m-0 truncate text-[0.96rem] font-semibold text-[#0B1929] group-hover:text-[#1749AD]">
                    {mfr.name}
                  </h3>
                  <p className="m-0 mt-0.5 truncate text-[0.78rem] text-[#64748B]">
                    {mfr.processFocus}
                  </p>
                </div>
                <ArrowRightIcon size={15} className="arrow-nudge shrink-0 text-[#64748B] group-hover:text-[#1749AD]" />
              </a>
            ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. How It Works (clean 3-step row) */}
      <section className="bg-white py-16 md:py-20" aria-labelledby="how-heading">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-[52ch]">
            <h2
              id="how-heading"
              className="m-0 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#0B1929]"
            >
              How It Works
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 70}>
                <div className="h-full rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-6 transition-transform duration-250 hover:-translate-y-0.5">
                  <span className="tabular-mono inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1749AD] text-[0.76rem] font-semibold text-white">
                    {item.step}
                  </span>
                  <h3 className="m-0 mt-4 text-[1.06rem] font-semibold text-[#0B1929]">
                    {item.title}
                  </h3>
                  <p className="m-0 mt-2 text-[0.88rem] leading-[1.6] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
