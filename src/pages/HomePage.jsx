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
            <div className="animate-rule-draw gold-rule-gradient mb-3.5 h-[2px] w-12 rounded-full" aria-hidden="true" />
            <h2 className="m-0 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.15] tracking-[-0.022em] text-navy">
              A calm, technical catalog built for clear component selection.
            </h2>
            <p className="mb-0 mt-3 max-w-[52ch] text-[0.94rem] leading-[1.64] text-ink-secondary">
              Compare device families, inspect electrical ratings and package outlines, review
              manufacturer details, and prepare structured quote drafts without checkout clutter.
            </p>
            <dl className="m-0 mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
              <div>
                <dt className="text-[0.7rem] text-ink-muted">Catalog Parts</dt>
                <dd className="tabular-mono m-0 mt-0.5 text-[1.05rem] font-semibold text-navy">
                  {products.length}
                </dd>
              </div>
              <div>
                <dt className="text-[0.7rem] text-ink-muted">Device Families</dt>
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
            <figure className="m-0 overflow-hidden rounded-2xl border border-line bg-navy-deep shadow-[0_14px_34px_rgba(12,31,58,0.1)]">
              <div className="relative aspect-[16/10] max-h-[290px] w-full overflow-hidden">
                <img
                  src={SITE_MEDIA.waferMacro.src}
                  alt={SITE_MEDIA.waferMacro.alt}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/50 via-transparent to-transparent"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-white px-4 py-2.5 text-[0.75rem] text-ink-secondary">
                <span className="font-medium text-navy">{SITE_MEDIA.waferMacro.caption}</span>
                <span className="tabular-mono text-[0.7rem] text-gold-text">Ref. silicon</span>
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
              <div className="gold-rule-gradient mb-3 h-[2px] w-12 rounded-full" aria-hidden="true" />
              <h2
                id="home-mfr-heading"
                className="m-0 font-display text-[clamp(1.75rem,3.2vw,2.45rem)] font-semibold leading-[1.14] tracking-[-0.022em] text-navy"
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

      {/* Quiet Reviews Status + Quote Callout */}
      <section className="bg-paper py-10 md:py-12" aria-labelledby="reviews-heading">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal variant="left" className="rounded-2xl border border-dashed border-line-strong bg-white p-7 lg:col-span-5">
            <div className="mb-3 h-[1.5px] w-8 bg-line-strong" aria-hidden="true" />
            <h2 id="reviews-heading" className="m-0 font-display text-[1.24rem] font-semibold text-navy">
              Product Reviews
            </h2>
            <p className="mb-0 mt-2.5 text-[0.9rem] leading-[1.62] text-ink-secondary">
              No verified customer reviews have been submitted for these reference parts yet.
            </p>
          </Reveal>
          <Reveal variant="right" delay={80} className="flex flex-col justify-between rounded-2xl border border-line border-t-2 border-t-gold-dark bg-white p-7 lg:col-span-7">
            <div>
              <h2 className="m-0 font-display text-[1.24rem] font-semibold text-navy">
                Need pricing or lead-time planning?
              </h2>
              <p className="mb-5 mt-2 max-w-[54ch] text-[0.9rem] leading-[1.62] text-ink-secondary">
                Specify part numbers and quantities in the Request Quote form to generate a
                validated local summary ready for TXT or JSON export.
              </p>
            </div>
            <div>
              <a
                href="/request-quote"
                onClick={(e) => go(e, "/request-quote")}
                className="btn-motion group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-[0.88rem] font-semibold text-white hover:bg-brand"
              >
                Open Quote Form <ArrowRightIcon size={14} className="arrow-nudge" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
