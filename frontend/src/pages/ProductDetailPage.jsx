import React, { useState, useEffect } from "react";
import { getProductMedia } from "../data/media.js";
import { formatCurrency } from "../utils/pricing.js";
import { TemperatureRangeBar, VolumePricingChart } from "../components/ProductCharts.jsx";
import { ArrowRightIcon, CloseIcon } from "../components/Icons.jsx";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "specs", label: "Specifications" },
  { id: "pricing", label: "Volume Tiers" },
  { id: "manufacturer", label: "Manufacturer" },
];

export function ProductDetailPage({
  product,
  category,
  manufacturer,
  relatedProducts,
  onNavigate,
  onOpenAssistant,
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [copiedField, setCopiedField] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveTab("overview");
    setLightboxOpen(false);
    setCopiedField("");
  }, [product?.id]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen]);

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const copyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopiedField(key);
    window.setTimeout(() => setCopiedField(""), 1800);
  };

  if (!product) {
    return (
      <section className="py-16 pt-[124px]">
        <div className="mx-auto max-w-[680px] px-4 text-center">
          <span className="tabular-mono mb-2 inline-block text-[0.75rem] font-bold uppercase tracking-[0.14em] text-gold-text">
            Part Not Found
          </span>
          <h1 className="m-0 mb-3 font-display text-[2rem] font-bold text-navy">
            Sample part number not found
          </h1>
          <p className="m-0 mb-6 text-[0.96rem] text-ink-secondary">
            We could not find a matching part in the local catalog. Return to Products to browse all
            available entries.
          </p>
          <a
            href="/products"
            onClick={(e) => go(e, "/products")}
            className="btn-motion inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-[0.9rem] font-semibold text-white hover:bg-brand-hover"
          >
            Back to All Products
          </a>
        </div>
      </section>
    );
  }

  const isLimited = product.sampleStatus !== "Sample Available";
  const specEntries = Object.entries(product.specs || {});
  const media = getProductMedia(product);
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/products/${encodeURIComponent(product.id)}`
      : `/products/${encodeURIComponent(product.id)}`;

  return (
    <div className="bg-white pt-[68px]">
      {/* Breadcrumb bar */}
      <div className="no-print border-b border-[#E2E8F0] bg-[#F7F9FC] text-[#64748B]">
        <div className="mx-auto max-w-[1360px] px-4 py-3 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[0.78rem]">
            <a href="/" onClick={(e) => go(e, "/")} className="hover:text-[#1749AD] hover:underline">
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a href="/products" onClick={(e) => go(e, "/products")} className="hover:text-[#1749AD] hover:underline">
              Products
            </a>
            {category && (
              <>
                <span aria-hidden="true">/</span>
                <a
                  href={`/products?category=${encodeURIComponent(category.id)}`}
                  onClick={(e) => go(e, `/products?category=${encodeURIComponent(category.id)}`)}
                  className="hover:text-[#1749AD] hover:underline"
                >
                  {category.shortName}
                </a>
              </>
            )}
            <span aria-hidden="true">/</span>
            <span className="tabular-mono font-medium text-[#0B1929]" aria-current="page">
              {product.partNumber}
            </span>
          </nav>
        </div>
      </div>

      {/* Main technical part header & tabbed detail view */}
      <section className="py-8 md:py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Identity header */}
          <div className="mb-8 flex flex-wrap items-start justify-between gap-6 border-b border-line pb-7">
            <div className="min-w-0">
              <div className="mb-2.5 flex flex-wrap items-center gap-2">
                <span className="tabular-mono rounded-full border border-line-strong bg-paper px-2.5 py-0.5 text-[0.7rem] font-semibold text-navy">
                  {product.badge}
                </span>
                <span
                  className={`tabular-mono inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold ${
                    isLimited ? "bg-warn-wash text-warn" : "bg-ok-wash text-ok"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                  {product.sampleStatus}
                </span>
                <span className="tabular-mono text-[0.74rem] text-ink-muted">
                  {product.leadTime}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <p className="tabular-mono m-0 text-[0.95rem] font-bold tracking-[0.03em] text-gold-text">
                  {product.partNumber}
                </p>
                <button
                  type="button"
                  onClick={() => copyText("mpn", product.partNumber)}
                  className="no-print tabular-mono rounded-full border border-line bg-paper px-2.5 py-0.5 text-[0.68rem] font-medium text-ink-secondary hover:border-brand hover:text-brand"
                >
                  {copiedField === "mpn" ? "Copied MPN ✓" : "Copy MPN"}
                </button>
              </div>

              <h1 className="m-0 mt-1.5 font-display text-[clamp(1.75rem,3.4vw,2.45rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-navy">
                {product.name}
              </h1>

              {manufacturer && (
                <p className="m-0 mt-2 text-[0.88rem] text-ink-secondary">
                  Manufacturer:{" "}
                  <a
                    href={`/products?manufacturer=${encodeURIComponent(manufacturer.id)}`}
                    onClick={(e) =>
                      go(e, `/products?manufacturer=${encodeURIComponent(manufacturer.id)}`)
                    }
                    className="font-semibold text-brand hover:text-navy hover:underline"
                  >
                    {manufacturer.name}
                  </a>{" "}
                  <span className="text-ink-muted">· {manufacturer.region}</span>
                </p>
              )}
            </div>

            <div className="no-print flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => copyText("link", shareUrl)}
                className="btn-soft rounded-full border border-line-strong bg-white px-4 py-2 text-[0.82rem] font-semibold text-navy hover:border-brand hover:text-brand"
              >
                {copiedField === "link" ? "Link Copied ✓" : "Copy Link"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-soft rounded-full border border-line-strong bg-white px-4 py-2 text-[0.82rem] font-semibold text-navy hover:border-brand hover:text-brand"
              >
                Print / PDF Summary
              </button>
              {onOpenAssistant && (
                <button
                  type="button"
                  onClick={onOpenAssistant}
                  className="btn-soft rounded-full border border-[#CBD8EA] bg-[#EDF3FA] px-4 py-2 text-[0.82rem] font-semibold text-[#1749AD] hover:bg-[#1749AD] hover:text-white"
                >
                  Ask Datasheet AI
                </button>
              )}
              <a
                href={`/request-quote?part=${encodeURIComponent(product.id)}`}
                onClick={(e) => go(e, `/request-quote?part=${encodeURIComponent(product.id)}`)}
                className="btn-soft group inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1749AD] px-5 py-2.5 text-[0.84rem] font-medium text-white hover:bg-[#123B8C]"
              >
                <span>RFQ Form</span>
                <ArrowRightIcon size={14} className="arrow-nudge" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            {/* Left column: clickable photo with zoom + summary box */}
            <div className="min-w-0 space-y-5">
              <figure className="m-0 overflow-hidden rounded-2xl border border-line bg-navy-deep shadow-[0_12px_32px_rgba(12,31,58,0.08)]">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden text-left"
                  aria-label="Open full-screen photo preview"
                >
                  <img
                    src={media.src}
                    alt={media.alt}
                    decoding="async"
                    className="block h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/55 via-transparent to-transparent"
                  />
                  <span className="no-print tabular-mono pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/25 bg-[#071222]/90 px-3 py-1 text-[0.68rem] text-white">
                    Click to zoom ⤢
                  </span>
                </button>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-white px-4 py-2.5 text-[0.75rem] text-ink-muted">
                  <span>Representative category photography</span>
                  <span className="tabular-mono font-semibold text-navy">{product.package}</span>
                </figcaption>
              </figure>

              {/* At-a-glance summary attributes */}
              <div className="rounded-xl border border-line bg-paper p-4">
                <h2 className="m-0 mb-3 font-display text-[0.98rem] font-semibold text-navy">
                  Package &amp; Classification
                </h2>
                <dl className="m-0 space-y-2 text-[0.82rem]">
                  <div className="flex flex-wrap justify-between gap-2 border-b border-line pb-2">
                    <dt className="text-ink-muted">Part Number</dt>
                    <dd className="tabular-mono m-0 font-semibold text-navy">{product.partNumber}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 border-b border-line pb-2">
                    <dt className="text-ink-muted">Category</dt>
                    <dd className="m-0 font-medium text-navy">{category?.name || product.category}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 border-b border-line pb-2">
                    <dt className="text-ink-muted">Grade</dt>
                    <dd className="m-0 font-medium text-navy">{product.grade}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 border-b border-line pb-2">
                    <dt className="text-ink-muted">Package / Mount</dt>
                    <dd className="tabular-mono m-0 text-navy">
                      {product.package} · {product.mount}
                    </dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="text-ink-muted">Lead Time Note</dt>
                    <dd className="tabular-mono m-0 text-gold-text">{product.leadTime}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-gold-border bg-gold-wash p-4">
                <span className="tabular-mono mb-1 inline-block text-[0.68rem] font-semibold uppercase tracking-[0.07em] text-gold-text">
                  Documentation Note
                </span>
                <p className="m-0 text-[0.8rem] leading-[1.58] text-ink-secondary">
                  {product.datasheetNote} No external manufacturer PDF datasheet is attached. Use{" "}
                  <strong>Print / PDF Summary</strong> above to export a clean reference sheet from
                  these parameters.
                </p>
              </div>
            </div>

            {/* Right column: Tabbed content on screen; full sections on print */}
            <div className="min-w-0">
              <div
                className="no-print no-scrollbar mb-6 flex flex-nowrap gap-1.5 overflow-x-auto border-b border-line pb-3 sm:flex-wrap sm:overflow-visible"
                role="tablist"
                aria-label="Product detail sections"
              >
                {TABS.map((tab) => {
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`shrink-0 rounded-full px-4 py-2 text-[0.84rem] font-semibold transition-colors sm:py-1.5 ${
                        isActive
                          ? "bg-navy text-white"
                          : "border border-line bg-paper text-ink-secondary hover:border-brand hover:text-navy"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Overview tab */}
              <div className={`${activeTab === "overview" ? "animate-panel-in block" : "hidden print:block"} space-y-6`}>
                <div>
                  <h2 className="m-0 mb-2 font-display text-[1.2rem] font-semibold text-navy">
                    Product Description
                  </h2>
                  <p className="m-0 text-[0.96rem] leading-[1.66] text-ink-secondary">
                    {product.summary}
                  </p>
                  {category?.uses && (
                    <p className="m-0 mt-3 text-[0.88rem] leading-[1.6] text-ink-secondary">
                      <strong className="text-navy">Typical family uses:</strong> {category.uses}
                    </p>
                  )}
                </div>

                <dl className="m-0 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(product.keySpecs || []).map((spec) => (
                    <div key={spec.label} className="rounded-xl border border-line bg-paper px-4 py-3">
                      <dt className="text-[0.7rem] font-medium uppercase tracking-[0.05em] text-ink-muted">
                        {spec.label}
                      </dt>
                      <dd className="tabular-mono m-0 mt-1 text-[0.94rem] font-semibold text-navy">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <TemperatureRangeBar specs={product.specs} />

                <div className="no-print rounded-xl border border-brand-border bg-brand-wash p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="m-0 font-display text-[1.06rem] font-semibold text-navy">
                        Prepare a quote draft for{" "}
                        <span className="tabular-mono text-gold-text">{product.partNumber}</span>
                      </h3>
                      <p className="m-0 mt-1 text-[0.82rem] text-ink-secondary">
                        Opens the RFQ Form with this part pre-selected.
                      </p>
                    </div>
                    <a
                      href={`/request-quote?part=${encodeURIComponent(product.id)}`}
                      onClick={(e) => go(e, `/request-quote?part=${encodeURIComponent(product.id)}`)}
                      className="btn-motion group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-[0.84rem] font-semibold text-white hover:bg-brand"
                    >
                      Open Quote Draft <ArrowRightIcon size={14} className="arrow-nudge" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Specifications tab */}
              <div className={`${activeTab === "specs" ? "animate-panel-in block" : "hidden print:mt-6 print:block"} space-y-5`}>
                <h2 className="m-0 font-display text-[1.2rem] font-semibold text-navy">
                  Technical Specifications
                </h2>
                <div className="overflow-x-auto rounded-xl border border-line bg-white">
                  <table className="w-full border-collapse text-[0.86rem]">
                    <thead>
                      <tr className="bg-paper text-left text-[0.72rem] font-semibold uppercase tracking-[0.05em] text-navy">
                        <th scope="col" className="border-b border-line px-4 py-2.5">
                          Parameter
                        </th>
                        <th scope="col" className="border-b border-line px-4 py-2.5">
                          Reference Value
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {specEntries.map(([key, value], idx) => (
                        <tr key={key} className={idx % 2 === 1 ? "bg-paper/60" : "bg-white"}>
                          <th
                            scope="row"
                            className="border-b border-line px-4 py-2.5 text-left font-medium text-ink-secondary"
                          >
                            {key}
                          </th>
                          <td className="tabular-mono border-b border-line px-4 py-2.5 font-medium text-navy">
                            {value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <TemperatureRangeBar specs={product.specs} />
              </div>

              {/* Volume Tiers tab */}
              <div className={`${activeTab === "pricing" ? "animate-panel-in block" : "hidden print:mt-6 print:block"} space-y-5`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="m-0 font-display text-[1.2rem] font-semibold text-navy">
                    Indicative Reference Volume Tiers
                  </h2>
                  <span className="tabular-mono text-[0.74rem] text-gold-text">
                    Indicative reference only (USD)
                  </span>
                </div>

                {Array.isArray(product.pricingTiers) && product.pricingTiers.length > 0 ? (
                  <>
                    <VolumePricingChart tiers={product.pricingTiers} />

                    <div className="overflow-x-auto rounded-xl border border-line bg-white">
                      <table className="w-full border-collapse text-[0.86rem]">
                        <thead>
                          <tr className="bg-paper text-left text-[0.72rem] font-semibold uppercase tracking-[0.05em] text-navy">
                            <th scope="col" className="border-b border-line px-4 py-2.5">
                              Quantity Break
                            </th>
                            <th scope="col" className="border-b border-line px-4 py-2.5 text-right">
                              Ref. Unit Price (USD)
                            </th>
                            <th scope="col" className="border-b border-line px-4 py-2.5 text-right">
                              Extended Total
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {product.pricingTiers.map((tier) => (
                            <tr key={tier.minQty}>
                              <td className="tabular-mono border-b border-line px-4 py-2.5">
                                {tier.minQty}+ units
                              </td>
                              <td className="tabular-mono border-b border-line px-4 py-2.5 text-right font-semibold text-navy">
                                {formatCurrency(tier.unitPrice)}
                              </td>
                              <td className="tabular-mono border-b border-line px-4 py-2.5 text-right text-ink-secondary">
                                {formatCurrency(tier.unitPrice * tier.minQty)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                ) : (
                  <p className="m-0 rounded-xl border border-line bg-paper px-4 py-5 text-[0.88rem] text-ink-secondary">
                    Pricing tiers are available on request via the RFQ Form.
                  </p>
                )}
              </div>

              {/* Manufacturer tab */}
              <div className={`${activeTab === "manufacturer" ? "animate-panel-in block" : "hidden print:mt-6 print:block"}`}>
                {manufacturer ? (
                  <div className="rounded-xl border border-t-2 border-line border-t-navy bg-paper p-6">
                    <span className="tabular-mono text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-gold-text">
                      Manufacturer Profile
                    </span>
                    <h2 className="m-0 mt-1 font-display text-[1.4rem] font-semibold text-navy">
                      {manufacturer.name}
                    </h2>
                    <p className="m-0 mt-3 text-[0.9rem] leading-[1.64] text-ink-secondary">
                      {manufacturer.description}
                    </p>
                    <dl className="m-0 mt-5 grid grid-cols-1 gap-3 border-t border-line pt-4 sm:grid-cols-2">
                      <div>
                        <dt className="text-[0.72rem] text-ink-muted">Region</dt>
                        <dd className="m-0 mt-0.5 font-semibold text-navy">{manufacturer.region}</dd>
                      </div>
                      <div>
                        <dt className="text-[0.72rem] text-ink-muted">Process Focus</dt>
                        <dd className="tabular-mono m-0 mt-0.5 font-medium text-brand-mid">
                          {manufacturer.processFocus}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[0.72rem] text-ink-muted">Primary Line</dt>
                        <dd className="m-0 mt-0.5 font-medium text-navy">{manufacturer.focus}</dd>
                      </div>
                      <div>
                        <dt className="text-[0.72rem] text-ink-muted">Reference Notes</dt>
                        <dd className="tabular-mono m-0 mt-0.5 text-gold-text">
                          {manufacturer.certifications}
                        </dd>
                      </div>
                    </dl>
                    <div className="no-print mt-6">
                      <a
                        href={`/products?manufacturer=${encodeURIComponent(manufacturer.id)}`}
                        onClick={(e) =>
                          go(e, `/products?manufacturer=${encodeURIComponent(manufacturer.id)}`)
                        }
                        className="btn-motion group inline-flex items-center gap-1.5 rounded-full bg-navy px-5 py-2 text-[0.84rem] font-semibold text-white hover:bg-brand"
                      >
                        Browse {manufacturer.shortName} Parts <ArrowRightIcon size={14} className="arrow-nudge" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <p className="text-ink-muted">Manufacturer profile unavailable.</p>
                )}
              </div>
            </div>
          </div>

          {/* Similar / Cross-Reference Parts (minimal card face with Details button) */}
          {relatedProducts.length > 0 && (
            <div className="no-print mt-8 border-t border-line pt-7">
              <h2 className="m-0 mb-5 font-display text-[1.3rem] font-semibold text-navy">
                Related &amp; Cross-Reference Parts
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProducts.map((rel) => (
                  <article
                    key={rel.id}
                    className="card-motion flex min-w-0 flex-col justify-between rounded-2xl border border-line bg-paper p-5 hover:border-brand hover:bg-white"
                  >
                    <div>
                      <span className="tabular-mono text-[0.76rem] font-medium text-gold-text">
                        {rel.partNumber}
                      </span>
                      <h3 className="m-0 mb-4 mt-1 font-display text-[1.04rem] font-semibold text-navy">
                        {rel.name}
                      </h3>
                    </div>
                    <a
                      href={`/products/${encodeURIComponent(rel.id)}`}
                      onClick={(e) => go(e, `/products/${encodeURIComponent(rel.id)}`)}
                      className="btn-soft inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-wash px-3.5 py-1.5 text-[0.8rem] font-semibold text-brand hover:bg-navy hover:text-white"
                    >
                      View Details <ArrowRightIcon size={13} className="arrow-nudge" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox modal */}
      {lightboxOpen && (
        <div
          className="no-print animate-backdrop-in fixed inset-0 z-[110] flex items-center justify-center bg-[#060f1d]/92 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen product image preview"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
        >
          <div className="animate-modal-pop relative w-full max-w-[960px] overflow-hidden rounded-2xl border border-white/15 bg-[#071222] shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#071222]/80 text-white hover:border-gold-dark hover:text-gold-dark"
            >
              <CloseIcon size={16} />
            </button>
            <img
              src={media.src}
              alt={media.alt}
              className="block max-h-[82vh] w-full object-contain"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3 text-[0.78rem] text-[#c7d9ee]">
              <span className="tabular-mono font-semibold text-[#93C5FD]">{product.partNumber}</span>
              <span>Representative category photography · {product.package}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
