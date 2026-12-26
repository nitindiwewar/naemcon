import React from "react";
import { BrandMark } from "./Icons.jsx";

export function Footer({ categories, onNavigate }) {
  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };
  return (
    <footer className="no-print border-t border-white/10 bg-navy-deep pb-6 pt-10 text-ink-inverse">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 border-b border-white/10 px-3 pb-7 sm:grid-cols-2 sm:px-5 lg:grid-cols-[1.45fr_1fr_0.9fr_1.15fr] lg:px-7">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2.5">
            <BrandMark size={28} inverse />
            <span className="flex flex-col leading-[1.1]">
              <strong className="font-display text-[1.08rem] font-normal tracking-[0.09em] text-white">
                NAEMCON
              </strong>
              <small className="text-[0.6rem] font-medium uppercase tracking-[0.09em] text-gold-dark">
                Semiconductor
              </small>
            </span>
          </div>
          <p className="mt-4 max-w-[34ch] text-[0.84rem] font-normal leading-[1.6] text-ink-inverse-muted">
            Reference semiconductor catalog covering compute, power, RF, memory, precision analog,
            and MEMS devices with local quote drafting.
          </p>
        </div>

        <div className="min-w-0">
          <h4 className="m-0 mb-3.5 font-sans text-[0.74rem] font-medium uppercase tracking-[0.14em] text-gold-dark">
            Categories
          </h4>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {categories.map((cat) => (
              <li key={cat.id}>
                <a
                  href={`/products?category=${encodeURIComponent(cat.id)}`}
                  className="text-[0.85rem] text-ink-inverse-muted transition-colors hover:text-white"
                  onClick={(e) => go(e, `/products?category=${encodeURIComponent(cat.id)}`)}
                >
                  {cat.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <h4 className="m-0 mb-3.5 font-sans text-[0.74rem] font-medium uppercase tracking-[0.14em] text-gold-dark">
            Navigation
          </h4>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            <li><a href="/" onClick={(e) => go(e, "/")} className="text-[0.85rem] text-ink-inverse-muted transition-colors hover:text-white">Home</a></li>
            <li><a href="/products" onClick={(e) => go(e, "/products")} className="text-[0.85rem] text-ink-inverse-muted transition-colors hover:text-white">Products</a></li>
            <li><a href="/applications" onClick={(e) => go(e, "/applications")} className="text-[0.85rem] text-ink-inverse-muted transition-colors hover:text-white">Applications</a></li>
            <li><a href="/tools" onClick={(e) => go(e, "/tools")} className="text-[0.85rem] text-ink-inverse-muted transition-colors hover:text-white">Engineering Tools</a></li>
            <li><a href="/manufacturers" onClick={(e) => go(e, "/manufacturers")} className="text-[0.85rem] text-ink-inverse-muted transition-colors hover:text-white">Manufacturers</a></li>
            <li><a href="/request-quote" onClick={(e) => go(e, "/request-quote")} className="text-[0.85rem] text-ink-inverse-muted transition-colors hover:text-white">Request Quote</a></li>
          </ul>
        </div>

        <div className="min-w-0">
          <h4 className="m-0 mb-3.5 font-sans text-[0.74rem] font-medium uppercase tracking-[0.14em] text-gold-dark">
            Notice
          </h4>
          <p className="m-0 max-w-[34ch] text-[0.82rem] leading-[1.6] text-ink-inverse-muted">
            Parts, specifications, reference pricing, and supplier profiles are sample catalog data.
            Quote drafts stay local to your browser and are never transmitted as live orders.
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-3 pt-5 text-[0.76rem] text-[#8da5c2] sm:px-5 md:px-7">
        <span>© {new Date().getFullYear()} NAEMCON Semiconductor</span>
        <span className="tabular-mono">
          View-only catalog · Local RFQ drafts · Photos: Unsplash &amp; Wikimedia CC0
        </span>
      </div>
    </footer>
  );
}
