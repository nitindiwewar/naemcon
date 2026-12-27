import React from "react";
import { CategoryIcon } from "../components/CategoryIcon.jsx";
import { Reveal } from "../components/Reveal.jsx";
import { ArrowRightIcon } from "../components/Icons.jsx";
import { SITE_MEDIA } from "../data/media.js";

const FAMILY_ICON_MAP = {
  "mcu-soc": "cpu",
  "power-gan": "power",
  "rf-photonics": "wave",
  memory: "layers",
  "analog-adc": "pulse",
  "sensors-mems": "sensor",
};

const WHY_CHOOSE = [
  {
    number: "01",
    title: "Industry Experience",
    description:
      "Built on 25+ years of experience serving semiconductor component sourcing and technical inquiries.",
  },
  {
    number: "02",
    title: "Technical Product Knowledge",
    description:
      "Parameter-oriented component organization covering architecture, voltage, frequency, package, and temperature ratings.",
  },
  {
    number: "03",
    title: "Structured Component Catalog",
    description:
      "Unified taxonomy spanning compute, wide-bandgap power, RF, memory, analog converters, and sensing families.",
  },
  {
    number: "04",
    title: "Business-Focused Inquiry Support",
    description:
      "Streamlined quote request workflows capturing exact part numbers, target quantities, and project timelines.",
  },
  {
    number: "05",
    title: "Component Sourcing Assistance",
    description:
      "Dedicated direct contact channel to support engineering teams evaluating options and preparing purchasing inquiries.",
  },
];

export function AboutPage({ categories = [], onNavigate }) {
  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white pt-[68px]">
      {/* About Hero */}
      <section className="border-b border-[#E2E8F0] bg-[#F7F9FC] py-10 md:py-16">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="mb-5 text-[0.78rem] text-[#64748B]">
              <a href="/" onClick={(e) => go(e, "/")} className="hover:text-[#1749AD]">
                Home
              </a>
              <span className="mx-2 text-[#CBD5E1]">/</span>
              <span className="text-[#0B1929]">About Us</span>
            </nav>

            <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#1749AD]">
              About NAEMCON Semiconductors
            </p>
            <h1 className="m-0 mt-3 text-[clamp(2.15rem,4.2vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0B1929]">
              25+ Years of Experience in Semiconductor Solutions.
            </h1>
            <p className="m-0 mt-5 max-w-[54ch] text-[1rem] leading-[1.68] text-[#475569]">
              NAEMCON Semiconductors supports business and engineering customers with a focused
              component catalog, clear technical specifications, and responsive quote-based inquiry
              workflows across core electronic device families.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/products"
                onClick={(e) => go(e, "/products")}
                className="btn-soft inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#1749AD] px-6 text-[0.88rem] font-medium text-white hover:bg-[#123B8C] sm:w-auto"
              >
                Explore Products
              </a>
              <a
                href="/contact"
                onClick={(e) => go(e, "/contact")}
                className="btn-soft inline-flex h-11 w-full items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-6 text-[0.88rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD] sm:w-auto"
              >
                Contact Our Team
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="m-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#EDF1F5]">
              <img
                src={SITE_MEDIA.aboutHeroSilicon.src}
                alt={SITE_MEDIA.aboutHeroSilicon.alt}
                decoding="async"
                className="block aspect-[4/3] w-full object-cover object-center"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Prominent 25+ Years Experience Highlight (no fabricated secondary stats) */}
      <section className="border-b border-[#E2E8F0] bg-white py-14 md:py-20" aria-label="Experience highlight">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
                <span className="tabular-mono text-[clamp(4.2rem,9vw,6.8rem)] font-semibold leading-none tracking-[-0.04em] text-[#1749AD]">
                  25+
                </span>
                <span className="text-[1.08rem] font-semibold leading-tight text-[#0B1929]">
                  Years of
                  <br />
                  Experience
                </span>
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] pt-6 md:col-span-7 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <p className="m-0 text-[1.12rem] font-medium leading-[1.6] text-[#0B1929]">
                Established domain focus across electronic components, technical documentation
                clarity, and B2B quote workflows.
              </p>
              <p className="m-0 mt-3 max-w-[58ch] text-[0.94rem] leading-[1.66] text-[#475569]">
                Whether sourcing a specific part number or narrowing down device families by grade,
                package, and operating range, our platform is designed to help engineering and
                procurement teams move efficiently from discovery to inquiry.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Company Overview */}
      <section className="border-b border-[#E2E8F0] bg-[#F7F9FC] py-16 md:py-22" aria-labelledby="overview-heading">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <figure className="m-0 overflow-hidden rounded-2xl bg-[#0B1929]">
              <img
                src={SITE_MEDIA.packageBga.src}
                alt={SITE_MEDIA.packageBga.alt}
                loading="lazy"
                decoding="async"
                className="block aspect-[4/3] w-full object-cover object-center"
              />
              <figcaption className="border-t border-[#E2E8F0] bg-white px-4 py-2.5 text-[0.74rem] text-[#64748B]">
                {SITE_MEDIA.packageBga.caption}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={70} className="order-1 lg:order-2 lg:col-span-6">
            <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
              Company Overview
            </p>
            <h2
              id="overview-heading"
              className="m-0 mt-2 text-[clamp(1.7rem,2.8vw,2.2rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-[#0B1929]"
            >
              Built for clear component evaluation and quote-based purchasing.
            </h2>
            <p className="m-0 mt-4 text-[0.95rem] leading-[1.68] text-[#475569]">
              NAEMCON Semiconductors brings together semiconductor component expertise and a
              structured technical product catalog. Instead of cluttered storefronts or opaque
              ordering flows, teams get direct access to organized product families, key electrical
              and thermal parameters, and package information.
            </p>
            <p className="m-0 mt-3.5 text-[0.95rem] leading-[1.68] text-[#475569]">
              Every inquiry is handled through a straightforward B2B quote workflow — allowing
              buyers and engineers to submit exact part numbers, quantities, and requirements and
              connect directly with our team for next steps.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Product Focus & Component Families (uses real CATEGORIES data) */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 md:py-22" aria-labelledby="focus-heading">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[54ch]">
              <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
                Device Families
              </p>
              <h2
                id="focus-heading"
                className="m-0 mt-1.5 text-[clamp(1.7rem,2.8vw,2.2rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-[#0B1929]"
              >
                Product Focus &amp; Component Families
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => go(e, "/products")}
              className="group inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-[#1749AD] hover:text-[#123B8C]"
            >
              <span>Browse Full Catalog</span>
              <ArrowRightIcon size={14} className="arrow-nudge" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 45}>
                <a
                  href={`/products?category=${encodeURIComponent(cat.id)}`}
                  onClick={(e) => go(e, `/products?category=${encodeURIComponent(cat.id)}`)}
                  className="group flex h-full flex-col border-t border-[#E2E8F0] pt-5 transition-colors hover:border-[#1749AD]"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EDF3FA] text-[#1749AD] transition-colors group-hover:bg-[#1749AD] group-hover:text-white">
                      <CategoryIcon name={FAMILY_ICON_MAP[cat.id] || "chip"} size={18} />
                    </span>
                    <span className="tabular-mono text-[0.72rem] text-[#64748B]">
                      {cat.nodeRange}
                    </span>
                  </div>
                  <h3 className="m-0 text-[1.06rem] font-semibold text-[#0B1929] group-hover:text-[#1749AD]">
                    {cat.name}
                  </h3>
                  <p className="m-0 mt-1.5 text-[0.88rem] leading-[1.58] text-[#475569]">
                    {cat.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[0.8rem] font-medium text-[#1749AD]">
                    <span>View family</span>
                    <ArrowRightIcon size={13} className="arrow-nudge" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose NAEMCON */}
      <section className="border-b border-[#E2E8F0] bg-[#F7F9FC] py-16 md:py-22" aria-labelledby="why-heading">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-[54ch]">
            <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
              Capabilities
            </p>
            <h2
              id="why-heading"
              className="m-0 mt-1.5 text-[clamp(1.7rem,2.8vw,2.2rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-[#0B1929]"
            >
              Why Choose NAEMCON
            </h2>
          </Reveal>

          <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {WHY_CHOOSE.map((item, idx) => (
              <Reveal
                key={item.number}
                delay={idx * 40}
                className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="tabular-mono text-[0.78rem] font-semibold text-[#1749AD] md:col-span-1">
                  {item.number}
                </span>
                <h3 className="m-0 text-[1.06rem] font-semibold text-[#0B1929] md:col-span-4">
                  {item.title}
                </h3>
                <p className="m-0 text-[0.92rem] leading-[1.6] text-[#475569] md:col-span-7">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#EDF3FA] px-7 py-10 sm:px-10 md:flex-row md:items-center md:py-12">
            <div className="max-w-[54ch]">
              <h2 className="m-0 text-[clamp(1.45rem,2.4vw,1.9rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0B1929]">
                Ready to discuss a component requirement?
              </h2>
              <p className="m-0 mt-2 text-[0.94rem] leading-[1.6] text-[#475569]">
                Explore the catalog, reach our team directly, or submit a structured quote request.
              </p>
            </div>

            <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="/products"
                onClick={(e) => go(e, "/products")}
                className="btn-soft inline-flex h-11 items-center justify-center rounded-lg border border-[#CBD8EA] bg-white px-5 text-[0.86rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
              >
                Explore Products
              </a>
              <a
                href="/contact"
                onClick={(e) => go(e, "/contact")}
                className="btn-soft inline-flex h-11 items-center justify-center rounded-lg border border-[#CBD8EA] bg-white px-5 text-[0.86rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
              >
                Contact Our Team
              </a>
              <a
                href="/request-quote"
                onClick={(e) => go(e, "/request-quote")}
                className="btn-soft group inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[#1749AD] px-5 text-[0.86rem] font-medium text-white hover:bg-[#123B8C]"
              >
                <span>Request a Quote</span>
                <ArrowRightIcon size={14} className="arrow-nudge" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
