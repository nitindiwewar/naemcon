import React, { useCallback, useEffect, useRef, useState } from "react";
import { Processor3D } from "./Processor3D.jsx";

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

const ANNOTATIONS = [
  {
    id: "ihs",
    index: "01",
    side: "left",
    title: "Integrated Heat Spreader",
    description: "Efficient thermal dissipation",
    revealStart: 0.54,
    revealEnd: 0.66,
  },
  {
    id: "tim",
    index: "02",
    side: "right",
    title: "Thermal Interface Material",
    description: "Low-resistance heat transfer",
    revealStart: 0.59,
    revealEnd: 0.71,
  },
  {
    id: "die",
    index: "03",
    side: "left",
    title: "Silicon Die",
    description: "High-performance integrated circuitry",
    revealStart: 0.64,
    revealEnd: 0.76,
  },
  {
    id: "substrate",
    index: "04",
    side: "right",
    title: "Package Substrate",
    description: "Precision electrical routing",
    revealStart: 0.69,
    revealEnd: 0.81,
  },
  {
    id: "bga",
    index: "05",
    side: "left",
    title: "BGA Interconnects",
    description: "Reliable board-level connectivity",
    revealStart: 0.74,
    revealEnd: 0.86,
  },
];

/** Clean architectural vector fallback used ONLY if WebGL context cannot be created */
function StaticChipDiagram() {
  return (
    <div className="flex h-full w-full items-center justify-center px-6">
      <svg
        viewBox="0 0 420 260"
        className="w-full max-w-[460px]"
        role="img"
        aria-label="NAEMCON semiconductor exploded layer diagram"
      >
        {/* Shadow */}
        <ellipse cx="210" cy="236" rx="130" ry="16" fill="#0B1929" fillOpacity="0.1" />
        {/* BGA */}
        <polygon points="105,198 210,162 315,198 210,234" fill="#E6C97D" fillOpacity="0.35" stroke="#B6933E" strokeWidth="1" />
        {/* Substrate */}
        <polygon points="95,168 210,128 325,168 210,208" fill="#123C4E" stroke="#C7A65B" strokeWidth="1.2" />
        {/* Silicon Die */}
        <polygon points="145,126 210,104 275,126 210,148" fill="#1F2D3E" stroke="#94A3B8" strokeWidth="1" />
        {/* TIM */}
        <polygon points="150,98 210,77 270,98 210,119" fill="#9AA9BC" stroke="#E2E8F0" strokeWidth="1" />
        {/* IHS */}
        <polygon points="118,62 210,30 302,62 210,94" fill="#D7DEE7" stroke="#94A3B8" strokeWidth="1.2" />
        <text
          x="210"
          y="67"
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          letterSpacing="2.4"
          fill="#2A3646"
          fontFamily="Inter, sans-serif"
        >
          NAEMCON
        </text>
      </svg>
    </div>
  );
}

export function Hero({ onNavigate }) {
  const wrapperRef = useRef(null);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const textRef = useRef(null);
  const cueRef = useRef(null);
  const stageCaptionRef = useRef(null);
  const svgRef = useRef(null);
  const lineRefs = useRef({});
  const dotRefs = useRef({});
  const labelRefs = useRef({});
  const mobilePinRefs = useRef({});
  const mobileLegendRef = useRef(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(Boolean(mq?.matches));
    sync();
    mq?.addEventListener?.("change", sync);
    return () => mq?.removeEventListener?.("change", sync);
  }, []);

  // Scroll-driven timeline (zero React state updates per scroll frame)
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
        // Stage 1 -> Stage 2: Smoothly fade and lift intro copy
        const t = clamp((p - 0.05) / 0.25, 0, 1);
        const eased = t * t * (3 - 2 * t);
        textRef.current.style.transform = `translate3d(0, ${(-eased * 44).toFixed(1)}px, 0)`;
        textRef.current.style.opacity = (1 - eased).toFixed(3);
        textRef.current.style.pointerEvents = eased > 0.7 ? "none" : "auto";
      }

      if (cueRef.current) {
        const cueOpacity = 1 - clamp(p / 0.14, 0, 1);
        cueRef.current.style.opacity = cueOpacity.toFixed(3);
        cueRef.current.style.pointerEvents = cueOpacity < 0.1 ? "none" : "auto";
      }

      if (stageCaptionRef.current) {
        const enter = clamp((p - 0.42) / 0.16, 0, 1);
        stageCaptionRef.current.style.opacity = enter.toFixed(3);
        stageCaptionRef.current.style.transform = `translate3d(-50%, ${((1 - enter) * 10).toFixed(1)}px, 0)`;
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

  // Synchronize technical leader lines & annotation markers to exact 3D layer coordinates
  const handleFrameUpdate = useCallback((p, _explode, points, width, height) => {
    const isDesktop = width >= 768;

    if (svgRef.current) {
      svgRef.current.setAttribute("viewBox", `0 0 ${width} ${height}`);
    }

    // Horizontal label anchor column keeping labels balanced on left & right without overlapping chip
    const sideMargin = width >= 1200 ? Math.max(36, Math.min(88, (width - 1180) * 0.5 + 32)) : 24;
    const maxLabelWidth = width >= 1280 ? 250 : width >= 1024 ? 208 : 168;
    const leftEdgeX = sideMargin + maxLabelWidth;
    const rightEdgeX = width - sideMargin - maxLabelWidth;

    ANNOTATIONS.forEach((ann) => {
      const pt = points[ann.id];
      if (!pt) return;

      const raw = clamp((p - ann.revealStart) / (ann.revealEnd - ann.revealStart), 0, 1);
      const alpha = raw * raw * (3 - 2 * raw);

      const lineEl = lineRefs.current[ann.id];
      const dotEl = dotRefs.current[ann.id];
      const labelEl = labelRefs.current[ann.id];
      const pinEl = mobilePinRefs.current[ann.id];

      if (isDesktop) {
        const isLeft = ann.side === "left";
        const targetX = isLeft ? Math.min(leftEdgeX, pt.x - 36) : Math.max(rightEdgeX, pt.x + 36);
        const elbowX = isLeft ? pt.x - 18 : pt.x + 18;
        const clampedY = clamp(pt.y, 64, height - 48);

        if (lineEl) {
          const d = `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)} L ${elbowX.toFixed(1)} ${clampedY.toFixed(1)} L ${targetX.toFixed(1)} ${clampedY.toFixed(1)}`;
          lineEl.setAttribute("d", d);
          lineEl.style.opacity = alpha.toFixed(3);
        }

        if (dotEl) {
          dotEl.setAttribute("cx", pt.x.toFixed(1));
          dotEl.setAttribute("cy", pt.y.toFixed(1));
          dotEl.style.opacity = alpha.toFixed(3);
        }

        if (labelEl) {
          const dx = (isLeft ? -1 : 1) * (1 - alpha) * 12;
          const availW = isLeft
            ? Math.max(110, Math.min(maxLabelWidth, targetX - 26))
            : Math.max(110, Math.min(maxLabelWidth, width - targetX - 26));
          labelEl.style.opacity = alpha.toFixed(3);
          labelEl.style.top = `${clampedY.toFixed(1)}px`;
          labelEl.style.width = `${availW.toFixed(1)}px`;
          if (isLeft) {
            labelEl.style.left = `${Math.max(16, targetX - availW - 10).toFixed(1)}px`;
            labelEl.style.right = "auto";
          } else {
            labelEl.style.left = `${Math.min(width - availW - 16, targetX + 10).toFixed(1)}px`;
            labelEl.style.right = "auto";
          }
          labelEl.style.transform = `translate3d(${dx.toFixed(1)}px, -50%, 0)`;
        }

        if (pinEl) pinEl.style.opacity = "0";
      } else {
        if (lineEl) lineEl.style.opacity = "0";
        if (dotEl) dotEl.style.opacity = "0";
        if (labelEl) labelEl.style.opacity = "0";

        if (pinEl) {
          const px = clamp(pt.x, 18, width - 18);
          const py = clamp(pt.y, 18, Math.max(80, height - 245));
          pinEl.style.opacity = alpha.toFixed(3);
          pinEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%)`;
        }
      }
    });

    if (mobileLegendRef.current) {
      const legendAlpha = clamp((p - 0.5) / 0.16, 0, 1);
      mobileLegendRef.current.style.opacity = legendAlpha.toFixed(3);
      mobileLegendRef.current.style.transform = `translate3d(0, ${((1 - legendAlpha) * 14).toFixed(1)}px, 0)`;
    }
  }, []);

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

  // Reduced-motion mode: clean static studio showcase with assembled + exploded info
  if (reducedMotion) {
    return (
      <section
        id="home"
        className="relative flex min-h-[100dvh] flex-col justify-between overflow-x-clip border-b border-[#E2E8F0] pt-[68px]"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 50% 62%, #E5EEF9 0%, rgba(237,243,250,0.4) 52%, rgba(255,255,255,0) 78%), linear-gradient(108deg, #FFFFFF 0%, #F7F9FC 48%, #EDF3FA 100%)",
        }}
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center px-4 pt-10 text-center sm:px-6 md:pt-14 lg:px-8">
          <p className="m-0 text-[0.74rem] font-medium uppercase tracking-[0.2em] text-[#475569]">
            Precision at every scale
          </p>
          <h1 className="m-0 mt-3.5 text-[clamp(2.65rem,5.8vw,4.85rem)] font-medium leading-[1.03] tracking-[-0.032em] text-[#0B1929]">
            Beyond the Visible.
          </h1>
          <p className="m-0 mt-3.5 max-w-[44ch] text-[clamp(0.96rem,1.25vw,1.12rem)] leading-[1.52] text-[#475569]">
            Engineering the foundations of tomorrow.
          </p>
          <a
            href="/products"
            onClick={(e) => go(e, "/products")}
            className="btn-soft mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-[#1749AD] px-7 text-[0.9rem] font-medium text-white shadow-[0_6px_18px_rgba(23,73,173,0.2)] hover:bg-[#123B8C]"
          >
            Explore Products
          </a>
        </div>

        <div className="relative mx-auto mt-4 h-[290px] w-full max-w-[1280px] flex-1 sm:h-[390px]">
          {webglFailed ? (
            <StaticChipDiagram />
          ) : (
            <Processor3D staticProgress={0.92} onContextError={() => setWebglFailed(true)} />
          )}
        </div>

        <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 gap-3 px-4 pb-10 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
          {ANNOTATIONS.map((ann) => (
            <div key={ann.id} className="border-t border-[#CBD8EA] pt-2.5">
              <span className="tabular-mono text-[0.68rem] font-semibold text-[#1749AD]">
                {ann.index}
              </span>
              <p className="m-0 mt-0.5 text-[0.8rem] font-semibold text-[#0B1929]">{ann.title}</p>
              <p className="m-0 text-[0.74rem] text-[#64748B]">{ann.description}</p>
            </div>
          ))}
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
      className="relative h-[220vh] bg-white md:h-[290vh]"
    >
      <section
        className="sticky top-0 flex h-[100dvh] w-full flex-col overflow-hidden border-b border-[#E2E8F0] pt-[68px]"
        style={{
          background:
            "radial-gradient(ellipse 68% 55% at 50% 60%, #E6EEF8 0%, rgba(237,243,250,0.42) 52%, rgba(255,255,255,0) 78%), linear-gradient(108deg, #FFFFFF 0%, #F7F9FC 48%, #EDF3FA 100%)",
        }}
      >
        {/* Stage 1 & 2: Studio headline, supporting copy & CTA */}
        <div
          ref={textRef}
          className="relative z-20 mx-auto flex w-full max-w-[1280px] flex-col items-center px-4 pt-6 text-center will-change-transform sm:px-6 md:pt-12 [@media(max-height:760px)]:pt-5 lg:px-8"
        >
          <p className="hero-entrance m-0 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[#475569] sm:text-[0.74rem]">
            Precision at every scale
          </p>
          <h1 className="m-0 mt-2.5 text-[clamp(2.25rem,9vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.032em] text-[#0B1929] sm:mt-3">
            <span className="hero-word-mask">
              <span className="hero-word-inner" style={{ animationDelay: "50ms" }}>
                Beyond
              </span>
            </span>{" "}
            <span className="hero-word-mask">
              <span className="hero-word-inner" style={{ animationDelay: "120ms" }}>
                the
              </span>
            </span>{" "}
            <span className="hero-word-mask">
              <span className="hero-word-inner" style={{ animationDelay: "190ms" }}>
                Visible.
              </span>
            </span>
          </h1>
          <p
            className="hero-entrance m-0 mt-3 max-w-[44ch] text-[clamp(0.95rem,1.25vw,1.12rem)] font-normal leading-[1.52] text-[#475569]"
            style={{ animationDelay: "250ms" }}
          >
            Engineering the foundations of tomorrow.
          </p>
          <div className="hero-entrance mt-5" style={{ animationDelay: "320ms" }}>
            <a
              href="/products"
              onClick={(e) => go(e, "/products")}
              className="btn-soft inline-flex h-11 items-center justify-center rounded-lg bg-[#1749AD] px-7 text-[0.9rem] font-medium text-white shadow-[0_6px_18px_rgba(23,73,173,0.2)] hover:bg-[#123B8C]"
            >
              Explore Products
            </a>
          </div>
        </div>

        {/* Full-bleed WebGL PBR 3D Semiconductor Assembly (synchronously loaded — zero swap/flash) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[68px] z-10">
          {webglFailed ? (
            <StaticChipDiagram />
          ) : (
            <Processor3D
              progressRef={progressRef}
              pointerRef={pointerRef}
              onFrameUpdate={handleFrameUpdate}
              onContextError={() => setWebglFailed(true)}
            />
          )}

          {/* Stage 4: Subtle desktop engineering leader lines + endpoint dots */}
          <svg
            ref={svgRef}
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
            aria-hidden="true"
          >
            {ANNOTATIONS.map((ann) => (
              <g key={ann.id}>
                <path
                  ref={(el) => {
                    lineRefs.current[ann.id] = el;
                  }}
                  fill="none"
                  stroke="#64748B"
                  strokeOpacity="0.65"
                  strokeWidth="1"
                  style={{ opacity: 0 }}
                />
                <circle
                  ref={(el) => {
                    dotRefs.current[ann.id] = el;
                  }}
                  r="3.2"
                  fill="#1749AD"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  style={{ opacity: 0 }}
                />
              </g>
            ))}
          </svg>

          {/* Desktop annotation labels aligned symmetrically on both sides */}
          <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
            {ANNOTATIONS.map((ann) => {
              const isLeft = ann.side === "left";
              return (
                <div
                  key={ann.id}
                  ref={(el) => {
                    labelRefs.current[ann.id] = el;
                  }}
                  className={`absolute will-change-transform ${isLeft ? "text-right" : "text-left"}`}
                  style={{ opacity: 0, top: "50%" }}
                >
                  <p className="tabular-mono m-0 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-[#1749AD]">
                    {ann.index}
                  </p>
                  <p className="m-0 mt-0.5 text-[0.86rem] font-semibold leading-tight text-[#0B1929]">
                    {ann.title}
                  </p>
                  <p className="m-0 mt-0.5 text-[0.76rem] leading-snug text-[#475569]">
                    {ann.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Mobile compact numbered pins synced to the 3D layers */}
          <div className="pointer-events-none absolute inset-0 md:hidden" aria-hidden="true">
            {ANNOTATIONS.map((ann) => (
              <span
                key={ann.id}
                ref={(el) => {
                  mobilePinRefs.current[ann.id] = el;
                }}
                className="tabular-mono absolute left-0 top-0 inline-flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#1749AD] text-[0.6rem] font-semibold text-white shadow-xs"
                style={{ opacity: 0 }}
              >
                {ann.index.replace("0", "")}
              </span>
            ))}
          </div>

          {/* Mobile non-overlapping annotation legend (positioned above FloatingWhatsApp) */}
          <div
            ref={mobileLegendRef}
            className="pointer-events-none absolute inset-x-3 bottom-[68px] grid grid-cols-1 gap-y-1.5 rounded-xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-[0_6px_20px_rgba(11,25,41,0.06)] backdrop-blur-sm min-[420px]:grid-cols-2 min-[420px]:gap-x-3 min-[420px]:gap-y-2 md:hidden"
            style={{ opacity: 0 }}
          >
            {ANNOTATIONS.map((ann) => (
              <div key={ann.id} className="flex min-w-0 items-baseline gap-1.5">
                <span className="tabular-mono shrink-0 text-[0.64rem] font-semibold text-[#1749AD]">
                  {ann.index}
                </span>
                <div className="min-w-0">
                  <p className="m-0 text-[0.72rem] font-semibold leading-snug text-[#0B1929]">
                    {ann.title}
                  </p>
                  <p className="m-0 hidden text-[0.64rem] leading-tight text-[#64748B] min-[420px]:block">
                    {ann.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Minimal desktop architecture eyebrow once chip explodes */}
        <p
          ref={stageCaptionRef}
          className="pointer-events-none absolute top-[88px] left-1/2 z-20 m-0 hidden whitespace-nowrap text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#475569] md:block"
          style={{ opacity: 0, transform: "translate3d(-50%, 10px, 0)" }}
        >
          Exploded Package Architecture
        </p>

        {/* Subtle scroll-down guide fading out immediately once scrolling begins */}
        <button
          ref={cueRef}
          type="button"
          onClick={() => {
            document.getElementById("top-rated")?.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Scroll down to explore Top Rated Products"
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
