import React, { useState, useMemo, useRef, useCallback, useEffect } from "react";
import {
  CATEGORIES,
  MANUFACTURERS,
  GRADES,
  APPLICATION_DOMAINS,
  QUICK_SHORTCUTS,
  PRODUCTS,
} from "./data/products.js";
import {
  filterAndSortProducts,
  getUniquePackages,
  getCategoryCounts,
  getManufacturerCounts,
} from "./utils/catalog.js";
import { useRouter } from "./hooks/useRouter.js";
import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { ScrollProgress } from "./components/ScrollProgress.jsx";
import { PageTransition } from "./components/PageTransition.jsx";
import { CommandPalette } from "./components/CommandPalette.jsx";
import { RequestQuoteModal } from "./components/RequestQuoteModal.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { ProductsPage } from "./pages/ProductsPage.jsx";
import { ProductDetailPage } from "./pages/ProductDetailPage.jsx";
import { ApplicationsPage } from "./pages/ApplicationsPage.jsx";
import { ToolsPage } from "./pages/ToolsPage.jsx";
import { ManufacturersPage } from "./pages/ManufacturersPage.jsx";

const INITIAL_FILTERS = {
  search: "",
  category: "all",
  manufacturer: "all",
  grade: "all",
  pkg: "all",
  availability: "all",
  maxPrice: 100,
  sort: "featured",
};

const PAGE_TITLES = {
  "/": "NAEMCON Semiconductor — Electronic Components & Specifications",
  "/products": "Products — NAEMCON Semiconductor",
  "/applications": "Applications & Block Diagrams — NAEMCON Semiconductor",
  "/tools": "Engineering Tools — NAEMCON Semiconductor",
  "/manufacturers": "Manufacturers — NAEMCON Semiconductor",
  "/request-quote": "Request Quote — NAEMCON Semiconductor",
};

function parseFiltersFromSearch(searchString) {
  const params = new URLSearchParams(searchString || "");
  const category = params.get("category");
  const manufacturer = params.get("manufacturer");
  const grade = params.get("grade");
  const pkg = params.get("pkg");
  const q = params.get("q");
  return {
    ...INITIAL_FILTERS,
    category: category && CATEGORIES.some((c) => c.id === category) ? category : "all",
    manufacturer:
      manufacturer && MANUFACTURERS.some((m) => m.id === manufacturer) ? manufacturer : "all",
    grade: grade && GRADES.includes(grade) ? grade : "all",
    pkg: pkg || "all",
    search: q || "",
  };
}

function buildProductsUrl(filters) {
  const params = new URLSearchParams();
  if (filters.category !== "all") params.set("category", filters.category);
  if (filters.manufacturer !== "all") params.set("manufacturer", filters.manufacturer);
  if (filters.grade !== "all") params.set("grade", filters.grade);
  if (filters.pkg !== "all") params.set("pkg", filters.pkg);
  if (filters.search.trim()) params.set("q", filters.search.trim());
  const qs = params.toString();
  return qs ? `/products?${qs}` : "/products";
}

export default function App() {
  const { path, search, productSlug, isKnownRoute, navigate } = useRouter();
  const [filters, setFilters] = useState(() => parseFiltersFromSearch(search));
  const [viewMode, setViewMode] = useState("grid");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quotePartId, setQuotePartId] = useState("");
  const searchInputRef = useRef(null);

  // Global keyboard shortcut: Ctrl+K / Cmd+K or "/" opens Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      const isInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "/" && !isInput && !paletteOpen) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen]);

  // Sync filters from URL when navigating via links or browser Back/Forward
  useEffect(() => {
    if (path === "/products") {
      setFilters((prev) => ({
        ...parseFiltersFromSearch(search),
        availability: prev.availability,
        maxPrice: prev.maxPrice,
        sort: prev.sort,
      }));
    }
  }, [path, search]);

  const activeProduct = useMemo(() => {
    if (!productSlug) return null;
    const lower = productSlug.toLowerCase();
    return (
      PRODUCTS.find(
        (p) => p.id.toLowerCase() === lower || p.partNumber.toLowerCase() === lower
      ) || null
    );
  }, [productSlug]);

  const initialRfqPartId = useMemo(() => {
    if (path !== "/request-quote") return "";
    const params = new URLSearchParams(search || "");
    const raw = params.get("part") || "";
    if (!raw) return "";
    const lower = raw.toLowerCase();
    const matched = PRODUCTS.find(
      (p) => p.id.toLowerCase() === lower || p.partNumber.toLowerCase() === lower
    );
    return matched ? matched.id : "";
  }, [path, search]);

  const handleAppNavigate = useCallback(
    (to, options) => {
      const url = new URL(to, window.location.origin);
      if (url.pathname.replace(/\/+$/, "") === "/request-quote") {
        const rawPart = url.searchParams.get("part") || "";
        const lowerPart = rawPart.toLowerCase();
        const matchedPart = PRODUCTS.find(
          (product) =>
            product.id.toLowerCase() === lowerPart ||
            product.partNumber.toLowerCase() === lowerPart
        );
        setQuotePartId(matchedPart?.id || "");
        setQuoteModalOpen(true);
        return;
      }

      setQuoteModalOpen(false);
      navigate(to, options);
    },
    [navigate]
  );

  useEffect(() => {
    if (path !== "/request-quote") return;
    setQuotePartId(initialRfqPartId);
    setQuoteModalOpen(true);
  }, [path, initialRfqPartId]);

  const closeQuoteModal = useCallback(() => {
    setQuoteModalOpen(false);
    if (path === "/request-quote") {
      navigate("/", { replace: true, preserveScroll: true });
    }
  }, [navigate, path]);

  // Update browser tab title per page
  useEffect(() => {
    if (productSlug) {
      document.title = activeProduct
        ? `${activeProduct.partNumber} — ${activeProduct.name} | NAEMCON Semiconductor`
        : "Part Not Found — NAEMCON Semiconductor";
      return;
    }
    document.title = PAGE_TITLES[path] || "Page Not Found — NAEMCON Semiconductor";
  }, [path, productSlug, activeProduct]);

  const packages = useMemo(() => getUniquePackages(PRODUCTS), []);
  const categoryCounts = useMemo(() => getCategoryCounts(PRODUCTS), []);
  const manufacturerCounts = useMemo(() => getManufacturerCounts(PRODUCTS), []);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, filters),
    [filters]
  );

  const handleFilterChange = useCallback(
    (key, value) => {
      setFilters((prev) => {
        const next = { ...prev, [key]: value };
        if (path === "/products" && ["category", "manufacturer", "grade", "pkg"].includes(key)) {
          navigate(buildProductsUrl(next), { replace: true, preserveScroll: true });
        }
        return next;
      });
    },
    [path, navigate]
  );

  const handleResetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    if (path === "/products") {
      navigate("/products", { replace: true, preserveScroll: true });
    }
  }, [path, navigate]);

  const handleApplyShortcut = useCallback(
    (shortcut) => {
      const next = {
        ...INITIAL_FILTERS,
        category: shortcut.category || "all",
        grade: shortcut.grade || "all",
        search: shortcut.query || "",
      };
      setFilters(next);
      navigate(buildProductsUrl(next), { replace: true, preserveScroll: true });
    },
    [navigate]
  );

  const handleViewManufacturerProducts = useCallback(
    (manufacturerId) => {
      const next = { ...INITIAL_FILTERS, manufacturer: manufacturerId };
      setFilters(next);
      navigate(`/products?manufacturer=${encodeURIComponent(manufacturerId)}`);
    },
    [navigate]
  );

  const renderPage = () => {
    if (path === "/" || path === "/request-quote") {
      return (
        <HomePage
          products={PRODUCTS}
          categories={CATEGORIES}
          manufacturers={MANUFACTURERS}
          categoryCounts={categoryCounts}
          onNavigate={handleAppNavigate}
        />
      );
    }

    if (path === "/products") {
      return (
        <ProductsPage
          categories={CATEGORIES}
          manufacturers={MANUFACTURERS}
          grades={GRADES}
          packages={packages}
          shortcuts={QUICK_SHORTCUTS}
          filteredProducts={filteredProducts}
          totalProductCount={PRODUCTS.length}
          filters={filters}
          onChangeFilter={handleFilterChange}
          onResetFilters={handleResetFilters}
          onApplyShortcut={handleApplyShortcut}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          searchInputRef={searchInputRef}
          onNavigate={handleAppNavigate}
        />
      );
    }

    if (productSlug) {
      const category = activeProduct
        ? CATEGORIES.find((c) => c.id === activeProduct.category) || null
        : null;
      const manufacturer = activeProduct
        ? MANUFACTURERS.find((m) => m.id === activeProduct.manufacturerId) || null
        : null;
      const relatedProducts = activeProduct
        ? PRODUCTS.filter(
            (p) =>
              p.id !== activeProduct.id &&
              (p.category === activeProduct.category ||
                p.manufacturerId === activeProduct.manufacturerId)
          ).slice(0, 3)
        : [];
      return (
        <ProductDetailPage
          product={activeProduct}
          category={category}
          manufacturer={manufacturer}
          relatedProducts={relatedProducts}
          onNavigate={handleAppNavigate}
        />
      );
    }

    if (path === "/applications") {
      const params = new URLSearchParams(search || "");
      return (
        <ApplicationsPage
          products={PRODUCTS}
          initialSystemId={params.get("system") || ""}
          onNavigate={handleAppNavigate}
        />
      );
    }

    if (path === "/tools") {
      return (
        <ToolsPage
          products={PRODUCTS}
          onNavigate={handleAppNavigate}
        />
      );
    }

    if (path === "/manufacturers") {
      return (
        <ManufacturersPage
          manufacturers={MANUFACTURERS}
          manufacturerCounts={manufacturerCounts}
          activeManufacturer={filters.manufacturer}
          onViewManufacturerProducts={handleViewManufacturerProducts}
        />
      );
    }

    return (
      <section className="py-20">
        <div className="mx-auto max-w-[680px] px-4 text-center">
          <span className="tabular-mono mb-2 inline-block text-[0.75rem] font-bold uppercase tracking-[0.14em] text-gold-text">
            404 · Not Found
          </span>
          <h1 className="m-0 mb-3 font-display text-[2rem] font-bold text-navy">
            Page not found
          </h1>
          <p className="m-0 mb-6 text-[0.96rem] text-ink-secondary">
            The requested route does not exist in this catalog. Use the navigation bar or return to
            the Home page.
          </p>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="inline-flex items-center justify-center rounded border border-brand bg-brand px-5 py-2.5 text-[0.9rem] font-bold text-white hover:bg-brand-hover"
          >
            Return to Home
          </a>
        </div>
      </section>
    );
  };

  return (
    <div className="flex min-h-screen min-w-0 flex-col overflow-x-clip bg-white text-ink">
      <div aria-hidden="true" className="site-corner-wash">
        <svg className="corner-circuit corner-circuit-top-left" viewBox="0 0 240 240" fill="none">
          <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M75 18v30m25-36v36m25-36v36m25-30v30M75 192v30m25-24v36m25-36v36m25-30v30M18 75h30m-36 25h36m-36 25h36m-30 25h30m144-75h30m-36 25h36m-36 25h36m-30 25h30" />
            <rect x="48" y="48" width="144" height="144" rx="12" />
            <rect x="69" y="69" width="102" height="102" rx="7" />
            <path d="M86 86h68v68H86zM98 86v68m18-68v68m18-68v68M86 98h68m-68 18h68m-68 18h68" />
            <path d="M48 100H28V76H9m183 64h18v-24h24M100 48V32H82V9m40 183v18h26v13" />
            <circle cx="120" cy="120" r="10" fill="#C4AA78" stroke="none" />
            <circle cx="9" cy="76" r="3" fill="currentColor" stroke="none" />
            <circle cx="231" cy="116" r="3" fill="currentColor" stroke="none" />
            <circle cx="82" cy="9" r="3" fill="currentColor" stroke="none" />
            <circle cx="168" cy="233" r="3" fill="currentColor" stroke="none" />
          </g>
        </svg>
        <svg className="corner-circuit corner-circuit-bottom-right" viewBox="0 0 240 240" fill="none">
          <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M75 18v30m25-36v36m25-36v36m25-30v30M75 192v30m25-24v36m25-36v36m25-30v30M18 75h30m-36 25h36m-36 25h36m-30 25h30m144-75h30m-36 25h36m-36 25h36m-30 25h30" />
            <rect x="48" y="48" width="144" height="144" rx="12" />
            <rect x="69" y="69" width="102" height="102" rx="7" />
            <path d="M86 86h68v68H86zM98 86v68m18-68v68m18-68v68M86 98h68m-68 18h68m-68 18h68" />
            <path d="M48 100H28V76H9m183 64h18v-24h24M100 48V32H82V9m40 183v18h26v13" />
            <circle cx="120" cy="120" r="10" fill="#C4AA78" stroke="none" />
            <circle cx="9" cy="76" r="3" fill="currentColor" stroke="none" />
            <circle cx="231" cy="116" r="3" fill="currentColor" stroke="none" />
            <circle cx="82" cy="9" r="3" fill="currentColor" stroke="none" />
            <circle cx="168" cy="233" r="3" fill="currentColor" stroke="none" />
          </g>
        </svg>
      </div>
      <a
        href="#main-content"
        className="fixed -top-24 left-4 z-[999] rounded bg-navy px-4 py-2.5 text-sm font-bold text-white transition-[top] duration-150 focus:top-3"
      >
        Skip to main content
      </a>

      <PageTransition routeKey={`${path}-${productSlug || ""}`} />

      <Header
        currentPath={isKnownRoute ? path : ""}
        onNavigate={handleAppNavigate}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <ScrollProgress />

      <main id="main-content" className="min-w-0 flex-1">
        <div key={`${path}-${productSlug || ""}`} className="animate-page-enter">
          {renderPage()}
        </div>
      </main>

      <Footer categories={CATEGORIES} onNavigate={handleAppNavigate} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        products={PRODUCTS}
        manufacturers={MANUFACTURERS}
        onNavigate={handleAppNavigate}
      />

      <RequestQuoteModal
        open={quoteModalOpen}
        products={PRODUCTS}
        manufacturers={MANUFACTURERS}
        initialPartId={quotePartId}
        onClose={closeQuoteModal}
        onNavigate={handleAppNavigate}
      />
    </div>
  );
}
