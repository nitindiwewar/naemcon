import React from "react";
import { ArrowRightIcon } from "../components/Icons.jsx";

const VALUES = [
  {
    title: "Technical Clarity",
    description: "Structured specifications for fast evaluation before design-in.",
  },
  {
    title: "Straightforward Sourcing",
    description: "Direct RFQ workflows without clutter or extra steps.",
  },
  {
    title: "Engineering Focus",
    description: "Organized across compute, power, RF, memory, analog, and sensing.",
  },
];

const FOCUS_AREAS = [
  "Microcontrollers & Edge SoCs",
  "Wide-Bandgap Power & PMICs",
  "RF, mmWave & Optical ICs",
  "High-Speed & Non-Volatile Memory",
  "Precision Analog Converters",
  "MEMS & Optical Sensors",
];

export function AboutPage({ onNavigate }) {
  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white pt-[68px]">
      <section className="border-b border-[#E2E8F0] bg-[#F7F9FC] py-9 md:py-11">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-2.5 text-[0.76rem] text-[#64748B]">
            <a href="/" onClick={(e) => go(e, "/")} className="hover:text-[#1749AD]">
              Home
            </a>
            <span className="mx-2 text-[#CBD5E1]">/</span>
            <span className="text-[#0B1929]">About Us</span>
          </nav>

          <div className="max-w-[58ch]">
            <h1 className="m-0 text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-[#0B1929]">
              About NAEMCON Semiconductors
            </h1>
            <p className="m-0 mt-2.5 text-[0.92rem] leading-[1.6] text-[#475569]">
              Structured B2B catalog for exploring semiconductor components, reviewing technical
              specs, and submitting quote requests.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E2E8F0] py-10 md:py-12">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="m-0 text-[1.28rem] font-semibold leading-snug tracking-[-0.015em] text-[#0B1929]">
              Product Focus &amp; Component Families
            </h2>
            <p className="m-0 mt-2 text-[0.88rem] leading-[1.6] text-[#475569]">
              Components are grouped by device family and engineering parameters so teams can locate
              parts and submit requirements quickly.
            </p>

            <ul className="m-0 mt-5 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2">
              {FOCUS_AREAS.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] px-3 py-2 text-[0.8rem] font-medium text-[#0B1929]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1749AD]" aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F7F9FC]">
              <img
                src="/images/wafer-macro.jpg"
                alt="Macro view of a semiconductor silicon wafer"
                loading="lazy"
                decoding="async"
                className="block aspect-[16/9] max-h-[300px] w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E2E8F0] bg-[#F7F9FC] py-10 md:py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="m-0 mb-5 text-[1.22rem] font-semibold tracking-[-0.015em] text-[#0B1929]">
            How We Approach Component Discovery
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {VALUES.map((val) => (
              <div key={val.title} className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                <h3 className="m-0 text-[0.95rem] font-semibold text-[#0B1929]">{val.title}</h3>
                <p className="m-0 mt-1.5 text-[0.83rem] leading-[1.58] text-[#475569]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-[#E2E8F0] bg-[#EDF3FA] px-6 py-5">
            <div>
              <h2 className="m-0 text-[1.12rem] font-semibold text-[#0B1929]">
                Have a component requirement?
              </h2>
              <p className="m-0 mt-1 text-[0.84rem] text-[#475569]">
                Share part numbers and quantities through our RFQ form.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/products"
                onClick={(e) => go(e, "/products")}
                className="btn-soft inline-flex h-9 items-center rounded-lg border border-[#CBD8EA] bg-white px-4 text-[0.82rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
              >
                Browse Products
              </a>
              <a
                href="/request-quote"
                onClick={(e) => go(e, "/request-quote")}
                className="btn-soft group inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1749AD] px-4 text-[0.82rem] font-medium text-white hover:bg-[#123B8C]"
              >
                <span>Request a Quote</span>
                <ArrowRightIcon size={13} className="arrow-nudge" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
