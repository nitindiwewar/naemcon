import React from "react";
import { SITE_MEDIA } from "../data/media.js";
import { ArrowRightIcon } from "./Icons.jsx";

export function Hero({ productCount, categoryCount, manufacturerCount, onNavigate }) {
  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-60px)] flex-col justify-between overflow-hidden bg-navy-deep text-white md:min-h-[calc(100vh-64px)]"
    >
      {/* Subtle architectural line texture */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <g fill="none" stroke="#284A77" strokeWidth="0.9" strokeOpacity="0.26">
          <path d="M0 190 H420 L480 250 H760" />
          <path d="M0 680 H320 L390 610 H680" />
          <path d="M1440 160 H1080 L1020 220" />
        </g>
        <path
          d="M0 680 H320 L390 610 H620"
          fill="none"
          stroke="#C9A74A"
          strokeWidth="1.4"
          strokeOpacity="0.4"
          strokeLinecap="round"
          className="animate-gold-trace"
        />
      </svg>

      {/* Main editorial image-led hero */}
      <div className="relative mx-auto grid w-full max-w-[1280px] flex-1 grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 md:py-10 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="min-w-0 lg:col-span-6">
          <div className="animate-hero-reveal mb-6 flex items-center gap-3">
            <span className="animate-rule-draw gold-rule-gradient h-[2px] w-10 rounded-full" aria-hidden="true" />
            <span className="tabular-mono text-[0.75rem] font-medium uppercase tracking-[0.1em] text-gold-dark">
              NAEMCON Semiconductor
            </span>
          </div>

          <h1
            className="animate-hero-reveal m-0 mb-6 break-words font-display text-[clamp(2.4rem,5vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-white"
            style={{ animationDelay: "70ms" }}
          >
            Reference silicon.
            <span className="text-gold-gradient block">Structured for engineers.</span>
          </h1>

          <p
            className="animate-hero-reveal m-0 mb-9 max-w-[46ch] text-[1.02rem] font-normal leading-[1.68] text-[#c3d4e8] sm:text-[1.08rem]"
            style={{ animationDelay: "140ms" }}
          >
            Inspect {productCount} components across {categoryCount} families and{" "}
            {manufacturerCount} manufacturers — with clean package views, ratings, and local quote
            drafting.
          </p>

          <div
            className="animate-hero-reveal flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: "210ms" }}
          >
            <a
              href="/products"
              onClick={(e) => go(e, "/products")}
              className="btn-motion bg-gold-gradient group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.9rem] font-semibold text-navy-deep"
            >
              <span>Browse Catalog</span>
              <ArrowRightIcon size={15} className="arrow-nudge" />
            </a>
            <a
              href="/request-quote"
              onClick={(e) => go(e, "/request-quote")}
              className="btn-soft inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-[0.9rem] font-semibold text-white hover:border-white/55 hover:bg-white/10"
            >
              Request Quote
            </a>
          </div>
        </div>

        {/* Large featured real silicon die photograph */}
        <div className="animate-hero-plate min-w-0 lg:col-span-6">
          <figure className="animate-float-slow m-0 overflow-hidden rounded-3xl border border-white/15 bg-[#081529] shadow-[0_28px_72px_rgba(0,0,0,0.48)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={SITE_MEDIA.heroDie.src}
                alt={SITE_MEDIA.heroDie.alt}
                fetchPriority="high"
                decoding="async"
                className="animate-ken-burns block h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/80 via-transparent to-[#071222]/15"
              />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                <span className="tabular-mono rounded-full border border-gold-dark/50 bg-[#071222]/80 px-3 py-1 text-[0.7rem] font-medium text-gold-dark backdrop-blur-sm">
                  Silicon Die · Gold Wire-Bond
                </span>
                <span className="tabular-mono rounded-full border border-white/15 bg-[#071222]/70 px-2.5 py-1 text-[0.68rem] text-[#c7d9ee] backdrop-blur-sm">
                  Ref. photo
                </span>
              </div>
            </div>
          </figure>
        </div>
      </div>

      {/* Calm editorial index strip */}
      <div className="relative border-t border-white/10 bg-[#06101f]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-4 text-[0.78rem] text-[#9fb6d1] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-1">
            <span>
              <strong className="tabular-mono text-white">{productCount}</strong> parts
            </span>
            <span>
              <strong className="tabular-mono text-white">{categoryCount}</strong> families
            </span>
            <span>
              <strong className="tabular-mono text-white">{manufacturerCount}</strong> manufacturers
            </span>
            <span>
              <strong className="tabular-mono text-white">5 – 130 nm</strong> process range
            </span>
          </div>
          <a
            href="#overview"
            className="tabular-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] text-gold-dark hover:text-gold-soft"
          >
            Explore catalog ↓
          </a>
        </div>
      </div>
    </section>
  );
}
