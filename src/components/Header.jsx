import React, { useState, useEffect } from "react";
import { BrandMark, SearchIcon, MenuIcon, CloseIcon } from "./Icons.jsx";

export function Header({
  currentPath,
  onNavigate,
  onOpenPalette,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPath]);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/applications", label: "Applications" },
    { href: "/tools", label: "Tools" },
    { href: "/manufacturers", label: "Manufacturers" },
  ];

  const handleLinkClick = (e, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-navy-deep/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-[60px] min-w-0 max-w-[1280px] items-center justify-between gap-2 px-3 sm:px-5 md:h-[64px] md:gap-4 lg:px-7">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, "/")}
          className="inline-flex min-w-0 shrink items-center gap-2 sm:gap-2.5"
          aria-label="NAEMCON Semiconductor home"
        >
          <BrandMark
            size={28}
            inverse
            className="h-[24px] w-[24px] shrink-0 sm:h-[28px] sm:w-[28px]"
          />
          <span className="flex min-w-0 flex-col leading-[1.1]">
            <strong className="font-display text-[0.95rem] font-semibold tracking-[0.09em] text-white sm:text-[1.04rem]">
              NAEMCON
            </strong>
            <small className="hidden text-[0.58rem] font-medium uppercase tracking-[0.09em] text-gold-dark sm:block sm:text-[0.62rem]">
              Semiconductor
            </small>
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive =
              item.href === "/products"
                ? currentPath === "/products" || currentPath.startsWith("/products/")
                : currentPath === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                aria-current={isActive ? "page" : undefined}
                className={`nav-underline whitespace-nowrap py-1 text-[0.84rem] font-medium transition-colors ${
                  isActive ? "text-white" : "text-[#b8cbe1] hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="btn-soft inline-flex h-[34px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 text-[#d6e3f2] hover:border-gold-dark/60 hover:bg-white/10 hover:text-white sm:px-3"
            onClick={onOpenPalette}
            aria-label="Open quick search (Ctrl+K)"
            title="Quick search (Ctrl+K)"
          >
            <SearchIcon size={14} />
            <span className="tabular-mono hidden text-[0.68rem] text-[#9fb6d1] xl:inline">
              Ctrl+K
            </span>
          </button>

          <a
            href="/request-quote"
            onClick={(e) => handleLinkClick(e, "/request-quote")}
            className="btn-motion bg-gold-gradient inline-flex h-[34px] items-center whitespace-nowrap rounded-full px-3 text-[0.78rem] font-semibold text-navy-deep sm:px-4 sm:text-[0.82rem]"
          >
            Quote
          </a>

          <button
            type="button"
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/10 lg:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <CloseIcon size={17} /> : <MenuIcon size={17} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="animate-slide-down flex flex-col border-t border-white/10 bg-navy-deep px-4 pb-3 pt-1 lg:hidden"
          aria-label="Mobile navigation"
        >
          {[...navItems, { href: "/request-quote", label: "Request Quote" }].map((item) => {
            const isActive =
              item.href === "/products"
                ? currentPath === "/products" || currentPath.startsWith("/products/")
                : currentPath === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  handleLinkClick(e, item.href);
                  setMenuOpen(false);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`border-b border-white/10 px-2 py-2.5 text-[0.92rem] font-medium last:border-b-0 ${
                  isActive ? "text-gold-dark" : "text-[#d6e3f2] hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
