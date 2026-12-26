import React from "react";
import { Hero } from "../components/Hero.jsx";
import { SITE_MEDIA } from "../data/media.js";
import { DeviceSequence } from "../components/DeviceSequence.jsx";
import { ApplicationsAccordion } from "../components/ApplicationsAccordion.jsx";
import { FeaturedCarousel } from "../components/FeaturedCarousel.jsx";
import { ProcessStrip } from "../components/ProcessStrip.jsx";
import { BrandTicker, PartNumberTicker } from "../components/HorizontalTicker.jsx";
import { HorizontalScrollShowcase } from "../components/HorizontalScrollShowcase.jsx";
import { Reveal } from "../components/Reveal.jsx";
import { ArrowRightIcon } from "../components/Icons.jsx";

export function HomePage({
  products,
  categories,
  manufacturers,
  categoryCounts,
  onNavigate,
}) {
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c.shortName]));
  const carouselParts = products.filter((p) =>
    [
      "ax-n900",
      "ax-m420",
      "ax-g650",
      "ax-s1200",
      "ax-rf28",
      "ax-op400",
      "ax-lp5x",
      "ax-mr64",
      "ax-ad32",
      "ax-imu6",
    ].includes(p.id)
  );
  const flagship = products.find((p) => p.id === "ax-n900") || products[0];
  const secondary = products.find((p) => p.id === "ax-g650") || products[1];

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <Hero
        productCount={products.length}
        categoryCount={categories.length}
        manufacturerCount={manufacturers.length}
        categories={categories}
        manufacturers={manufacturers}
        onNavigate={onNavigate}
      />

      <BrandTicker categories={categories} manufacturers={manufacturers} />

      {/* Compact Editorial Overview Split */}
      <section id="overview" className="border-b border-line bg-white py-9 md:py-12">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <Reveal variant="left" className="lg:col-span-6">
            <h2 className="m-0 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-[1.16] tracking-[-0.02em] text-navy">
              Browse components, inspect ratings, and draft a quote.
            </h2>
            <p className="mb-0 mt-3 max-w-[52ch] text-[0.94rem] leading-[1.64] text-ink-secondary">
              Filter across compute, power, RF, memory, analog, and MEMS parts. Open any part page
              for full electrical tables, package details, and manufacturer info.
            </p>
            <dl className="m-0 mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
              <div>
                <dt className="text-[0.7rem] text-ink-muted">Parts</dt>
                <dd className="tabular-mono m-0 mt-0.5 text-[1.05rem] font-semibold text-navy">
                  {products.length}
                </dd>
              </div>
              <div>
                <dt className="text-[0.7rem] text-ink-muted">Categories</dt>
                <dd className="tabular-mono m-0 mt-0.5 text-[1.05rem] font-semibold text-navy">
                  {categories.length}
                </dd>
              </div>
              <div>
                <dt className="text-[0.7rem] text-ink-muted">Manufacturers</dt>
                <dd className="tabular-mono m-0 mt-0.5 text-[1.05rem] font-semibold text-navy">
                  {manufacturers.length}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal variant="right" delay={80} className="lg:col-span-6">
            <figure className="m-0 overflow-hidden rounded-xl border border-line bg-navy-deep shadow-[0_10px_28px_rgba(14,49,98,0.08)]">
              <div className="relative aspect-[16/10] max-h-[290px] w-full overflow-hidden">
                <img
                  src={SITE_MEDIA.waferMacro.src}
                  alt={SITE_MEDIA.waferMacro.alt}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-white px-4 py-2.5 text-[0.75rem] text-ink-secondary">
                <span className="font-medium text-navy">{SITE_MEDIA.waferMacro.caption}</span>
                <span className="tabular-mono text-[0.7rem] text-ink-muted">Silicon wafer</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <Reveal variant="up">
        <ApplicationsAccordion
          categories={categories}
          categoryCounts={categoryCounts}
          onNavigate={onNavigate}
        />
      </Reveal>

      <HorizontalScrollShowcase categories={categories} onNavigate={onNavigate} />

      <Reveal variant="zoom">
        <FeaturedCarousel
          products={carouselParts}
          categoryMap={categoryMap}
          onNavigate={onNavigate}
        />
      </Reveal>

      <Reveal variant="up">
        <DeviceSequence featuredProduct={flagship} secondaryProduct={secondary} />
      </Reveal>

      <Reveal variant="up">
        <ProcessStrip />
      </Reveal>

      <PartNumberTicker products={products} onNavigate={onNavigate} />

      {/* Editorial Manufacturer Line Card */}
      <section className="border-b border-line bg-white py-10 md:py-14" aria-labelledby="home-mfr-heading">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
            <div className="max-w-[58ch]">
              <h2
                id="home-mfr-heading"
                className="m-0 font-display text-[clamp(1.65rem,3vw,2.2rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-navy"
              >
                Manufacturers
              </h2>
            </div>
            <a
              href="/manufacturers"
              onClick={(e) => go(e, "/manufacturers")}
              className="inline-flex items-center gap-1.5 text-[0.88rem] font-bold text-brand hover:text-navy hover:underline"
            >
              All profiles <ArrowRightIcon size={14} />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {manufacturers.map((mfr, idx) => (
              <Reveal key={mfr.id} delay={idx * 45}>
                <a
                  href={`/products?manufacturer=${encodeURIComponent(mfr.id)}`}
                  onClick={(e) => go(e, `/products?manufacturer=${encodeURIComponent(mfr.id)}`)}
                  className="card-motion group flex h-full min-w-0 flex-col justify-between rounded-2xl border border-line bg-paper p-7 hover:border-brand hover:bg-white"
                >
                  <div>
                    <span className="tabular-mono text-[0.74rem] font-medium text-gold-text">
                      {mfr.region}
                    </span>
                    <h3 className="m-0 mt-1.5 font-display text-[1.16rem] font-semibold leading-[1.28] text-navy group-hover:text-brand">
                      {mfr.name}
                    </h3>
                    <p className="m-0 mt-2.5 text-[0.86rem] leading-[1.6] text-ink-secondary">
                      {mfr.focus}
                    </p>
                  </div>
                  <span className="tabular-mono mt-6 inline-flex items-center justify-between border-t border-line pt-3.5 text-[0.74rem] font-semibold text-brand-mid">
                    <span>{mfr.processFocus}</span>
                    <ArrowRightIcon size={13} className="arrow-nudge" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Callout */}
      <section className="bg-paper py-10 md:py-12" aria-labelledby="quote-cta-heading">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl border border-line border-l-4 border-l-gold-dark bg-white p-6 sm:p-7">
            <div>
              <h2 id="quote-cta-heading" className="m-0 font-display text-[1.28rem] font-semibold text-navy">
                Need pricing or lead-time estimates?
              </h2>
              <p className="mb-0 mt-1.5 max-w-[56ch] text-[0.9rem] leading-[1.6] text-ink-secondary">
                Enter part numbers and quantities or upload a CSV BOM to generate a formatted quote
                request you can export as TXT, CSV, or JSON.
              </p>
            </div>
            <a
              href="/request-quote"
              onClick={(e) => go(e, "/request-quote")}
              className="btn-soft group inline-flex shrink-0 items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-[0.88rem] font-semibold text-white hover:bg-brand"
            >
              Request Quote <ArrowRightIcon size={14} className="arrow-nudge" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
