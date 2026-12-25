import React from "react";

export function BrandTicker({ categories, manufacturers }) {
  const items = [
    ...categories.map((c) => `${c.shortName} · ${c.nodeRange}`),
    ...manufacturers.map((m) => m.name),
  ];

  const renderGroup = (suffix) => (
    <div className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={suffix === "b"}>
      {items.map((label, idx) => (
        <React.Fragment key={`${suffix}-${idx}`}>
          <span className="tabular-mono whitespace-nowrap text-[0.76rem] font-medium uppercase tracking-[0.09em] text-[#d6e3f2]">
            {label}
          </span>
          <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-dark/80" aria-hidden="true" />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      className="marquee-viewport relative overflow-x-clip border-y border-white/10 bg-[#09172b] py-3"
      aria-label="Semiconductor families and manufacturers"
    >
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee-left">
          {renderGroup("a")}
          {renderGroup("b")}
        </div>
      </div>
    </div>
  );
}

export function PartNumberTicker({ products, onNavigate }) {
  const go = (e, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(`/products/${encodeURIComponent(id)}`);
  };

  const renderGroup = (suffix) => (
    <div className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={suffix === "b"}>
      {products.map((p) => (
        <a
          key={`${suffix}-${p.id}`}
          href={`/products/${encodeURIComponent(p.id)}`}
          tabIndex={suffix === "b" ? -1 : 0}
          onClick={(e) => go(e, p.id)}
          className="tabular-mono whitespace-nowrap rounded-full border border-line bg-paper px-3.5 py-1.5 text-[0.74rem] font-medium text-navy transition-colors hover:border-gold-dark hover:bg-gold-wash hover:text-gold-text"
        >
          {p.partNumber}
        </a>
      ))}
    </div>
  );

  return (
    <div
      className="marquee-viewport relative overflow-x-clip border-b border-line bg-white py-3.5"
      aria-label="Quick part number ticker"
    >
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee-right">
          {renderGroup("a")}
          {renderGroup("b")}
        </div>
      </div>
    </div>
  );
}
