import React, { Suspense, lazy, useEffect, useRef, useState } from "react";

const Processor3D = lazy(() =>
  import("./Processor3D.jsx").then((m) => ({ default: m.Processor3D }))
);

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export function Hero({ onNavigate }) {
  const wrapperRef = useRef(null);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const textRef = useRef(null);
  const cueRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(Boolean(mq?.matches));
    sync();
    mq?.addEventListener?.("change", sync);
    return () => mq?.removeEventListener?.("change", sync);
  }, []);

  // Scroll-driven vertical chip opening (zero React re-renders per scroll frame, zero blank gap)
  useEffect(() => {
    if (reducedMotion) return undefined;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = clamp(-rect.top / scrollable, 0, 1);
      progressRef.current = p;

      if (textRef.current) {
        const shift = p * -38;
        const opacity = 1 - clamp((p - 0.08) / 0.52, 0, 1);
        textRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        textRef.current.style.opacity = opacity.toFixed(3);
      }

      if (cueRef.current) {
        cueRef.current.style.opacity = String(clamp(1 - p * 4, 0, 1));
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
  }, [reducedMotion]);

  const handleMouseMove = (e) => {
    const el = wrapperRef.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = el.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  const handleMouseLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  if (reducedMotion) {
    return (
      <section
        id="home"
        className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden border-b border-[#E2E8F0] pt-[68px]"
        style={{
          background:
            "linear-gradient(108deg, #FFFFFF 0%, #F7F9FC 48%, #EDF3FA 100%)",
        }}
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-4 pt-10 text-center sm:px-6 lg:px-8">
          <p className="m-0 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-[#475569]">
            Precision at every scale
          </p>
          <h1 className="m-0 mt-4 text-[clamp(2.7rem,6vw,4.95rem)] font-medium leading-[1.03] tracking-[-0.032em] text-[#0B1929]">
            Beyond the Visible.
          </h1>
          <p className="m-0 mt-4 max-w-[44ch] text-[clamp(0.98rem,1.3vw,1.14rem)] text-[#475569]">
            Engineering the foundations of tomorrow.
          </p>
          <a
            href="/products"
            onClick={(e) => go(e, "/products")}
            className="btn-soft mt-7 inline-flex h-12 items-center justify-center rounded-lg bg-[#1749AD] px-7 text-[0.9rem] font-medium text-white shadow-[0_6px_18px_rgba(23,73,173,0.22)] hover:bg-[#123B8C]"
          >
            Explore Products
          </a>
        </div>
        <div className="mx-auto w-full max-w-[1440px]">
          <img
            src="/images/hero-processor-studio.jpg"
            alt="NAEMCON semiconductor processor on studio surface"
            className="block h-auto max-h-[46dvh] w-full object-cover object-bottom"
            style={{
              maskImage: "linear-gradient(to bottom, transparent 0%, #000 22%, #000 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 22%, #000 100%)",
            }}
          />
        </div>
      </section>
    );
  }

  return (
    <div
      ref={wrapperRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[185vh] bg-white lg:h-[210vh]"
    >
      <section
        className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden border-b border-[#E2E8F0] pt-[68px]"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 68%, #E6EEF8 0%, rgba(237,243,250,0.4) 50%, rgba(255,255,255,0) 78%), linear-gradient(108deg, #FFFFFF 0%, #F7F9FC 48%, #EDF3FA 100%)",
        }}
      >
        {/* Centered studio headline — smoothly glides away as chip opens vertically */}
        <div
          ref={textRef}
          className="relative z-20 mx-auto flex w-full max-w-[1280px] flex-col items-center px-4 pt-10 text-center sm:px-6 md:pt-14 [@media(max-height:760px)]:pt-6 lg:px-8"
        >
          <p className="hero-entrance m-0 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-[#475569]">
            Precision at every scale
          </p>
          <h1 className="m-0 mt-3.5 text-[clamp(2.65rem,5.8vw,4.85rem)] font-medium leading-[1.03] tracking-[-0.032em] text-[#0B1929]">
            <span className="hero-word-mask">
              <span className="hero-word-inner" style={{ animationDelay: "60ms" }}>
                Beyond
              </span>
            </span>{" "}
            <span className="hero-word-mask">
              <span className="hero-word-inner" style={{ animationDelay: "140ms" }}>
                the
              </span>
            </span>{" "}
            <span className="hero-word-mask">
              <span className="hero-word-inner" style={{ animationDelay: "220ms" }}>
                Visible.
              </span>
            </span>
          </h1>
          <p
            className="hero-entrance m-0 mt-3.5 max-w-[44ch] text-[clamp(0.96rem,1.25vw,1.12rem)] font-normal leading-[1.52] text-[#475569]"
            style={{ animationDelay: "280ms" }}
          >
            Engineering the foundations of tomorrow.
          </p>
          <div className="hero-entrance mt-6" style={{ animationDelay: "350ms" }}>
            <a
              href="/products"
              onClick={(e) => go(e, "/products")}
              className="btn-soft inline-flex h-11 items-center justify-center rounded-lg bg-[#1749AD] px-7 text-[0.9rem] font-medium text-white shadow-[0_6px_18px_rgba(23,73,173,0.22)] hover:bg-[#123B8C]"
            >
              Explore Products
            </a>
          </div>
        </div>

        {/* Full-bleed WebGL PBR 3D Processor — stays visible throughout, opens vertically on scroll */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[68px] z-10">
          <Suspense
            fallback={
              <div className="flex h-full items-end justify-center">
                <img
                  src="/images/hero-processor-studio.jpg"
                  alt="NAEMCON semiconductor processor"
                  className="block h-auto max-h-[46dvh] w-full max-w-[1440px] object-cover object-bottom"
                  style={{
                    maskImage: "linear-gradient(to bottom, transparent 0%, #000 22%, #000 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 22%, #000 100%)",
                  }}
                />
              </div>
            }
          >
            <Processor3D progressRef={progressRef} pointerRef={pointerRef} />
          </Suspense>
        </div>

        {/* Subtle animated scroll-down guide */}
        <button
          ref={cueRef}
          type="button"
          onClick={() => {
            document.getElementById("recommended")?.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Scroll down to explore products"
          className="animate-scroll-cue absolute bottom-5 left-1/2 z-20 inline-flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-[#CBD8EA] bg-white/85 text-[#1749AD] shadow-sm transition-colors hover:border-[#1749AD] hover:bg-white"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 3v10M4 9l4 4 4-4" />
          </svg>
        </button>
      </section>
    </div>
  );
}
