import React, { useState, useEffect, useRef } from "react";
import { ArrowRightIcon, SearchIcon } from "./Icons.jsx";
import { ExplodedChip } from "./ExplodedChip.jsx";
import { HeroBackdrop } from "./HeroBackdrop.jsx";

export function Hero({ productCount, categoryCount, manufacturerCount, onNavigate }) {
  const [query, setQuery] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [manualOpen, setManualOpen] = useState(null);
  const wrapperRef = useRef(null);
  const manualOpenRef = useRef(null);

  useEffect(() => {
    manualOpenRef.current = manualOpen;
  }, [manualOpen]);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      const isReduced = Boolean(mq?.matches);
      setReducedMotion(isReduced);
      if (isReduced) setScrollProgress(0.7);
    };
    syncMotion();
    mq?.addEventListener?.("change", syncMotion);

    let rafId = 0;

    const computeProgress = () => {
      rafId = 0;
      if (mq?.matches) return;
      const el = wrapperRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const isDesktop = window.innerWidth >= 1024;
      const headerOffset = isDesktop ? 64 : 60;

      if (isDesktop) {
        const scrollable = Math.max(1, el.offsetHeight - (window.innerHeight - headerOffset));
        const traveled = Math.max(0, headerOffset - rect.top);
        setScrollProgress(Math.min(1, traveled / scrollable));
      } else {
        const travel = Math.max(260, el.offsetHeight * 0.58);
        const traveled = Math.max(0, headerOffset - rect.top + 40);
        setScrollProgress(Math.min(1, traveled / travel));
      }
    };

    const onScroll = () => {
      if (manualOpenRef.current !== null) {
        manualOpenRef.current = null;
        setManualOpen(null);
      }
      if (!rafId) rafId = window.requestAnimationFrame(computeProgress);
    };

    computeProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      mq?.removeEventListener?.("change", syncMotion);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const effectiveProgress = manualOpen !== null ? (manualOpen ? 1 : 0) : scrollProgress;

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    onNavigate(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  const handleTogglePreview = () => {
    const currentlyOpen = effectiveProgress > 0.5;
    setManualOpen(!currentlyOpen);
  };

  return (
    <div
      ref={wrapperRef}
      id="home"
      className={
        reducedMotion
          ? "relative bg-[#0b0d11]"
          : "relative bg-[#0b0d11] lg:min-h-[168vh]"
      }
    >
      <section className="relative flex flex-col justify-between overflow-x-clip border-b border-[#C4AA78]/35 bg-[#0b0d11] text-white lg:sticky lg:top-[64px] lg:min-h-[calc(100vh-64px)]">
        {/* Matte obsidian-black stage with crisp diagonal black & champagne-gold lines */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, #090b0f 0%, #11141b 52%, #07080b 100%)",
            }}
          />
          <HeroBackdrop />
          {/* Left readability fade keeping white copy sharp over moving gold lines */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(92deg, rgba(8,10,14,0.88) 0%, rgba(11,13,17,0.58) 46%, rgba(8,10,14,0.28) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto grid w-full max-w-[1280px] flex-1 grid-cols-1 items-center gap-6 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Left: crisp White headline on black, gold accent, Cobalt Blue CTA */}
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-[2px] w-8 bg-[#C4AA78]" aria-hidden="true" />
              <p className="tabular-mono m-0 text-[0.76rem] font-medium uppercase tracking-[0.1em] text-[#C4AA78]">
                NAEMCON Semiconductor
              </p>
            </div>

            <h1 className="m-0 mb-4 font-display text-[clamp(2.15rem,4.4vw,3.45rem)] font-normal leading-[1.09] tracking-[-0.025em] text-white">
              Semiconductor parts and technical specs.
            </h1>

            <p className="m-0 mb-6 max-w-[48ch] text-[0.98rem] leading-[1.6] text-[#d5dce6]">
              Search {productCount} parts across {categoryCount} categories and {manufacturerCount}{" "}
              manufacturers, check ratings, and prepare a quote request.
            </p>

            <form
              onSubmit={handleSearch}
              className="mb-5 flex max-w-[490px] items-center gap-2 rounded-lg border border-[#C4AA78]/40 bg-white p-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.38)] focus-within:border-[#C4AA78]"
              role="search"
              aria-label="Search semiconductor catalog"
            >
              <SearchIcon size={17} className="ml-2 shrink-0 text-[#1649B8]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Part number, package, GaN, 28 GHz..."
                aria-label="Search parts"
                className="h-9 w-full min-w-0 border-0 bg-transparent px-1 text-[0.9rem] text-[#102442] outline-none placeholder:text-[#5d7088]"
              />
              <button
                type="submit"
                className="btn-soft shrink-0 rounded-md bg-[#1649B8] px-4 py-2 text-[0.84rem] font-semibold text-white hover:bg-[#102442]"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/products"
                onClick={(e) => go(e, "/products")}
                className="btn-soft group inline-flex items-center gap-2 rounded-md bg-[#C4AA78] px-5 py-2.5 text-[0.88rem] font-semibold text-[#0b0d11] shadow-[0_8px_22px_rgba(196,170,120,0.22)] hover:bg-[#d8c190]"
              >
                <span>Browse Products</span>
                <ArrowRightIcon size={15} className="arrow-nudge" />
              </a>
              <a
                href="/request-quote"
                onClick={(e) => go(e, "/request-quote")}
                className="btn-soft inline-flex items-center gap-2 rounded-md border border-[#C4AA78]/55 bg-[#0e1117]/70 px-5 py-2.5 text-[0.88rem] font-semibold text-white hover:border-[#C4AA78] hover:bg-[#C4AA78]/12"
              >
                Request Quote
              </a>
            </div>
          </div>

          {/* Right: scroll-linked 5-layer exploded semiconductor chip */}
          <div className="min-w-0 lg:col-span-6">
            <ExplodedChip
              progress={effectiveProgress}
              onTogglePreview={handleTogglePreview}
              isManualOpen={effectiveProgress > 0.5}
              animateTransition={manualOpen !== null}
            />
          </div>
        </div>

        {/* Clean matte black & gold summary strip */}
        <div className="relative border-t border-[#C4AA78]/30 bg-[#07090d]">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-3 text-[0.78rem] text-[#cfd7e2] sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <span>
                <strong className="tabular-mono text-white">{productCount}</strong> catalog parts
              </span>
              <span>
                <strong className="tabular-mono text-white">{categoryCount}</strong> categories
              </span>
              <span>
                <strong className="tabular-mono text-white">{manufacturerCount}</strong> manufacturers
              </span>
            </div>
            <span className="tabular-mono text-[0.72rem] text-[#C4AA78]">
              {reducedMotion
                ? "Cutaway view (reduced motion)"
                : "Scroll down to inspect IC layers ↓"}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
