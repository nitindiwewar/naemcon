import React, { useEffect, useRef, useState } from "react";
import { BROWSE_CATEGORIES, buildCategoryHref } from "../data/categories.js";
import { BrandMark, MenuIcon, CloseIcon } from "./Icons.jsx";
import { CategoryIcon } from "./CategoryIcon.jsx";

export function Header({ currentPath, onNavigate, onMenuToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const closeTimerRef = useRef(0);

  const isHome = currentPath === "/";
  const useSolidSurface = scrolled || !isHome || productsOpen || menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    onMenuToggle?.(menuOpen);
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen, onMenuToggle]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setProductsOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setProductsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
    setMobileProductsOpen(false);
  }, [currentPath]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = 0;
    }
  };

  const openProducts = () => {
    clearCloseTimer();
    setProductsOpen(true);
  };

  const scheduleCloseProducts = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setProductsOpen(false), 140);
  };

  const handleNav = (e, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    clearCloseTimer();
    setMenuOpen(false);
    setProductsOpen(false);
    onNavigate(href);
  };

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products", hasMenu: true },
    { href: "/manufacturers", label: "Manufacturers" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact Us" },
  ];

  const isProductsActive =
    currentPath === "/products" || currentPath.startsWith("/products/");

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleCloseProducts}
      className={`no-print fixed inset-x-0 top-0 z-50 h-[68px] transition-colors duration-250 ${
        useSolidSurface
          ? "border-b border-[#E2E8F0] bg-white/90 shadow-[0_1px_12px_rgba(11,25,41,0.05)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleNav(e, "/")}
          className="inline-flex items-center gap-2.5"
          aria-label="NAEMCON Semiconductors home"
        >
          <BrandMark size={28} inverse={false} className="h-7 w-7 shrink-0" />
          <span className="flex flex-col leading-none">
            <strong className="text-[0.98rem] font-semibold tracking-[0.06em] text-[#0B1929] sm:text-[1.06rem]">
              NAEMCON
            </strong>
            <small className="mt-0.5 text-[0.52rem] font-medium uppercase tracking-[0.2em] text-[#64748B] sm:text-[0.54rem] sm:tracking-[0.22em]">
              Semiconductors
            </small>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden h-full items-center gap-7 lg:flex">
          <nav className="flex h-full items-center gap-7" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = item.hasMenu
                ? isProductsActive || productsOpen
                : currentPath === item.href;

              if (item.hasMenu) {
                return (
                  <div
                    key={item.href}
                    className="flex h-full items-center"
                    onMouseEnter={openProducts}
                    onMouseLeave={scheduleCloseProducts}
                    onFocus={openProducts}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        scheduleCloseProducts();
                      }
                    }}
                  >
                    <a
                      href={item.href}
                      aria-current={isProductsActive ? "page" : undefined}
                      aria-expanded={productsOpen}
                      aria-haspopup="true"
                      onClick={(e) => handleNav(e, item.href)}
                      className={`inline-flex items-center gap-1 py-2 text-[0.875rem] font-medium transition-colors ${
                        active
                          ? "text-[#1749AD]"
                          : "text-[#0B1929]/85 hover:text-[#1749AD]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${
                          productsOpen ? "rotate-180 text-[#1749AD]" : "opacity-65"
                        }`}
                      >
                        <path
                          d="M2.5 4.5L6 8L9.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </div>
                );
              }

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => handleNav(e, item.href)}
                  onMouseEnter={scheduleCloseProducts}
                  className={`py-2 text-[0.875rem] font-medium transition-colors ${
                    active
                      ? "text-[#1749AD]"
                      : "text-[#0B1929]/85 hover:text-[#1749AD]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href="/request-quote"
            onClick={(e) => handleNav(e, "/request-quote")}
            className="btn-soft inline-flex h-10 items-center rounded-lg bg-[#1749AD] px-5 text-[0.84rem] font-medium text-white shadow-[0_2px_10px_rgba(23,73,173,0.18)] hover:bg-[#123B8C]"
          >
            Request a Quote
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0B1929] transition-colors hover:border-[#1749AD] hover:text-[#1749AD] lg:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
        </button>
      </div>

      {/* Desktop Products Dropdown (light theme, 18 categories) */}
      {productsOpen && (
        <div
          className="animate-dropdown-in absolute inset-x-0 top-full hidden border-b border-[#E2E8F0] bg-white shadow-[0_20px_50px_rgba(11,25,41,0.08)] lg:block"
          onMouseEnter={openProducts}
          onMouseLeave={scheduleCloseProducts}
        >
          <div className="mx-auto max-w-[1360px] px-8 py-7">
            <div className="mb-5 flex items-end justify-between border-b border-[#E2E8F0] pb-4">
              <div>
                <p className="m-0 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#1749AD]">
                  Component Catalog
                </p>
                <p className="m-0 mt-1 text-[1.25rem] font-semibold tracking-[-0.02em] text-[#0B1929]">
                  Browse Categories
                </p>
              </div>
              <a
                href="/products"
                onClick={(e) => handleNav(e, "/products")}
                className="btn-soft inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] px-4 py-2 text-[0.82rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
              >
                View Catalog →
              </a>
            </div>

            <div className="grid grid-cols-6 gap-2.5">
              {BROWSE_CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href={buildCategoryHref(cat)}
                  onClick={(e) => handleNav(e, buildCategoryHref(cat))}
                  className="group flex items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2 text-[0.82rem] font-medium text-[#0B1929] transition-colors hover:border-[#CBD8EA] hover:bg-[#EDF3FA]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#EDF3FA] text-[#1749AD] transition-colors group-hover:bg-[#1749AD] group-hover:text-white">
                    <CategoryIcon name={cat.iconKey} size={15} />
                  </span>
                  <span className="leading-tight">{cat.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile full-height drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="flex max-h-[calc(100dvh-68px)] flex-col overflow-y-auto border-t border-[#E2E8F0] bg-white px-4 pb-8 pt-3 shadow-[0_18px_40px_rgba(11,25,41,0.12)] lg:hidden"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => {
            if (item.hasMenu) {
              return (
                <div key={item.href} className="border-b border-[#E2E8F0]">
                  <div className="flex items-center justify-between">
                    <a
                      href={item.href}
                      onClick={(e) => handleNav(e, item.href)}
                      className={`flex-1 py-3.5 text-[0.95rem] font-medium ${
                        isProductsActive ? "text-[#1749AD]" : "text-[#0B1929]"
                      }`}
                    >
                      {item.label}
                    </a>
                    <button
                      type="button"
                      onClick={() => setMobileProductsOpen((o) => !o)}
                      aria-expanded={mobileProductsOpen}
                      aria-label="Toggle product categories"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#475569] hover:bg-[#F7F9FC] hover:text-[#1749AD]"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${
                          mobileProductsOpen ? "rotate-180 text-[#1749AD]" : ""
                        }`}
                      >
                        <path
                          d="M2.5 4.5L6 8L9.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                  {mobileProductsOpen && (
                    <div className="mb-3 grid grid-cols-1 gap-1 sm:grid-cols-2">
                      {BROWSE_CATEGORIES.map((cat) => (
                        <a
                          key={cat.id}
                          href={buildCategoryHref(cat)}
                          onClick={(e) => handleNav(e, buildCategoryHref(cat))}
                          className="flex min-h-[42px] items-center gap-2.5 rounded-lg px-2 py-2 text-[0.84rem] text-[#475569] hover:bg-[#EDF3FA] hover:text-[#1749AD]"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-[#EDF3FA] text-[#1749AD]">
                            <CategoryIcon name={cat.iconKey} size={14} />
                          </span>
                          <span>{cat.name}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className={`border-b border-[#E2E8F0] py-3.5 text-[0.95rem] font-medium last:border-b-0 ${
                  currentPath === item.href ? "text-[#1749AD]" : "text-[#0B1929]"
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href="/request-quote"
            onClick={(e) => handleNav(e, "/request-quote")}
            className="btn-soft mt-4 inline-flex h-12 items-center justify-center rounded-lg bg-[#1749AD] px-5 text-[0.92rem] font-medium text-white hover:bg-[#123B8C]"
          >
            Request a Quote
          </a>
        </nav>
      )}
    </header>
  );
}
