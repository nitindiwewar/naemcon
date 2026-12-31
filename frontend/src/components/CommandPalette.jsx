import React, { useState, useEffect, useMemo, useRef } from "react";
import { SearchIcon, CloseIcon, ArrowRightIcon } from "./Icons.jsx";
import { APPLICATIONS } from "../data/applications.js";

const QUICK_PAGES = [
  { id: "page-home", title: "Home", subtitle: "Landing overview & featured catalog", path: "/", group: "Pages" },
  { id: "page-products", title: "Products Catalog", subtitle: "Browse all reference components", path: "/products", group: "Pages" },
  { id: "page-apps", title: "Applications Hub", subtitle: "Interactive system block diagrams", path: "/applications", group: "Pages" },
  { id: "page-tools", title: "Engineering Tools", subtitle: "Power loss, ADC, RC & cost calculators", path: "/tools", group: "Pages" },
  { id: "page-mfr", title: "Manufacturers", subtitle: "Line card brands & logo directory", path: "/manufacturers", group: "Pages" },
  { id: "page-ai", title: "Datasheet AI", subtitle: "Ask verified specs for any part number", path: "/datasheet-ai", group: "Pages" },
  { id: "page-admin", title: "Admin Inventory", subtitle: "Add or modify product details and stock", path: "/admin", group: "Pages" },
  { id: "page-rfq", title: "RFQ Form", subtitle: "Submit part numbers and quantities", path: "/request-quote", group: "Pages" },
];

export function CommandPalette({
  open,
  onClose,
  products,
  manufacturers,
  onNavigate,
}) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setActiveIdx(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = "";
    };
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const allItems = [
      ...products.map((p) => ({
        id: `part-${p.id}`,
        title: p.name,
        subtitle: `${p.partNumber} · ${p.package}`,
        path: `/products/${encodeURIComponent(p.id)}`,
        group: "Parts",
        searchText: `${p.partNumber} ${p.name} ${p.category} ${p.subcategory || ""} ${p.grade} ${p.package} ${(p.tags || []).join(" ")}`.toLowerCase(),
      })),
      ...APPLICATIONS.map((app) => ({
        id: `app-${app.id}`,
        title: app.title,
        subtitle: app.categoryTag,
        path: `/applications?system=${encodeURIComponent(app.id)}`,
        group: "Applications",
        searchText: `${app.title} ${app.shortTitle} ${app.categoryTag} ${app.summary}`.toLowerCase(),
      })),
      ...manufacturers.map((m) => ({
        id: `mfr-${m.id}`,
        title: m.name,
        subtitle: `${m.region} · ${m.processFocus}`,
        path: `/products?manufacturer=${encodeURIComponent(m.id)}`,
        group: "Manufacturers",
        searchText: `${m.name} ${m.region} ${m.focus} ${m.processFocus}`.toLowerCase(),
      })),
      ...QUICK_PAGES.map((pg) => ({
        ...pg,
        searchText: `${pg.title} ${pg.subtitle}`.toLowerCase(),
      })),
    ];

    if (!q) {
      return [
        ...QUICK_PAGES,
        ...products.slice(0, 5).map((p) => ({
          id: `part-${p.id}`,
          title: p.name,
          subtitle: `${p.partNumber} · ${p.package}`,
          path: `/products/${encodeURIComponent(p.id)}`,
          group: "Parts",
        })),
      ];
    }

    return allItems.filter((item) => item.searchText.includes(q)).slice(0, 14);
  }, [query, products, manufacturers]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  const choose = (item) => {
    if (!item) return;
    onClose();
    onNavigate(item.path);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[activeIdx]) {
      e.preventDefault();
      choose(results[activeIdx]);
    }
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-[100] flex items-start justify-center bg-[#060f1d]/80 px-4 pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search command palette"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="animate-modal-pop w-full max-w-[620px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <SearchIcon size={18} className="shrink-0 text-brand-mid" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search parts, MPNs, applications, manufacturers, tools..."
            className="w-full min-w-0 border-0 bg-transparent text-[0.95rem] text-navy outline-none placeholder:text-ink-muted"
            aria-label="Search catalog and pages"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-paper text-ink-secondary hover:border-brand hover:text-navy"
          >
            <CloseIcon size={14} />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="m-0 px-4 py-8 text-center text-[0.88rem] text-ink-muted">
              No matching parts, applications, or tools for “{query}”.
            </p>
          ) : (
            <ul className="m-0 list-none space-y-0.5 p-0" role="listbox">
              {results.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <li key={item.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => choose(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        isActive ? "bg-brand-wash text-navy" : "text-ink hover:bg-paper"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-[0.9rem] font-semibold text-navy">
                            {item.title}
                          </span>
                          <span className="tabular-mono shrink-0 rounded-full border border-line bg-paper px-2 py-0.5 text-[0.65rem] font-medium text-gold-text">
                            {item.group}
                          </span>
                        </div>
                        <span className="tabular-mono block truncate text-[0.75rem] text-ink-muted">
                          {item.subtitle}
                        </span>
                      </div>
                      <ArrowRightIcon
                        size={14}
                        className={`shrink-0 ${isActive ? "text-brand" : "text-ink-muted"}`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-paper px-4 py-2 text-[0.72rem] text-ink-muted">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="tabular-mono rounded border border-line-strong bg-white px-1.5 py-0.5 text-[0.68rem]">↑↓</kbd> navigate
            </span>
            <span>
              <kbd className="tabular-mono rounded border border-line-strong bg-white px-1.5 py-0.5 text-[0.68rem]">Enter</kbd> open
            </span>
            <span>
              <kbd className="tabular-mono rounded border border-line-strong bg-white px-1.5 py-0.5 text-[0.68rem]">Esc</kbd> close
            </span>
          </div>
          <span className="tabular-mono">Quick Finder</span>
        </div>
      </div>
    </div>
  );
}
