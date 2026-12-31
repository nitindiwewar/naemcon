import React, { useEffect, useMemo, useRef, useState } from "react";
import { getCategoryMedia } from "../data/media.js";
import { ArrowRightIcon } from "./Icons.jsx";

const HEADER_OFFSET = 68;
const MOBILE_QUERY = "(max-width: 1023px)";

export function CategoryStrips({ categories, products = [], onNavigate }) {
  const orderedCategories = useMemo(() => {
    if (!Array.isArray(categories) || categories.length === 0) return [];
    const withCounts = [...categories]
      .map((cat) => ({
        ...cat,
        _cnt:
          typeof cat.count === "number"
            ? cat.count
            : products.filter((p) => p.category === cat.id).length,
      }))
      .sort((a, b) => b._cnt - a._cnt);
    return withCounts.slice(0, 5);
  }, [categories, products]);

  const [activeId, setActiveId] = useState(orderedCategories[0]?.id || "");
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const activeIdRef = useRef(activeId);
  const isMobileRef = useRef(false);
  const manualScrollYRef = useRef(null);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  // Mobile/tablet (<1024px): auto-expand categories sequentially as user scrolls through the sticky runway
  useEffect(() => {
    if (typeof window === "undefined" || orderedCategories.length === 0) return;

    const mql = window.matchMedia(MOBILE_QUERY);
    let rafId = 0;

    const syncFromScroll = () => {
      rafId = 0;
      if (!isMobileRef.current) return;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      // Respect a recent tap until the user actually scrolls again
      if (manualScrollYRef.current !== null) {
        if (Math.abs(window.scrollY - manualScrollYRef.current) < 18) return;
        manualScrollYRef.current = null;
      }

      const travel = track.offsetHeight - stage.offsetHeight;
      if (travel <= 0) return;

      const rect = track.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (HEADER_OFFSET - rect.top) / travel));
      const nextIdx = Math.min(
        orderedCategories.length - 1,
        Math.floor(progress * orderedCategories.length)
      );
      const nextId = orderedCategories[nextIdx]?.id;
      if (nextId && nextId !== activeIdRef.current) {
        activeIdRef.current = nextId;
        setActiveId(nextId);
      }
    };

    const onScroll = () => {
      if (!isMobileRef.current || rafId) return;
      rafId = window.requestAnimationFrame(syncFromScroll);
    };

    const applyMode = () => {
      isMobileRef.current = mql.matches;
      manualScrollYRef.current = null;
      if (mql.matches) {
        syncFromScroll();
      }
    };

    applyMode();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    mql.addEventListener("change", applyMode);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mql.removeEventListener("change", applyMode);
    };
  }, [orderedCategories]);

  const counts = {};
  products.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });

  const handleStripClick = (e, catId, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();

    // On mobile/tablet (<1024px), never navigate away on category strip click — only expand in place
    if (isMobileRef.current || window.matchMedia(MOBILE_QUERY).matches) {
      if (catId !== activeId) {
        manualScrollYRef.current = window.scrollY;
        setActiveId(catId);
      }
      return;
    }

    // Desktop: first click/hover expands, clicking an expanded strip navigates
    if (catId !== activeId) {
      setActiveId(catId);
      return;
    }
    onNavigate(href);
  };

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      className="border-b border-[#E2E8F0] bg-[#F7F9FC] lg:py-24"
      aria-labelledby="categories-heading"
    >
      <div ref={trackRef} className="category-scroll-track">
        <div
          ref={stageRef}
          className="category-scroll-stage py-6 sm:py-8 lg:py-0"
        >
          <div className="mx-auto flex h-full w-full max-w-[1360px] flex-col px-4 sm:px-6 lg:block lg:h-auto lg:px-8">
            <div className="mb-5 flex shrink-0 flex-wrap items-end justify-between gap-x-4 gap-y-2 sm:mb-7 lg:mb-9">
              <div>
                <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
                  Component Catalog
                </p>
                <h2
                  id="categories-heading"
                  className="m-0 mt-1.5 text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1929]"
                >
                  Browse Categories
                </h2>
              </div>

              <a
                href="/products"
                onClick={(e) => go(e, "/products")}
                className="group inline-flex items-center gap-1.5 text-[0.86rem] font-medium text-[#1749AD] hover:text-[#123B8C] sm:text-[0.88rem]"
              >
                <span>View All Categories</span>
                <ArrowRightIcon size={14} className="arrow-nudge" />
              </a>
            </div>

            {/* Vertical scroll-driven expanding strips on mobile/tablet; horizontal hover strips on lg+ */}
            <div
              className="flex min-h-0 flex-1 flex-col gap-2.5 lg:h-[460px] lg:flex-none lg:flex-row lg:gap-3"
              role="list"
              aria-label="Primary semiconductor categories"
            >
              {orderedCategories.map((cat, idx) => {
                const media = getCategoryMedia(cat.id);
                const href = `/products?category=${encodeURIComponent(cat.id)}`;
                const isExpanded = cat.id === activeId;
                const num = String(idx + 1).padStart(2, "0");
                const count = counts[cat.id] || 0;

                return (
                  <a
                    key={cat.id}
                    role="listitem"
                    href={href}
                    data-active={isExpanded ? "true" : "false"}
                    onMouseEnter={() => {
                      if (!isMobileRef.current) setActiveId(cat.id);
                    }}
                    onFocus={() => {
                      if (!isMobileRef.current) setActiveId(cat.id);
                    }}
                    onClick={(e) => handleStripClick(e, cat.id, href)}
                    aria-expanded={isExpanded}
                    className="category-strip group relative flex overflow-hidden rounded-2xl bg-[#0B1929] outline-offset-4"
                  >
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isExpanded ? "scale-[1.06]" : "scale-100"
                      }`}
                    />

                    {/* Restrained dark gradient overlay for consistent text readability */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                        isExpanded
                          ? "bg-gradient-to-t from-[#071222]/92 via-[#071222]/42 to-[#071222]/15"
                          : "bg-gradient-to-r from-[#071222]/88 via-[#071222]/55 to-[#071222]/32 lg:bg-gradient-to-t lg:from-[#071222]/90 lg:via-[#071222]/48 lg:to-[#071222]/30"
                      }`}
                    />

                    {/* Top index + part count */}
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 items-center justify-between p-4 lg:flex lg:p-5 ${
                        isExpanded ? "flex" : "hidden lg:flex"
                      }`}
                    >
                      <span className="tabular-mono text-[0.72rem] font-medium tracking-[0.12em] text-white/85">
                        {num}
                      </span>
                      {isExpanded && count > 0 && (
                        <span className="tabular-mono rounded-full bg-white/15 px-2.5 py-0.5 text-[0.68rem] font-medium text-white backdrop-blur-xs">
                          {count} {count === 1 ? "part" : "parts"}
                        </span>
                      )}
                    </div>

                    {/* Strip content: compact row when collapsed on mobile, full card when expanded, vertical column on lg+ */}
                    <div
                      className={`relative flex w-full text-white ${
                        isExpanded
                          ? "mt-auto flex-col justify-end p-4 sm:p-5"
                          : "flex-row items-center justify-between px-4 sm:px-5 lg:mt-auto lg:flex-col lg:items-start lg:justify-end lg:p-5"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3 lg:block">
                        {!isExpanded && (
                          <span className="tabular-mono shrink-0 text-[0.7rem] font-medium text-white/75 lg:hidden">
                            {num}
                          </span>
                        )}
                        <h3
                          className={`m-0 font-semibold leading-snug tracking-[-0.015em] text-white ${
                            isExpanded
                              ? "text-[1.14rem] sm:text-[1.18rem] lg:text-[1.22rem]"
                              : "truncate text-[0.98rem] sm:text-[1rem] lg:whitespace-normal lg:text-[1.1rem]"
                          }`}
                        >
                          {isExpanded ? cat.name : cat.shortName}
                        </h3>
                      </div>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isExpanded
                            ? "grid-rows-[1fr] opacity-100"
                            : "hidden lg:grid lg:grid-rows-[0fr] lg:opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="m-0 mt-1.5 max-w-[36ch] text-[0.82rem] leading-[1.46] text-white/80 sm:text-[0.84rem] lg:mt-2 lg:text-[0.86rem] lg:leading-[1.52]">
                            {cat.tagline}
                          </p>
                          <span className="mt-3.5 hidden items-center gap-1.5 text-[0.82rem] font-medium text-white lg:inline-flex">
                            <span className="border-b border-white/50 pb-0.5">
                              Explore Category
                            </span>
                            <ArrowRightIcon size={14} className="arrow-nudge" />
                          </span>
                        </div>
                      </div>

                      {!isExpanded && (
                        <span className="inline-flex shrink-0 items-center text-white/80 transition-transform duration-300 group-hover:translate-x-0.5 lg:mt-2.5">
                          <ArrowRightIcon
                            size={15}
                            className="rotate-90 lg:rotate-0"
                          />
                        </span>
                      )}
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
