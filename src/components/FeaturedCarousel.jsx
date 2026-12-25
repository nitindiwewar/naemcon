import React, { useState, useEffect, useCallback, useRef } from "react";
import { getProductMedia } from "../data/media.js";
import { ArrowRightIcon } from "./Icons.jsx";

const AUTOPLAY_MS = 4000;

export function FeaturedCarousel({ products, categoryMap = {}, onNavigate }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("next");
  const [focusPaused, setFocusPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const touchStartX = useRef(null);
  const videoRef = useRef(null);

  const count = products.length;
  const paused = focusPaused || manualPaused;

  const goTo = useCallback(
    (next, dir = "next") => {
      if (count === 0) return;
      setDirection(dir);
      setIndex(((next % count) + count) % count);
    },
    [count]
  );

  const nextSlide = useCallback(() => goTo(index + 1, "next"), [goTo, index]);
  const prevSlide = useCallback(() => goTo(index - 1, "prev"), [goTo, index]);

  useEffect(() => {
    if (paused || count <= 1) return undefined;
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) return undefined;
    const timer = window.setInterval(() => {
      setDirection("next");
      setIndex((prev) => (prev + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, count, index]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (paused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [paused, index]);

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
      className="overflow-x-clip bg-navy-deep py-8 text-white md:py-10"
      aria-roledescription="carousel"
      aria-label="Featured parts carousel"
      tabIndex={0}
      onFocus={() => setFocusPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusPaused(false);
      }}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="mx-auto max-w-[1080px] px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="tabular-mono m-0 mb-2 text-[0.75rem] font-medium uppercase tracking-[0.09em] text-gold-dark">
              Semiconductors &amp; ICs
            </p>
            <h2 className="m-0 font-display text-[clamp(1.55rem,2.7vw,2.1rem)] font-semibold leading-[1.14] tracking-[-0.022em] text-white">
              Auto-scrolling IC showcase
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="tabular-mono mr-1.5 text-[0.76rem] font-medium text-[#f1f5fa]">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setManualPaused((p) => !p)}
              aria-label={manualPaused ? "Resume auto-scrolling" : "Pause auto-scrolling"}
              title={manualPaused ? "Play" : "Pause"}
              className="btn-soft inline-flex h-9 items-center justify-center rounded-full border border-white/20 bg-white/5 px-3 text-[0.72rem] font-semibold text-white hover:border-gold-dark hover:bg-gold-dark hover:text-navy-deep"
            >
              {manualPaused ? "Play" : "Pause"}
            </button>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous featured part"
              className="btn-soft inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-gold-dark hover:bg-gold-dark hover:text-navy-deep"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next featured part"
              className="btn-soft inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-gold-dark hover:bg-gold-dark hover:text-navy-deep"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Centered card with dimmed side preview cards on lg+ */}
        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[0.68fr_1.3fr_0.68fr]">
          {/* Previous dimmed card */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label={`Show previous part ${prevPart.partNumber}`}
            className="hidden overflow-hidden rounded-2xl border border-white/10 bg-navy p-3 text-left opacity-45 transition-all duration-300 hover:opacity-75 lg:block lg:scale-[0.92]"
          >
            <div className="mb-2 aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy-deep">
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
            className={`${
              direction === "prev" ? "animate-slide-in-left" : "animate-slide-in-right"
            } overflow-hidden rounded-2xl border border-gold-dark/50 bg-white text-ink shadow-[0_24px_60px_rgba(0,0,0,0.35)]`}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-navy-deep">
              <video
                ref={videoRef}
                key={`carousel-video-${index}`}
                src="/microprocessor-emerging.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Microprocessor emerging and rotating in a semiconductor showcase"
                className="block h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/55 via-transparent to-transparent"
              />
              <span className="tabular-mono pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/20 bg-[#071222]/75 px-2.5 py-0.5 text-[0.66rem] text-[#d8e6f5] backdrop-blur-sm">
                Microprocessor motion
              </span>
            </div>

            <div className="p-4 sm:p-5">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <span className="tabular-mono text-[0.8rem] font-bold text-brand">
                  {current.partNumber}
                </span>
                {categoryMap[current.category] && (
                  <span className="rounded-full border border-gold-border bg-gold-wash px-2.5 py-0.5 text-[0.68rem] font-semibold text-gold-text">
                    {categoryMap[current.category]}
                  </span>
                )}
              </div>

              <h3 className="m-0 mb-4 mt-1 font-display text-[1.2rem] font-semibold leading-[1.24] text-navy sm:text-[1.34rem]">
                {current.name}
              </h3>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <a
                  href={`/products/${encodeURIComponent(current.id)}`}
                  onClick={(e) => go(e, `/products/${encodeURIComponent(current.id)}`)}
                  className="btn-motion group inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-[0.8rem] font-semibold text-white hover:bg-brand"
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
            className="hidden overflow-hidden rounded-2xl border border-white/10 bg-navy p-3 text-left opacity-45 transition-all duration-300 hover:opacity-75 lg:block lg:scale-[0.92]"
          >
            <div className="mb-2 aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy-deep">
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
          className="mt-6 flex items-center justify-center gap-2"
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
              onClick={() => goTo(dotIdx, dotIdx < index ? "prev" : "next")}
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
