import React from "react";
import { getCategoryMedia, SITE_MEDIA } from "../data/media.js";
import { ArrowRightIcon } from "./Icons.jsx";

export function HorizontalScrollShowcase({ categories, onNavigate }) {
  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  // Combine semiconductor & IC families with macro wafer/die/package plates for a rich auto-scroll loop
  const cards = [
    ...categories.map((cat, idx) => ({
      key: cat.id,
      num: String(idx + 1).padStart(2, "0"),
      title: cat.shortName,
      sub: cat.nodeRange,
      image: getCategoryMedia(cat.id),
      href: `/products?category=${encodeURIComponent(cat.id)}`,
    })),
    {
      key: "wafer-plate",
      num: "07",
      title: "Silicon Wafers",
      sub: "Die-Array Lithography",
      image: SITE_MEDIA.waferMacro,
      href: "/products",
    },
    {
      key: "bga-plate",
      num: "08",
      title: "BGA & Wire-Bond ICs",
      sub: "SMD & Through-Hole",
      image: SITE_MEDIA.packageBga,
      href: "/products",
    },
    {
      key: "mem-plate",
      num: "09",
      title: "Memory Modules",
      sub: "High-Speed DRAM",
      image: SITE_MEDIA.memoryModule,
      href: "/products?category=memory",
    },
    {
      key: "die-plate",
      num: "10",
      title: "Processor Dies",
      sub: "Compute & Edge AI",
      image: SITE_MEDIA.heroDie,
      href: "/products?category=mcu-soc",
    },
  ];

  const renderTrack = (suffix) => (
    <div className="flex shrink-0 gap-4 pr-4" aria-hidden={suffix === "b"}>
      {cards.map((card) => (
        <a
          key={`${suffix}-${card.key}`}
          href={card.href}
          tabIndex={suffix === "b" ? -1 : 0}
          onClick={(e) => go(e, card.href)}
          className="card-motion group block w-[260px] shrink-0 overflow-hidden rounded-2xl border border-line bg-white sm:w-[300px]"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-deep">
            <img
              src={card.image.src}
              alt={card.image.alt}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/65 via-transparent to-transparent"
            />
            <span className="tabular-mono absolute left-3 top-3 rounded-full border border-white/20 bg-[#071222]/75 px-2.5 py-0.5 text-[0.68rem] font-medium text-gold-dark backdrop-blur-sm">
              {card.num}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <h3 className="m-0 truncate font-display text-[1rem] font-semibold text-navy group-hover:text-brand">
                {card.title}
              </h3>
              <span className="tabular-mono block text-[0.72rem] text-ink-muted">
                {card.sub}
              </span>
            </div>
            <ArrowRightIcon size={15} className="arrow-nudge shrink-0 text-brand" />
          </div>
        </a>
      ))}
    </div>
  );

  return (
    <section
      className="marquee-viewport overflow-x-clip border-b border-line bg-paper py-10 md:py-12"
      aria-labelledby="hscroll-heading"
    >
      <div className="mx-auto mb-6 flex max-w-[1280px] flex-wrap items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div>
          <p className="tabular-mono m-0 mb-1.5 text-[0.74rem] font-medium uppercase tracking-[0.09em] text-gold-text">
            Semiconductors &amp; ICs
          </p>
          <h2
            id="hscroll-heading"
            className="m-0 font-display text-[clamp(1.6rem,2.8vw,2.15rem)] font-semibold leading-[1.16] tracking-[-0.022em] text-navy"
          >
            Hardware across every layer
          </h2>
        </div>

        <a
          href="/products"
          onClick={(e) => go(e, "/products")}
          className="inline-flex items-center gap-1 text-[0.84rem] font-semibold text-brand hover:text-navy hover:underline"
        >
          View All Parts <ArrowRightIcon size={13} />
        </a>
      </div>

      {/* Continuous auto-scrolling semiconductor & IC track (pauses on hover/focus) */}
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee-left" style={{ animationDuration: "46s" }}>
          {renderTrack("a")}
          {renderTrack("b")}
        </div>
      </div>
    </section>
  );
}
