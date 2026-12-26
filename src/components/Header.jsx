import React, { useEffect, useMemo, useRef, useState } from "react";
import { BrandMark, MenuIcon, CloseIcon } from "./Icons.jsx";

function CategoryLineIcon({ iconKey }) {
  const common = {
    width: 17,
    height: 17,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.65",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (iconKey) {
    case "mcu-soc":
      return (
        <svg {...common}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
      );
    case "power-gan":
      return (
        <svg {...common}>
          <path d="M13 2L4.5 13h6.5L10 22l9.5-11H13l0-9z" />
        </svg>
      );
    case "rf-photonics":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2" />
          <path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14" />
        </svg>
      );
    case "memory":
      return (
        <svg {...common}>
          <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
          <path d="M3 12l9 4.5 9-4.5" />
          <path d="M3 16.5l9 4.5 9-4.5" />
        </svg>
      );
    case "analog-adc":
      return (
        <svg {...common}>
          <path d="M4 7h6M14 7h6M4 12h2M10 12h10M4 17h10M18 17h2" />
          <circle cx="12" cy="7" r="2" />
          <circle cx="8" cy="12" r="2" />
          <circle cx="16" cy="17" r="2" />
        </svg>
      );
    case "sensors-mems":
    default:
      return (
        <svg {...common}>
          <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
        </svg>
      );
  }
}

function ArrowUpRightIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

export function Header({ currentPath, categories = [], products = [], onNavigate, onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const closeTimerRef = useRef(0);

  const groupedCategories = useMemo(
    () =>
      categories.map((cat) => ({
        ...cat,
        items: products.filter((p) => p.category === cat.id),
      })),
    [categories, products]
  );

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = 0;
    }
  };

  const openProductsMenu = () => {
    clearCloseTimer();
    setProductsOpen(true);
  };

  const scheduleCloseProductsMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setProductsOpen(false);
    }, 120);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setProductsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearCloseTimer();
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
    setMobileProductsOpen(false);
  }, [currentPath]);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products", hasMenu: true },
    { href: "/manufacturers", label: "Manufacturers" },
    { href: "/#overview", label: "About Us" },
    { href: "/request-quote", label: "Contact Us" },
  ];

  const handleLinkClick = (e, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    clearCloseTimer();
    setMenuOpen(false);
    setProductsOpen(false);
    onNavigate(href);
  };

  const isProductsActive =
    currentPath === "/products" || currentPath.startsWith("/products/");

  return (
    <header
      className="no-print sticky top-0 z-50 border-b-2 border-[#C4AA78] bg-[#06070a] text-white"
      onMouseLeave={scheduleCloseProductsMenu}
    >
      <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, "/")}
          className="inline-flex items-center gap-2.5"
          aria-label="NAEMCON Semiconductor home"
        >
          <BrandMark size={28} inverse className="h-7 w-7" />
          <span className="flex flex-col leading-none">
            <strong className="font-display text-[1.12rem] font-normal tracking-[0.14em] text-[#D2B87A]">
              NAEMCON
            </strong>
          </span>
        </a>

        <div className="hidden h-full items-center gap-8 lg:flex">
          <nav className="flex h-full items-center gap-8" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive = item.hasMenu
                ? isProductsActive || productsOpen
                : currentPath === item.href;

              if (item.hasMenu && groupedCategories.length > 0) {
                return (
                  <div
                    key={item.href}
                    className="flex h-full items-center"
                    onMouseEnter={openProductsMenu}
                    onMouseLeave={scheduleCloseProductsMenu}
                    onFocus={openProductsMenu}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        scheduleCloseProductsMenu();
                      }
                    }}
                  >
                    <a
                      href={item.href}
                      aria-current={isProductsActive ? "page" : undefined}
                      aria-expanded={productsOpen}
                      aria-haspopup="true"
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`inline-flex items-center gap-1.5 border-b-2 py-1 text-[0.86rem] font-normal transition-colors ${
                        isActive
                          ? "border-[#C4AA78] text-white"
                          : "border-transparent text-white/85 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${
                          productsOpen ? "rotate-180 text-[#C4AA78]" : "opacity-80"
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
                  aria-current={currentPath === item.href ? "page" : undefined}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  onMouseEnter={scheduleCloseProductsMenu}
                  className={`border-b-2 py-1 text-[0.86rem] font-normal transition-colors ${
                    isActive
                      ? "border-[#C4AA78] text-white"
                      : "border-transparent text-white/85 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href="/request-quote"
            onClick={(e) => handleLinkClick(e, "/request-quote")}
            className="inline-flex h-9 items-center rounded-full bg-[#B59843] px-5 font-sans text-[0.8rem] font-medium text-white shadow-[0_6px_18px_rgba(181,152,67,0.28)] transition-colors hover:bg-[#C7AA55]"
          >
            RFQ Form
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:border-[#C4AA78]/70 hover:bg-white/5 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
        </button>
      </div>

      {/* Full-width warm-ivory Browse Categories mega-menu (desktop) */}
      {productsOpen && groupedCategories.length > 0 && (
        <div
          className="absolute inset-x-0 top-[calc(100%+2px)] z-[70] hidden border-b-2 border-[#C4AA78] bg-[#FAF5EA] text-[#111824] shadow-[0_24px_54px_rgba(0,0,0,0.22)] lg:block"
          onMouseEnter={openProductsMenu}
          onMouseLeave={scheduleCloseProductsMenu}
        >
          <div className="mx-auto max-w-[1280px] px-4 py-7 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-6 border-b border-[#E5DEC9] pb-4">
              <div>
                <p className="m-0 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#8C7344]">
                  Component Catalog
                </p>
                <p className="m-0 mt-1 font-display text-[1.75rem] font-normal leading-tight tracking-[-0.015em] text-[#101824]">
                  Browse categories
                </p>
              </div>
              <a
                href="/products"
                onClick={(e) => handleLinkClick(e, "/products")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD3BD] bg-white px-4 py-2 text-[0.8rem] font-medium text-[#101824] transition-colors hover:border-[#C4AA78] hover:bg-[#F3ECDA]"
              >
                <span>View catalog</span>
                <ArrowUpRightIcon />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-x-8 gap-y-5">
              {groupedCategories.map((cat) => (
                <a
                  key={cat.id}
                  href={`/products?category=${encodeURIComponent(cat.id)}`}
                  onClick={(e) =>
                    handleLinkClick(e, `/products?category=${encodeURIComponent(cat.id)}`)
                  }
                  className="group flex items-center gap-3.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-[#F2EBD9]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFE7CE] text-[#8A6D29] transition-colors group-hover:bg-[#B59843] group-hover:text-white">
                    <CategoryLineIcon iconKey={cat.iconKey} />
                  </span>
                  <span className="font-sans text-[0.9rem] font-medium text-[#1A212B] transition-colors group-hover:text-[#7D6328]">
                    {cat.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          className="flex flex-col border-t border-white/10 bg-[#0b0d11] px-4 py-2 lg:hidden"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => {
            if (item.hasMenu && groupedCategories.length > 0) {
              return (
                <div key={item.href} className="border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <a
                      href={item.href}
                      aria-current={isProductsActive ? "page" : undefined}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`flex-1 px-2 py-3 text-[0.88rem] font-normal transition-colors hover:text-white ${
                        isProductsActive ? "text-[#D2B87A]" : "text-white/85"
                      }`}
                    >
                      {item.label}
                    </a>
                    <button
                      type="button"
                      onClick={() => setMobileProductsOpen((open) => !open)}
                      aria-expanded={mobileProductsOpen}
                      aria-label="Toggle product categories"
                      className="inline-flex h-9 w-9 items-center justify-center text-white/75 hover:text-[#D2B87A]"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${
                          mobileProductsOpen ? "rotate-180 text-[#D2B87A]" : ""
                        }`}
                      >
                        <path
                          d="M2.5 4.5L6 8L9.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                  {mobileProductsOpen && (
                    <div className="mb-2 grid grid-cols-1 gap-1 pl-2 sm:grid-cols-2">
                      {groupedCategories.map((cat) => (
                        <a
                          key={cat.id}
                          href={`/products?category=${encodeURIComponent(cat.id)}`}
                          onClick={(e) =>
                            handleLinkClick(
                              e,
                              `/products?category=${encodeURIComponent(cat.id)}`
                            )
                          }
                          className="flex items-center gap-2.5 rounded-md px-2 py-2 text-[0.82rem] text-white/80 hover:bg-white/5 hover:text-[#D2B87A]"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#C4AA78]/15 text-[#D2B87A]">
                            <CategoryLineIcon iconKey={cat.iconKey} />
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
                aria-current={currentPath === item.href ? "page" : undefined}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`border-b border-white/10 px-2 py-3 text-[0.88rem] font-normal transition-colors last:border-b-0 hover:text-white ${
                  currentPath === item.href ? "text-[#D2B87A]" : "text-white/85"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="/request-quote"
            onClick={(e) => handleLinkClick(e, "/request-quote")}
            className="my-2 inline-flex h-10 items-center justify-center rounded-full bg-[#B59843] px-5 font-sans text-[0.84rem] font-medium text-white hover:bg-[#C7AA55]"
          >
            RFQ Form
          </a>
        </nav>
      )}
    </header>
  );
}
