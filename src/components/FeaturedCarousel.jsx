import React, { useState, useEffect, useCallback, useRef } from "react";
import { getProductMedia } from "../data/media.js";
import { ArrowRightIcon } from "./Icons.jsx";

const AUTOPLAY_MS = 6000;

export function FeaturedCarousel({ products, onNavigate }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const count = products.length;

  const goTo = useCallback(
    (next) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
    },
    [count]
  );

  const nextSlide = useCallback(() => goTo(index + 1), [goTo, index]);
  const prevSlide = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (paused || count <= 1) return undefined;
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) return undefined;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, count, index]);

  if (count === 0) return null;

  const prevIdx = (index - 1 + count) % count;
  const nextIdx = (index + 1) % count;
  const current = products[index];
  const prevPart = products[prevIdx];
  const nextPart = products[nextIdx];

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section
      className="overflow-x-clip bg-navy-deep py-10 text-white md:py-14"
      aria-roledescription="carousel"
      aria-label="Featured parts carousel"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="tabular-mono m-0 mb-2 text-[0.75rem] font-medium uppercase tracking-[0.09em] text-gold-dark">
              Featured Parts
            </p>
            <h2 className="m-0 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.14] tracking-[-0.022em] text-white">
              Representative components
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous featured part"
              className="btn-soft inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-gold-dark hover:bg-gold-dark hover:text-navy-deep"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next featured part"
              className="btn-soft inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-gold-dark hover:bg-gold-dark hover:text-navy-deep"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Centered card with dimmed side preview cards on lg+ */}
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[0.7fr_1.4fr_0.7fr]">
          {/* Previous dimmed card */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label={`Show previous part ${prevPart.partNumber}`}
            className="hidden overflow-hidden rounded-2xl border border-white/10 bg-navy p-4 text-left opacity-45 transition-all duration-300 hover:opacity-75 lg:block lg:scale-[0.94]"
          >
            <div className="mb-3 aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy-deep">
              <img
                src={getProductMedia(prevPart).src}
                alt={getProductMedia(prevPart).alt}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover object-center"
              />
            </div>
            <span className="tabular-mono text-[0.72rem] font-bold text-gold-dark">
              {prevPart.partNumber}
            </span>
            <p className="m-0 mt-0.5 truncate text-[0.9rem] font-semibold text-white">
              {prevPart.name}
            </p>
          </button>

          {/* Active centered card */}
          <article
            key={current.id}
            className="animate-panel-in overflow-hidden rounded-2xl border border-gold-dark/50 bg-white text-ink shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-navy-deep">
              <img
                src={getProductMedia(current).src}
                alt={getProductMedia(current).alt}
                decoding="async"
                className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/55 via-transparent to-transparent"
              />
              <span className="tabular-mono pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/20 bg-[#071222]/75 px-2.5 py-0.5 text-[0.66rem] text-[#d8e6f5] backdrop-blur-sm">
                Representative photo
              </span>
            </div>

            <div className="p-5 sm:p-7">
              <span className="tabular-mono text-[0.8rem] font-bold text-brand">
                {current.partNumber}
              </span>

              <h3 className="m-0 mb-5 mt-1 font-display text-[1.35rem] font-semibold leading-[1.24] text-navy sm:text-[1.48rem]">
                {current.name}
              </h3>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <a
                  href={`/products/${encodeURIComponent(current.id)}`}
                  onClick={(e) => go(e, `/products/${encodeURIComponent(current.id)}`)}
                  className="btn-motion group inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[0.84rem] font-semibold text-white hover:bg-brand"
                >
                  View Details <ArrowRightIcon size={14} className="arrow-nudge" />
                </a>
                <a
                  href={`/request-quote?part=${encodeURIComponent(current.id)}`}
                  onClick={(e) => go(e, `/request-quote?part=${encodeURIComponent(current.id)}`)}
                  className="text-[0.84rem] font-bold text-gold-text hover:text-navy hover:underline"
                >
                  Request Quote →
                </a>
              </div>
            </div>

            <div className="h-[3px] w-full bg-line">
              <div
                key={`${index}-${paused ? "p" : "r"}`}
                className={`h-full bg-gold-dark ${paused ? "w-0" : "animate-carousel-progress"}`}
              />
            </div>
          </article>

          {/* Next dimmed card */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label={`Show next part ${nextPart.partNumber}`}
            className="hidden overflow-hidden rounded-2xl border border-white/10 bg-navy p-4 text-left opacity-45 transition-all duration-300 hover:opacity-75 lg:block lg:scale-[0.94]"
          >
            <div className="mb-3 aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy-deep">
              <img
                src={getProductMedia(nextPart).src}
                alt={getProductMedia(nextPart).alt}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover object-center"
              />
            </div>
            <span className="tabular-mono text-[0.72rem] font-bold text-gold-dark">
              {nextPart.partNumber}
            </span>
            <p className="m-0 mt-0.5 truncate text-[0.9rem] font-semibold text-white">
              {nextPart.name}
            </p>
          </button>
        </div>

        {/* Dot indicators */}
        <div
          className="mt-8 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Choose featured part"
        >
          {products.map((p, dotIdx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={dotIdx === index}
              aria-label={`Show ${p.partNumber}`}
              onClick={() => goTo(dotIdx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                dotIdx === index
                  ? "w-7 bg-gold-dark"
                  : "w-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
