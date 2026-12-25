import React, { useEffect, useRef } from "react";
import { getCategoryMedia } from "../data/media.js";
import { ArrowRightIcon } from "./Icons.jsx";

export function HorizontalScrollShowcase({ categories, onNavigate }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) return undefined;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const total = vh + rect.height;
      const raw = (vh - rect.top) / Math.max(1, total);
      const progress = Math.min(1, Math.max(0, raw));

      const maxShift = Math.max(0, track.scrollWidth - (track.parentElement?.clientWidth || 0));
      const x = maxShift * progress;
      track.style.transform = `translate3d(-${x.toFixed(1)}px, 0, 0)`;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      ref={sectionRef}
      className="overflow-x-clip border-b border-line bg-paper py-10 md:py-12"
      aria-labelledby="hscroll-heading"
    >
      <div className="mx-auto mb-6 flex max-w-[1280px] flex-wrap items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div>
          <p className="tabular-mono m-0 mb-1.5 text-[0.74rem] font-medium uppercase tracking-[0.09em] text-gold-text">
            Scroll-Linked Gallery
          </p>
          <h2
            id="hscroll-heading"
            className="m-0 font-display text-[clamp(1.6rem,2.8vw,2.15rem)] font-semibold leading-[1.16] tracking-[-0.022em] text-navy"
          >
            Hardware across every layer
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-[3px] w-28 overflow-hidden rounded-full bg-line sm:w-36" aria-hidden="true">
            <div
              ref={progressRef}
              className="h-full w-full origin-left bg-gradient-to-r from-brand to-gold-dark"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <a
            href="/products"
            onClick={(e) => go(e, "/products")}
            className="inline-flex items-center gap-1 text-[0.84rem] font-semibold text-brand hover:text-navy hover:underline"
          >
            Catalog <ArrowRightIcon size={13} />
          </a>
        </div>
      </div>

      {/* Horizontal gliding track controlled by vertical scroll */}
      <div className="overflow-x-clip px-4 sm:px-6 lg:px-8">
        <div
          ref={trackRef}
          className="flex w-max gap-4 will-change-transform"
        >
          {categories.map((cat, idx) => {
            const media = getCategoryMedia(cat.id);
            const path = `/products?category=${encodeURIComponent(cat.id)}`;
            return (
              <a
                key={cat.id}
                href={path}
                onClick={(e) => go(e, path)}
                className="card-motion group block w-[270px] shrink-0 overflow-hidden rounded-2xl border border-line bg-white sm:w-[320px]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-deep">
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    decoding="async"
                    className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/65 via-transparent to-transparent"
                  />
                  <span className="tabular-mono absolute left-3 top-3 rounded-full border border-white/20 bg-[#071222]/75 px-2.5 py-0.5 text-[0.68rem] font-medium text-gold-dark backdrop-blur-sm">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <h3 className="m-0 truncate font-display text-[1rem] font-semibold text-navy group-hover:text-brand">
                      {cat.shortName}
                    </h3>
                    <span className="tabular-mono block text-[0.72rem] text-ink-muted">
                      {cat.nodeRange}
                    </span>
                  </div>
                  <ArrowRightIcon size={15} className="arrow-nudge shrink-0 text-brand" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
