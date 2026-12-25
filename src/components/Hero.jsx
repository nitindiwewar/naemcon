import React, { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "./Icons.jsx";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function Hero({
  productCount,
  categoryCount,
  manufacturerCount,
  categories = [],
  manufacturers = [],
  onNavigate,
}) {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return undefined;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const context = canvas.getContext("2d");
    if (!context) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrame = 0;

    const resize = () => {
      const bounds = canvas.parentElement?.getBoundingClientRect();
      if (!bounds) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const isMobile = window.matchMedia?.("(max-width: 768px)")?.matches;
    const particleCount = isMobile ? 42 : 86;
    const particles = Array.from({ length: particleCount }, (_, index) => ({
      index,
      angle: (index / particleCount) * Math.PI * 2,
      radius: 0.7 + ((index * 37) % 100) / 100 * 0.38,
      speed: 0.14 + ((index * 19) % 100) / 100 * 0.2,
      size: 0.7 + ((index * 23) % 100) / 100 * 1.7,
      phase: ((index * 53) % 100) / 100 * Math.PI * 2,
    }));

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height);

      const seconds = time * 0.001;
      const scrollProgress = progressRef.current;
      const chipReveal = clamp((scrollProgress - 0.05) / 0.42);
      const explode = clamp((scrollProgress - 0.48) / 0.32);
      const exit = clamp((scrollProgress - 0.68) / 0.28);

      const centerX = width * 0.5;
      const centerY = height * (isMobile ? 0.68 : 0.72);
      const shellRadius = Math.min(width, height) * (isMobile ? 0.4 : 0.48);
      const shellFade = (1 - chipReveal * 0.72) * (1 - exit * 0.7);

      context.save();
      context.globalAlpha = shellFade;
      context.globalCompositeOperation = "screen";

      const glow = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, shellRadius * 1.18);
      glow.addColorStop(0, "rgba(255, 196, 92, 0.78)");
      glow.addColorStop(0.1, "rgba(244, 193, 111, 0.52)");
      glow.addColorStop(0.28, "rgba(196, 170, 120, 0.26)");
      glow.addColorStop(0.55, "rgba(22, 73, 184, 0.10)");
      glow.addColorStop(1, "rgba(22, 73, 184, 0)");
      context.globalCompositeOperation = "source-over";
      context.fillStyle = glow;
      context.beginPath();
      context.arc(centerX, centerY, shellRadius * 1.18, 0, Math.PI * 2);
      context.fill();

      for (let ring = 0; ring < 4; ring += 1) {
        context.beginPath();
        for (let step = 0; step <= 96; step += 1) {
          const angle = (step / 96) * Math.PI * 2;
          const organic =
            Math.sin(angle * (3 + ring) + seconds * (0.42 + ring * 0.08) + ring * 1.8) * 18 +
            Math.cos(angle * 5 - seconds * 0.26 + ring) * 10;
          const radius = shellRadius * (0.54 + ring * 0.14) + organic;
          const x = centerX + Math.cos(angle) * radius * (1.28 - ring * 0.05);
          const y = centerY + Math.sin(angle) * radius * (0.82 - ring * 0.035);
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.closePath();
        context.strokeStyle = ring % 2 === 0
          ? "rgba(16, 36, 66, 0.62)"
          : "rgba(22, 73, 184, 0.28)";
        context.lineWidth = ring === 0 ? 2 : 1.2;
        context.setLineDash(ring === 2 ? [3, 7] : []);
        context.stroke();
      }
      context.setLineDash([]);

      const particlePoints = particles.map((particle) => {
        const orbit = particle.angle + seconds * particle.speed;
        const wobble = Math.sin(seconds * 0.7 + particle.phase) * 18;
        const radius = shellRadius * particle.radius;
        const x = centerX + Math.cos(orbit) * (radius + wobble) * 1.28;
        const y = centerY + Math.sin(orbit) * (radius + wobble) * 0.82;
        return { particle, x, y };
      });

      context.beginPath();
      particlePoints.forEach((point, index) => {
        if (index % 2 !== 0) return;
        const next = particlePoints[(index + 1) % particlePoints.length];
        context.moveTo(point.x, point.y);
        context.quadraticCurveTo(
          centerX + Math.sin(seconds + index) * 12,
          centerY + Math.cos(seconds * 0.7 + index) * 12,
          next.x,
          next.y
        );
      });
      context.strokeStyle = "rgba(16, 36, 66, 0.42)";
      context.lineWidth = 1;
      context.stroke();

      for (const { particle, x, y } of particlePoints) {
        context.beginPath();
        context.fillStyle = particle.radius > 1.0
          ? "rgba(16, 36, 66, 0.84)"
          : "rgba(196, 170, 120, 0.94)";
        context.arc(x, y, particle.size * 1.15, 0, Math.PI * 2);
        context.fill();

      }

      context.beginPath();
      context.fillStyle = "rgba(255, 238, 198, 0.9)";
      context.arc(centerX, centerY, isMobile ? 3 : 4, 0, Math.PI * 2);
      context.fill();

      context.restore();

      if (explode > 0.02) {
        context.save();
        context.globalAlpha = explode * (1 - exit * 0.5);
        context.strokeStyle = "rgba(22, 73, 184, 0.28)";
        context.lineWidth = 1;
        for (let index = 0; index < 5; index += 1) {
          const offset = index - 2;
          const y = centerY + offset * 46;
          context.beginPath();
          context.moveTo(centerX - shellRadius * 0.72, y);
          context.lineTo(centerX + shellRadius * 0.72, y);
          context.stroke();
        }
        context.restore();
      }

      if (!reducedMotion) animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reducedMotion) {
      setProgress(0);
      return undefined;
    }

    const section = sectionRef.current;
    if (!section) return undefined;
    const sectionStart = section.getBoundingClientRect().top + window.scrollY;
    const update = () => {
      frameRef.current = null;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - window.innerHeight + 64, 1);
      setProgress(clamp(((sectionStart ?? 0) - rect.top) / scrollable));
    };

    const onScroll = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const reveal = clamp((progress - 0.08) / 0.38);
  const explode = clamp((progress - 0.48) / 0.32);
  const headingFade = clamp(1 - progress / 0.46);
  const isCompactViewport = window.matchMedia?.("(max-width: 767px)")?.matches ?? false;
  const exit = clamp((progress - 0.68) / 0.28);
  const processorLift =
    (isCompactViewport ? 0 : -100) +
    reveal * (isCompactViewport ? 70 : 180) +
    explode * 64 +
    exit * 200;
  const processorScale = (isCompactViewport ? 0.82 : 0.9) + reveal * 0.12 + explode * 0.06 - exit * 0.24;
  const processorRotateX = 48 - reveal * 8 - explode * 12;
  const processorRotateZ = -3 + reveal * 3;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-scroll-section relative h-[155vh] bg-[#F1F5FA]"
      aria-label="NAMECON Semiconductors hero"
    >
      <div className="sticky top-[64px] h-[calc(100vh-64px)] overflow-hidden bg-[linear-gradient(145deg,#FFFFFF_0%,#F1F5FA_58%,rgba(22,73,184,0.05)_100%)] text-[#102442]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 88% 58% at 50% 72%, rgba(22,73,184,0.18) 0%, rgba(196,170,120,0.1) 34%, rgba(241,245,250,0) 76%), radial-gradient(ellipse 32% 30% at 82% 18%, rgba(196,170,120,0.12) 0%, rgba(255,255,255,0) 74%)",
          }}
        />

        <div
          aria-hidden="true"
          className="chip-aura-ring pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full border border-[#d6e3ef]/70"
          style={{ boxShadow: "0 0 80px rgba(121,170,211,0.12), inset 0 0 80px rgba(255,255,255,0.45)" }}
        />

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[9] h-full w-full"
        />

        <div
          className="relative z-30 mx-auto flex h-[44%] max-w-[1280px] flex-col items-center justify-end px-4 text-center sm:px-6"
          style={{ opacity: headingFade, transform: `translateY(${progress * -34}px)` }}
        >
          <p className="tabular-mono mb-4 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[#1649B8]">
            Precision at every scale
          </p>
          <h1 className="m-0 font-display text-[clamp(3.1rem,7vw,6.35rem)] font-normal leading-[0.96] tracking-[-0.055em] text-[#102442]">
            Beyond the Visible.
          </h1>
          <p className="mb-0 mt-5 text-[clamp(1rem,1.35vw,1.22rem)] leading-[1.4] text-[#102442]/75">
            Engineering the foundations of tomorrow.
          </p>
          <a
            href="/products"
            onClick={(e) => go(e, "/products")}
            className="group mt-7 inline-flex h-11 items-center gap-2 rounded-md bg-[#1649B8] px-5 text-[0.86rem] font-medium text-white shadow-[0_10px_28px_rgba(22,73,184,0.16)] transition-transform hover:-translate-y-0.5 hover:bg-[#102442]"
          >
            Explore Products
            <ArrowRightIcon size={14} className="arrow-nudge" />
          </a>
        </div>

        <div className="processor-intro pointer-events-none absolute inset-0 z-[11]">
          <div
            className="processor-stage absolute left-1/2"
            style={{
              opacity: 1 - exit,
              bottom: `${processorLift}px`,
              width: "clamp(300px, 44vw, 600px)",
              height: "clamp(300px, 44vw, 600px)",
              transform: `translateX(-50%) scale(${processorScale}) perspective(1100px) rotateX(${processorRotateX}deg) rotateZ(${processorRotateZ}deg)`,
            }}
            aria-label="NAMECON processor illustration"
          >
            <div className="processor-shadow absolute left-[12%] top-[68%] h-[18%] w-[76%] rounded-[50%]" />
            <div
              className="processor-layer processor-heatsink"
              style={{ transform: `translateY(${-explode * 118}px) translateZ(${explode * 40}px)` }}
            >
              <div className="processor-face processor-metal">
                <img
                  src="/images/hero-die.jpg"
                  alt="Macro view of a semiconductor die with gold wire bonds"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="processor-grain" />
                <div className="processor-mark">
                  <strong>NAMECON</strong>
                  <span>N-SERIES // 2.4nm</span>
                </div>
              </div>
            </div>

            {[
              { label: "Heat spreader", left: "20%", top: "56%", start: 0.54 },
              { label: "Silicon die", left: "68%", top: "62%", start: 0.60 },
              { label: "Transistor array", left: "18%", top: "69%", start: 0.66 },
              { label: "Substrate", left: "70%", top: "76%", start: 0.72 },
            ].map((item) => {
              const labelProgress = clamp((explode - item.start) / 0.18);
              return (
                <div
                  key={item.label}
                  className="pointer-events-none absolute z-20 hidden items-center gap-2 md:flex"
                  style={{
                    left: item.left,
                    top: item.top,
                    opacity: labelProgress,
                    transform: `translateY(${(1 - labelProgress) * 18}px)`,
                  }}
                >
                  <span className="h-px w-8 bg-[#C4AA78]" />
                  <span className="tabular-mono text-[0.64rem] uppercase tracking-[0.16em] text-[#102442]/75">
                    {item.label}
                  </span>
                </div>
              );
            })}

            <div
              className="processor-layer processor-die"
              style={{ transform: `translateY(${-explode * 48}px) translateZ(${explode * 28}px)` }}
            >
              <div className="processor-face processor-die-face">
                <div className="die-grid" />
                <div className="die-core">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>

            <div
              className="processor-layer processor-transistors"
              style={{ transform: `translateY(${explode * 34}px) translateZ(${explode * 10}px)` }}
            >
              <div className="processor-face processor-transistor-face">
                <div className="transistor-pattern" />
                <div className="energy-pulse" />
              </div>
            </div>

            <div
              className="processor-layer processor-substrate"
              style={{ transform: `translateY(${explode * 82}px) translateZ(${-explode * 8}px)` }}
            >
              <div className="processor-face processor-substrate-face">
                <div className="substrate-circuit" />
                {Array.from({ length: 16 }).map((_, index) => (
                  <i key={index} className="gold-contact" style={{ left: `${13 + (index % 8) * 10.5}%`, top: `${index < 8 ? 8 : 86}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="hero-core-light pointer-events-none absolute left-1/2 top-[58%] z-[12] aspect-square w-[clamp(170px,24vw,280px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ opacity: (0.92 - reveal * 0.38) * (1 - exit) }}
        />

        <div
          aria-hidden={exit < 0.95}
          className="hero-next-transition pointer-events-none absolute inset-0 z-20 overflow-hidden bg-[linear-gradient(145deg,#FFFFFF_0%,#F1F5FA_70%,rgba(22,73,184,0.05)_100%)]"
          style={{
            opacity: exit,
            transform: `translateY(${(1 - exit) * 100}%)`,
          }}
        >
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-48 h-[32rem] w-[32rem] rounded-full border border-[#1649B8]/[0.08] shadow-[0_0_0_48px_rgba(22,73,184,0.025),0_0_0_96px_rgba(196,170,120,0.035)]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-36 w-full bg-[linear-gradient(0deg,rgba(22,73,184,0.035),transparent)]"
          />
          <div className="relative mx-auto grid h-full w-full max-w-[1280px] grid-cols-1 content-center gap-6 px-5 py-7 md:grid-cols-[0.94fr_1.06fr] md:gap-10 md:px-8 lg:gap-16">
            <div className="text-left">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-7 bg-[#C4AA78]" aria-hidden="true" />
                <span className="tabular-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#1649B8]">
                  01 / Device landscape
                </span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,4vw,3.45rem)] font-normal leading-[0.98] tracking-[-0.05em] text-[#102442]">
                Semiconductor
                <span className="block text-[#1649B8]">families &amp;</span>
                <span className="block">manufacturers</span>
              </h2>
              <p className="mb-0 mt-3 max-w-[42ch] text-[0.84rem] leading-[1.55] text-[#102442]/70 sm:text-[0.92rem]">
                Explore the technologies behind compute, power, connectivity, and precision
                sensing—all in one focused catalog.
              </p>
              <div className="mt-4 grid max-w-[440px] grid-cols-3 border-t border-[#102442]/10 pt-3">
                {[
                  { value: productCount, label: "parts" },
                  { value: categoryCount, label: "families" },
                  { value: manufacturerCount, label: "profiles" },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-baseline gap-1.5">
                    <span className="tabular-mono text-[1rem] font-semibold text-[#102442]">
                      {stat.value}
                    </span>
                    <span className="text-[0.68rem] text-[#102442]/60">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="min-w-0">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="tabular-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#102442]/55">
                  Explore by technology
                </span>
                <span className="tabular-mono text-[0.62rem] text-[#102442]/45">
                  01—03
                </span>
              </div>
              <div className="grid gap-2 sm:gap-2.5">
                {categories.slice(0, 3).map((category, index) => (
                  <div
                    key={category.id}
                    className="relative flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-white/80 bg-white/80 px-3.5 py-2.5 shadow-[0_8px_26px_rgba(16,36,66,0.045)] backdrop-blur-sm sm:gap-4 sm:px-4"
                  >
                    <span
                      className={`tabular-mono flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[0.68rem] font-medium ${
                        index === 0
                          ? "bg-[#1649B8] text-white"
                          : "border border-[#1649B8]/10 bg-[#1649B8]/[0.045] text-[#1649B8]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="m-0 truncate font-display text-[0.92rem] font-semibold text-[#102442] sm:text-[1rem]">
                        {category.shortName}
                      </h3>
                      <p className="m-0 mt-0.5 truncate text-[0.7rem] text-[#102442]/60 sm:text-[0.76rem]">
                        {category.tagline}
                      </p>
                    </div>
                    <span className="tabular-mono hidden shrink-0 rounded-full border border-[#C4AA78]/45 bg-[#C4AA78]/[0.08] px-2.5 py-1 text-[0.62rem] text-[#7E6840] sm:inline-flex">
                      {category.nodeRange}
                    </span>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4AA78]" aria-hidden="true" />
                  </div>
                ))}
              </div>
              {manufacturers.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="tabular-mono mr-1 text-[0.6rem] uppercase tracking-[0.13em] text-[#102442]/50">
                    Profiles
                  </span>
                  {manufacturers.slice(0, 3).map((manufacturer) => (
                    <span
                      key={manufacturer.id}
                      className="rounded-full border border-[#102442]/10 bg-white/55 px-2.5 py-1 text-[0.65rem] text-[#102442]/70"
                    >
                      {manufacturer.shortName}
                    </span>
                  ))}
                  {manufacturerCount > 3 && (
                    <span className="tabular-mono text-[0.62rem] text-[#1649B8]">
                      +{manufacturerCount - 3}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3"
          style={{ opacity: clamp(1 - progress * 2) }}
        >
          <span className="h-px w-8 bg-brand/30" />
          <span className="tabular-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#102442]/60">
            Scroll to reveal
          </span>
          <span className="h-px w-8 bg-brand/30" />
        </div>
      </div>
    </section>
  );
}
