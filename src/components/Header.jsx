import React, { useEffect, useRef, useState } from "react";
import {
  BROWSE_CATEGORIES,
  buildCategoryHref,
  buildSubcategoryHref,
} from "../data/categories.js";
import { MenuIcon, CloseIcon } from "./Icons.jsx";
import { CategoryIcon } from "./CategoryIcon.jsx";

export function Header({ currentPath, onNavigate, onMenuToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [hoveredCatId, setHoveredCatId] = useState(null);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileExpandedCatId, setMobileExpandedCatId] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const closeTimerRef = useRef(0);
  const openedByHoverAtRef = useRef(0);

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
        setHoveredCatId(null);
      }
    };
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setProductsOpen(false);
        setHoveredCatId(null);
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
    setHoveredCatId(null);
    setMobileProductsOpen(false);
    setMobileExpandedCatId(null);
  }, [currentPath]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = 0;
    }
  };

  const openProducts = () => {
    clearCloseTimer();
    if (!productsOpen) openedByHoverAtRef.current = Date.now();
    setProductsOpen(true);
  };

  const handleProductsClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    clearCloseTimer();
    if (!productsOpen) {
      setProductsOpen(true);
      return;
    }
    // Avoid immediately closing when hover opened the menu right before click
    if (Date.now() - openedByHoverAtRef.current < 400) {
      return;
    }
    setProductsOpen(false);
    setHoveredCatId(null);
  };

  const scheduleCloseProducts = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setProductsOpen(false);
      setHoveredCatId(null);
    }, 140);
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
    { href: "/datasheet-ai", label: "Datasheet AI" },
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
          className="inline-flex shrink-0 items-center gap-2 sm:gap-2.5"
          aria-label="NAEMCON Semiconductor Distributor home"
        >
          <img
            src="/images/naemcon-mark.png"
            alt=""
            decoding="async"
            aria-hidden="true"
            className="block h-9 w-auto shrink-0 object-contain sm:h-10"
          />
          <img
            src="/images/naemcon-wordmark.png"
            alt="NAEMCON Semiconductor Distributor"
            decoding="async"
            className="block h-[23px] w-auto shrink-0 object-contain sm:h-[26px]"
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden h-full items-center gap-5 lg:flex xl:gap-7">
          <nav className="flex h-full items-center gap-5 xl:gap-7" aria-label="Primary navigation">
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
                      onClick={handleProductsClick}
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
            className="btn-soft inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-lg bg-[#1749AD] px-5 text-[0.84rem] font-medium text-white shadow-[0_2px_10px_rgba(23,73,173,0.18)] hover:bg-[#123B8C]"
          >
            RFQ Form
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

            <div
              className="grid grid-cols-6 gap-2.5"
              onMouseLeave={() => setHoveredCatId(null)}
            >
              {BROWSE_CATEGORIES.map((cat, idx) => {
                const hasSubs = Boolean(cat.subcategories?.length);
                const isHovered = hasSubs && hoveredCatId === cat.id;
                const alignRight = idx % 6 >= 4;

                return (
                  <div
                    key={cat.id}
                    className="relative"
                    onMouseEnter={() => setHoveredCatId(hasSubs ? cat.id : null)}
                    onFocus={() => setHoveredCatId(hasSubs ? cat.id : null)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        setHoveredCatId((prev) => (prev === cat.id ? null : prev));
                      }
                    }}
                  >
                    <a
                      href={buildCategoryHref(cat)}
                      aria-haspopup={hasSubs ? "true" : undefined}
                      aria-expanded={hasSubs ? isHovered : undefined}
                      onClick={(e) => handleNav(e, buildCategoryHref(cat))}
                      className={`group flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-[0.82rem] font-medium transition-colors ${
                        isHovered
                          ? "border-[#CBD8EA] bg-[#EDF3FA] text-[#1749AD]"
                          : "border-transparent text-[#0B1929] hover:border-[#CBD8EA] hover:bg-[#EDF3FA]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors ${
                            isHovered
                              ? "bg-[#1749AD] text-white"
                              : "bg-[#EDF3FA] text-[#1749AD] group-hover:bg-[#1749AD] group-hover:text-white"
                          }`}
                        >
                          <CategoryIcon name={cat.iconKey} size={15} />
                        </span>
                        <span className="leading-tight">{cat.name}</span>
                      </span>
                      {hasSubs && (
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 12 12"
                          fill="none"
                          aria-hidden="true"
                          className={`shrink-0 transition-transform duration-200 ${
                            isHovered ? "rotate-180 text-[#1749AD]" : "text-[#94A3B8]"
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
                      )}
                    </a>

                    {/* Hover flyout showing ONLY the hovered category's sub-categories */}
                    {isHovered && (
                      <div
                        className={`animate-dropdown-in absolute top-full z-30 min-w-[248px] pt-1.5 ${
                          alignRight ? "right-0" : "left-0"
                        }`}
                      >
                        <div className="rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-[0_18px_40px_rgba(11,25,41,0.12)]">
                          <p className="m-0 px-2.5 pb-1.5 pt-1 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-[#1749AD]">
                            {cat.name}
                          </p>
                          <ul className="m-0 list-none space-y-0.5 p-0">
                            {cat.subcategories.map((sub) => (
                              <li key={sub.id}>
                                <a
                                  href={buildSubcategoryHref(cat, sub)}
                                  onClick={(e) => handleNav(e, buildSubcategoryHref(cat, sub))}
                                  className="block rounded-lg px-2.5 py-2 text-[0.8rem] font-medium text-[#334155] transition-colors hover:bg-[#EDF3FA] hover:text-[#1749AD]"
                                >
                                  {sub.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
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
                  <button
                    type="button"
                    onClick={() => setMobileProductsOpen((o) => !o)}
                    aria-expanded={mobileProductsOpen}
                    className="flex w-full items-center justify-between py-3.5 text-left"
                  >
                    <span
                      className={`text-[0.95rem] font-medium ${
                        isProductsActive ? "text-[#1749AD]" : "text-[#0B1929]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#475569]">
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
                    </span>
                  </button>
                  {mobileProductsOpen && (
                    <div className="mb-3 space-y-2">
                      <a
                        href="/products"
                        onClick={(e) => handleNav(e, "/products")}
                        className="flex min-h-[40px] items-center justify-between rounded-lg bg-[#EDF3FA] px-3 py-2 text-[0.84rem] font-semibold text-[#1749AD] hover:bg-[#1749AD] hover:text-white"
                      >
                        <span>View All Products</span>
                        <span aria-hidden="true">→</span>
                      </a>
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                      {BROWSE_CATEGORIES.map((cat) => {
                        const hasSubs = Boolean(cat.subcategories?.length);
                        const isExpanded = hasSubs && mobileExpandedCatId === cat.id;
                        return (
                          <div key={cat.id}>
                            <div className="flex items-center">
                              <a
                                href={buildCategoryHref(cat)}
                                onClick={(e) => handleNav(e, buildCategoryHref(cat))}
                                className="flex min-h-[42px] flex-1 items-center gap-2.5 rounded-lg px-2 py-2 text-[0.84rem] font-medium text-[#0B1929] hover:bg-[#EDF3FA] hover:text-[#1749AD]"
                              >
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-[#EDF3FA] text-[#1749AD]">
                                  <CategoryIcon name={cat.iconKey} size={14} />
                                </span>
                                <span>{cat.name}</span>
                              </a>
                              {hasSubs && (
                                <button
                                  type="button"
                                  aria-expanded={isExpanded}
                                  aria-label={`Toggle ${cat.name} sub-categories`}
                                  onClick={() =>
                                    setMobileExpandedCatId((prev) =>
                                      prev === cat.id ? null : cat.id
                                    )
                                  }
                                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#EDF3FA] hover:text-[#1749AD]"
                                >
                                  <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 12 12"
                                    fill="none"
                                    aria-hidden="true"
                                    className={`transition-transform duration-200 ${
                                      isExpanded ? "rotate-180 text-[#1749AD]" : ""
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
                              )}
                            </div>
                            {isExpanded && (
                              <ul className="m-0 mb-1.5 ml-9 list-none space-y-0.5 border-l border-[#E2E8F0] p-0 pl-3">
                                {cat.subcategories.map((sub) => (
                                  <li key={sub.id}>
                                    <a
                                      href={buildSubcategoryHref(cat, sub)}
                                      onClick={(e) => handleNav(e, buildSubcategoryHref(cat, sub))}
                                      className="flex min-h-[36px] items-center py-1 text-[0.78rem] text-[#475569] hover:text-[#1749AD]"
                                    >
                                      {sub.name}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        );
                      })}
                      </div>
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
            RFQ Form
          </a>
        </nav>
      )}
    </header>
  );
}
