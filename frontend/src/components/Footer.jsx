import React from "react";
import { CONTACT_CONFIG } from "../data/contact.js";

export function Footer({ categories, onNavigate }) {
  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="no-print border-t border-[#E2E8F0] bg-[#F7F9FC] text-[#0B1929]">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <a
            href="/"
            onClick={(e) => go(e, "/")}
            className="inline-flex items-center gap-2.5"
            aria-label="NAEMCON Semiconductor Distributor home"
          >
            <img
              src="/images/naemcon-mark.png"
              alt=""
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              className="block h-10 w-auto shrink-0 object-contain"
            />
            <img
              src="/images/naemcon-wordmark.png"
              alt="NAEMCON Semiconductor Distributor"
              loading="lazy"
              decoding="async"
              className="block h-[27px] w-auto shrink-0 object-contain"
            />
          </a>
          <p className="mt-4 max-w-[34ch] text-[0.86rem] leading-[1.6] text-[#475569]">
            Semiconductor and electronic component catalog covering compute, power, RF, memory,
            analog, and sensing families.
          </p>
          <a
            href="/request-quote"
            onClick={(e) => go(e, "/request-quote")}
            className="btn-soft mt-5 inline-flex h-9 items-center rounded-lg bg-[#1749AD] px-4 text-[0.8rem] font-medium text-white hover:bg-[#123B8C]"
          >
            RFQ Form
          </a>
        </div>

        <div>
          <h4 className="m-0 mb-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
            Navigation
          </h4>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[0.85rem]">
            <li>
              <a href="/" onClick={(e) => go(e, "/")} className="text-[#475569] hover:text-[#1749AD]">
                Home
              </a>
            </li>
            <li>
              <a href="/products" onClick={(e) => go(e, "/products")} className="text-[#475569] hover:text-[#1749AD]">
                Products
              </a>
            </li>
            <li>
              <a href="/manufacturers" onClick={(e) => go(e, "/manufacturers")} className="text-[#475569] hover:text-[#1749AD]">
                Manufacturers
              </a>
            </li>
            <li>
              <a href="/datasheet-ai" onClick={(e) => go(e, "/datasheet-ai")} className="text-[#475569] hover:text-[#1749AD]">
                Datasheet AI
              </a>
            </li>
            <li>
              <a href="/about" onClick={(e) => go(e, "/about")} className="text-[#475569] hover:text-[#1749AD]">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" onClick={(e) => go(e, "/contact")} className="text-[#475569] hover:text-[#1749AD]">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/admin" onClick={(e) => go(e, "/admin")} className="text-[#64748B] hover:text-[#1749AD]">
                Admin Inventory
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="m-0 mb-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
            Categories
          </h4>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[0.85rem]">
            {categories.map((cat) => (
              <li key={cat.id}>
                <a
                  href={`/products?category=${encodeURIComponent(cat.id)}`}
                  onClick={(e) => go(e, `/products?category=${encodeURIComponent(cat.id)}`)}
                  className="text-[#475569] hover:text-[#1749AD]"
                >
                  {cat.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="m-0 mb-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
            Contact
          </h4>
          <div className="space-y-2 text-[0.85rem] text-[#475569]">
            {CONTACT_CONFIG.email ? (
              <p className="m-0">
                <a href={`mailto:${CONTACT_CONFIG.email}`} className="hover:text-[#1749AD]">
                  {CONTACT_CONFIG.email}
                </a>
              </p>
            ) : (
              <p className="m-0">
                <a href="/contact" onClick={(e) => go(e, "/contact")} className="hover:text-[#1749AD]">
                  Send an inquiry via Contact Us
                </a>
              </p>
            )}
            {CONTACT_CONFIG.phone && (
              <p className="m-0">
                <a href={`tel:${CONTACT_CONFIG.phone.replace(/[^\d+]/g, "")}`} className="hover:text-[#1749AD]">
                  {CONTACT_CONFIG.phone}
                </a>
              </p>
            )}
            {CONTACT_CONFIG.address && (
              <p className="m-0 leading-[1.55]">{CONTACT_CONFIG.address}</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-[#E2E8F0]">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2 px-4 pb-20 pt-5 text-[0.78rem] text-[#64748B] sm:px-6 sm:py-5 lg:px-8">
          <span>© {new Date().getFullYear()} NAEMCON Semiconductors. All rights reserved.</span>
          <span>Reference catalog data · Pricing on request</span>
        </div>
      </div>
    </footer>
  );
}
