import React from "react";
import { Hero } from "../components/Hero.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { CategoryStrips } from "../components/CategoryStrips.jsx";
import { ManufacturerMarquee } from "../components/ManufacturerMarquee.jsx";
import { HowItWorks } from "../components/HowItWorks.jsx";
import { Reveal } from "../components/Reveal.jsx";
import { ArrowRightIcon } from "../components/Icons.jsx";

export function HomePage({ products, categories, manufacturers, lineCardBrands, onNavigate }) {
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c.shortName]));
  const manufacturerMap = Object.fromEntries(manufacturers.map((m) => [m.id, m]));

  // Distinct sets — zero duplication between Top Rated & Featured sections
  const topRatedIds = ["ax-n900", "ax-g650", "ax-rf28", "ax-ad32"];
  const defaultFeaturedIds = ["ax-m420", "ax-s1200", "ax-lp5x", "ax-imu6"];

  const topRatedProducts = topRatedIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
  const topRatedSet = new Set(topRatedProducts.map((p) => p.id));

  if (topRatedProducts.length < 4) {
    for (const p of products) {
      if (topRatedProducts.length >= 4) break;
      if (!topRatedSet.has(p.id)) {
        topRatedProducts.push(p);
        topRatedSet.add(p.id);
      }
    }
  }

  // Prefer newly added featured items, then curated defaults, then remaining SKUs
  const defaultSet = new Set([...topRatedIds, ...defaultFeaturedIds]);
  const newlyFeatured = products.filter(
    (p) => p.featured && !defaultSet.has(p.id) && !topRatedSet.has(p.id)
  );
  const featuredProducts = [];
  const usedIds = new Set(topRatedSet);
  for (const candidate of [
    ...newlyFeatured,
    ...defaultFeaturedIds.map((id) => products.find((p) => p.id === id)),
    ...products.filter((p) => p.featured),
    ...products,
  ]) {
    if (featuredProducts.length >= 4) break;
    if (candidate && !usedIds.has(candidate.id)) {
      featuredProducts.push(candidate);
      usedIds.add(candidate.id);
    }
  }

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      {/* 1. Hero Section — Scroll-driven 3D exploded view with technical annotations */}
      <Hero onNavigate={onNavigate} />

      {/* 2. Top Rated Products (curated selection; no fabricated star ratings/reviews) */}
      <section
        id="top-rated"
        className="border-b border-[#E2E8F0] bg-white py-16 md:py-24"
        aria-labelledby="top-rated-heading"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
                Curated Selection
              </p>
              <h2
                id="top-rated-heading"
                className="m-0 mt-1.5 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1929]"
              >
                Top Rated Products
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => go(e, "/products")}
              className="group inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#1749AD] hover:text-[#123B8C]"
            >
              <span>View All Products</span>
              <ArrowRightIcon size={14} className="arrow-nudge" />
            </a>
          </Reveal>

          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
            {topRatedProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 50} className="h-full">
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

      {/* 3. Browse Categories — Expandable interactive vertical image strips */}
      <CategoryStrips
        categories={categories}
        products={products}
        onNavigate={onNavigate}
      />

      {/* 4. Featured Products (same image-first design system, distinct SKUs) */}
      <section
        id="featured"
        className="border-b border-[#E2E8F0] bg-white py-16 md:py-24"
        aria-labelledby="featured-heading"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
                Catalog Highlights
              </p>
              <h2
                id="featured-heading"
                className="m-0 mt-1.5 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1929]"
              >
                Featured Products
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => go(e, "/products")}
              className="group inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#1749AD] hover:text-[#123B8C]"
            >
              <span>View All Products</span>
              <ArrowRightIcon size={14} className="arrow-nudge" />
            </a>
          </Reveal>

          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 50} className="h-full">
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

      {/* 5. Explore Manufacturers — Seamless animated horizontal logo marquee */}
      <ManufacturerMarquee
        brands={lineCardBrands}
        onNavigate={onNavigate}
      />

      {/* 6. How It Works — Connected 3-step editorial process */}
      <HowItWorks />
    </>
  );
}
