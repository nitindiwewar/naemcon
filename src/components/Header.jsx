import React, { useEffect, useState } from "react";
import { BrandMark, MenuIcon, CloseIcon } from "./Icons.jsx";

export function Header({ currentPath, onNavigate, onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => setMenuOpen(false), [currentPath]);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/#overview", label: "About Us" },
    { href: "/products", label: "Products" },
    { href: "/manufacturers", label: "Manufacturers" },
    { href: "/request-quote", label: "Contact" },
  ];

  const handleLinkClick = (e, href) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#C6D3E3]/80 bg-[#FFFFFF]/88 text-[#102442] backdrop-blur-xl">
      <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, "/")}
          className="inline-flex items-center gap-2"
          aria-label="NAMECON Semiconductor home"
        >
          <BrandMark size={30} inverse={false} className="h-7 w-7" />
          <span className="flex flex-col leading-none">
            <strong className="font-display text-[1.08rem] tracking-[0.08em] text-navy-deep">NAMECON</strong>
            <small className="mt-1 text-[0.48rem] font-medium uppercase tracking-[0.26em] text-brand">Semiconductors</small>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`text-[0.86rem] transition-colors hover:text-brand ${
                currentPath === item.href ? "text-brand" : "text-navy-deep"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="/request-quote"
          onClick={(e) => handleLinkClick(e, "/request-quote")}
          className="hidden h-10 items-center rounded-md bg-brand px-5 text-[0.78rem] font-medium text-white shadow-[0_8px_22px_rgba(22,73,184,0.18)] transition-colors hover:bg-navy-deep lg:inline-flex"
        >
          Request a Quote
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-navy-deep lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col border-t border-line bg-white px-4 py-2 lg:hidden" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="border-b border-line px-2 py-3 text-[0.88rem] text-navy-deep last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
