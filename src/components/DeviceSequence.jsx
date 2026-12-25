import React, { useState, useEffect, useRef } from "react";
import { SITE_MEDIA } from "../data/media.js";

export function DeviceSequence({ featuredProduct, secondaryProduct }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef([]);

  const frames = [
    {
      num: "01",
      label: "Silicon & Package",
      title: "Clear silicon and package views before board layout",
      body: "High-resolution macro photography pairs with package outlines, mounting types, and grade labels so engineers can screen device families quickly.",
      visual: "hero",
    },
    {
      num: "02",
      label: "Device Specifications",
      title: "Key electrical ratings alongside vendor context",
      body: "Review operating temperature, voltage envelope, switching speed, and manufacturer process focus on a single structured part page.",
      visual: "chip",
    },
    {
      num: "03",
      label: "Local Quote Drafting",
      title: "From part lookup to structured RFQ summary",
      body: "Move directly from any part page to the Request Quote form with that part pre-selected, validate quantities, and export a TXT or JSON draft.",
      visual: "rfq",
    },
  ];

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step-index"));
            if (Number.isFinite(idx)) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0.15 }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const renderVisual = (kind) => {
    if (kind === "hero") {
      return (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-deep">
          <img
            src={SITE_MEDIA.heroDie.src}
            alt={SITE_MEDIA.heroDie.alt}
            loading="lazy"
            decoding="async"
            className="block h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/65 via-transparent to-transparent"
          />
          <span className="tabular-mono pointer-events-none absolute bottom-3 left-4 rounded-full border border-white/20 bg-[#071222]/75 px-3 py-1 text-[0.68rem] text-[#d8e6f5] backdrop-blur-sm">
            {SITE_MEDIA.heroDie.caption}
          </span>
        </div>
      );
    }
    if (kind === "chip" && secondaryProduct) {
      return (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-deep">
          <img
            src={SITE_MEDIA.packageBga.src}
            alt={SITE_MEDIA.packageBga.alt}
            loading="lazy"
            decoding="async"
            className="block h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/80 via-transparent to-transparent"
          />
          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 text-[0.74rem]">
            <span className="tabular-mono rounded-full border border-white/20 bg-[#071222]/80 px-3 py-1 font-semibold text-white backdrop-blur-sm">
              {secondaryProduct.partNumber}
            </span>
            <span className="tabular-mono rounded-full border border-gold-dark/50 bg-[#071222]/80 px-3 py-1 font-medium text-gold-dark backdrop-blur-sm">
              {secondaryProduct.grade} · Ref. photo
            </span>
          </div>
        </div>
      );
    }
    return (
      <div className="p-6 sm:p-8">
        <div className="rounded-xl border border-line border-t-2 border-t-gold-dark bg-white p-5">
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-line pb-2.5">
            <span className="tabular-mono text-[0.74rem] font-bold text-navy">
              RFQ-20261225-XXXX
            </span>
            <span className="rounded-full bg-gold-wash px-2.5 py-0.5 text-[0.66rem] font-bold text-gold-text">
              Local Draft
            </span>
          </div>
          <div className="space-y-2 text-[0.8rem]">
            {featuredProduct && (
              <div className="flex flex-wrap justify-between gap-2 rounded-lg bg-paper px-3 py-2">
                <span className="tabular-mono font-bold text-brand">
                  {featuredProduct.partNumber}
                </span>
                <span className="tabular-mono text-navy">Qty: 100</span>
              </div>
            )}
            {secondaryProduct && (
              <div className="flex flex-wrap justify-between gap-2 rounded-lg bg-paper px-3 py-2">
                <span className="tabular-mono font-bold text-brand">
                  {secondaryProduct.partNumber}
                </span>
                <span className="tabular-mono text-navy">Qty: 250</span>
              </div>
            )}
          </div>
          <p className="mb-0 mt-3 text-[0.74rem] text-ink-muted">
            Validated locally · Exportable as TXT or JSON
          </p>
        </div>
      </div>
    );
  };

  return (
    <section id="sequence" className="border-b border-line bg-paper py-10 md:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-7 max-w-[60ch]">
          <p className="tabular-mono m-0 mb-2 text-[0.75rem] font-medium uppercase tracking-[0.09em] text-gold-text">
            Device Overview
          </p>
          <h2 className="m-0 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.14] tracking-[-0.022em] text-navy">
            From package geometry to structured quote draft
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Scroll-tracked editorial text steps */}
          <div className="space-y-4 lg:col-span-5 lg:space-y-6">
            {frames.map((frame, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={frame.num}
                  type="button"
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-step-index={idx}
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`block w-full rounded-2xl border p-6 text-left transition-all lg:min-h-[180px] ${
                    isActive
                      ? "border-brand bg-white shadow-[0_8px_24px_rgba(12,31,58,0.07)]"
                      : "border-line bg-white/60 hover:border-brand/50 hover:bg-white"
                  }`}
                >
                  <div className="mb-2 flex items-center gap-2.5">
                    <span
                      className={`tabular-mono inline-flex h-6 w-6 items-center justify-center rounded-full text-[0.68rem] font-bold ${
                        isActive ? "bg-gold-dark text-navy-deep" : "bg-well text-ink-muted"
                      }`}
                    >
                      {frame.num}
                    </span>
                    <span className="text-[0.76rem] font-medium uppercase tracking-[0.07em] text-brand-mid">
                      {frame.label}
                    </span>
                  </div>
                  <h3 className="m-0 mb-2 font-display text-[1.16rem] font-semibold leading-[1.28] text-navy">
                    {frame.title}
                  </h3>
                  <p className="m-0 text-[0.88rem] leading-[1.6] text-ink-secondary">
                    {frame.body}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Sticky visual stage */}
          <div className="lg:sticky lg:top-[92px] lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-line bg-well">
              <div className="flex items-center justify-between border-b border-line bg-white px-5 py-3">
                <span className="tabular-mono text-[0.74rem] font-bold text-navy">
                  {frames[activeIndex].num} · {frames[activeIndex].label}
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {frames.map((f, i) => (
                    <span
                      key={f.num}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === activeIndex ? "w-5 bg-gold-dark" : "w-1.5 bg-line-strong"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div key={activeIndex} className="animate-panel-in min-h-[280px] sm:min-h-[340px]">
                {renderVisual(frames[activeIndex].visual)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
