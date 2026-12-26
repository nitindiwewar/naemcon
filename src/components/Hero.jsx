import React, { useEffect, useRef } from "react";

export function Hero({ onNavigate }) {
  const sectionRef = useRef(null);

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  // Zero-rerender scroll-linked depth & headline fade
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) return undefined;

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const height = Math.max(1, el.offsetHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / height));
      el.style.setProperty("--sy", progress.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMouseMove = (e) => {
    const el = sectionRef.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--hx", `${(nx * 10).toFixed(2)}px`);
    el.style.setProperty("--hy", `${(ny * 5).toFixed(2)}px`);
  };

  const handleMouseLeave = () => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty("--hx", "0px");
    el.style.setProperty("--hy", "0px");
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[calc(100dvh-64px)] flex-col justify-between overflow-hidden border-b border-line lg:h-[calc(100dvh-64px)]"
      style={{
        "--hx": "0px",
        "--hy": "0px",
        "--sy": "0",
        background:
          "linear-gradient(108deg, #FFFFFF 0%, #F6F8FB 46%, #E5ECF3 100%)",
      }}
    >
      {/* Centered minimal studio copy stack */}
      <div
        className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-4 pb-2 pt-10 text-center sm:px-6 md:pt-12 [@media(max-height:780px)]:pt-6 lg:px-8"
        style={{
          transform: "translate3d(0, calc(var(--sy, 0) * -38px), 0)",
          opacity: "calc(1 - var(--sy, 0) * 1.15)",
        }}
      >
        <p
          className="hero-rise m-0 font-sans text-[0.76rem] font-normal uppercase tracking-[0.18em] text-[#2F3F55]"
          style={{ animationDelay: "40ms" }}
        >
          Precision at every scale
        </p>

        <h1
          className="hero-rise m-0 mt-4 font-display text-[clamp(2.65rem,6vw,4.9rem)] font-normal leading-[1.03] tracking-[-0.03em] text-[#0B1A30] [@media(max-height:780px)]:mt-3 [@media(max-height:780px)]:text-[clamp(2.35rem,5vw,4rem)]"
          style={{ animationDelay: "120ms" }}
        >
          Beyond the Visible.
        </h1>

        <p
          className="hero-rise m-0 mt-4 max-w-[44ch] text-[clamp(0.98rem,1.35vw,1.16rem)] font-normal leading-[1.5] text-[#1E2E44] [@media(max-height:780px)]:mt-2.5"
          style={{ animationDelay: "210ms" }}
        >
          Engineering the foundations of tomorrow.
        </p>

        <div
          className="hero-rise mt-7 [@media(max-height:780px)]:mt-5"
          style={{ animationDelay: "300ms" }}
        >
          <a
            href="/products"
            onClick={(e) => go(e, "/products")}
            className="btn-soft inline-flex h-11 items-center justify-center rounded-md bg-[#1649B8] px-6 font-sans text-[0.88rem] font-medium text-white shadow-[0_8px_20px_rgba(22,73,184,0.22)] transition-colors hover:bg-[#102442]"
          >
            Explore Products
          </a>
        </div>
      </div>

      {/* Seamless full-width studio processor render anchored at the bottom edge */}
      <div className="hero-chip-enter relative z-0 mt-auto w-full shrink-0 overflow-hidden">
        <div
          className="mx-auto w-full max-w-[1600px]"
          style={{
            transform:
              "translate3d(var(--hx, 0px), calc(var(--hy, 0px) + var(--sy, 0) * -20px), 0) scale(calc(1.02 + var(--sy, 0) * 0.04))",
            transition: "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <img
            src="/images/hero-processor-studio.jpg"
            alt="NAEMCON precision silicon processor on studio surface"
            loading="eager"
            decoding="async"
            className="block h-auto w-full select-none object-cover object-bottom"
            style={{
              maxHeight: "48dvh",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 12%, #000 24%, #000 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 12%, #000 24%, #000 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
