import React, { useState, useMemo, useRef, useCallback, useEffect } from "react";
import {
  CATEGORIES,
  MANUFACTURERS,
  GRADES,
  QUICK_SHORTCUTS,
  PRODUCTS,
} from "./data/products.js";
import { BROWSE_CATEGORIES, findSubcategoryById } from "./data/categories.js";
import {
  filterAndSortProducts,
  getUniquePackages,
  getCategoryCounts,
  getManufacturerCounts,
} from "./utils/catalog.js";
import { useRouter } from "./hooks/useRouter.js";
import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { CommandPalette } from "./components/CommandPalette.jsx";
import { RequestQuoteModal } from "./components/RequestQuoteModal.jsx";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp.jsx";
import { DatasheetAiPage } from "./pages/DatasheetAiPage.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { ProductsPage } from "./pages/ProductsPage.jsx";
import { ProductDetailPage } from "./pages/ProductDetailPage.jsx";
import { ApplicationsPage } from "./pages/ApplicationsPage.jsx";
import { ToolsPage } from "./pages/ToolsPage.jsx";
import { ManufacturersPage } from "./pages/ManufacturersPage.jsx";
import { AboutPage } from "./pages/AboutPage.jsx";
import { ContactPage } from "./pages/ContactPage.jsx";

const INITIAL_FILTERS = {
  search: "",
  category: "all",
  manufacturer: "all",
  grade: "all",
  pkg: "all",
  family: "",
  sub: "",
  brand: "",
  sort: "featured",
};

const PAGE_META = {
  "/": {
    title: "NAEMCON Semiconductors — Beyond the Visible.",
    description:
      "Precision semiconductor and electronic component catalog across compute, power, RF, memory, analog, and sensing families.",
  },
  "/products": {
    title: "Products — NAEMCON Semiconductors",
    description:
      "Browse electronic components, explore technical specifications, filter by family or grade, and request quotes.",
  },
  "/manufacturers": {
    title: "Manufacturers — NAEMCON Semiconductors",
    description: "Explore reference manufacturer profiles listed in the NAEMCON catalog.",
  },
  "/datasheet-ai": {
    title: "Datasheet AI Assistant — NAEMCON Semiconductors",
    description:
      "Ask a part number any question — package, voltage, lifecycle, or applications — grounded strictly in the NAEMCON catalog database.",
  },
  "/about": {
    title: "About Us — NAEMCON Semiconductors",
    description: "Learn about NAEMCON Semiconductors and our component families.",
  },
  "/contact": {
    title: "Contact Us — NAEMCON Semiconductors",
    description: "Contact the NAEMCON Semiconductors team with component or sourcing inquiries.",
  },
  "/applications": {
    title: "Applications — NAEMCON Semiconductors",
    description: "Interactive reference architectures and subsystem component mappings.",
  },
  "/tools": {
    title: "Engineering Tools — NAEMCON Semiconductors",
    description: "Client-side calculators for power losses, ADC resolution, and RC filters.",
  },
};

function parseFiltersFromSearch(searchString) {
  const params = new URLSearchParams(searchString || "");
  const category = params.get("category");
  const manufacturer = params.get("manufacturer");
  const grade = params.get("grade");
  const pkg = params.get("pkg");
  const q = params.get("q");
  const family = params.get("family") || "";
  const sub = params.get("sub") || "";
  const brand = params.get("brand") || "";
  return {
    ...INITIAL_FILTERS,
    category: category && CATEGORIES.some((c) => c.id === category) ? category : "all",
    manufacturer:
      manufacturer && MANUFACTURERS.some((m) => m.id === manufacturer) ? manufacturer : "all",
    grade: grade && GRADES.includes(grade) ? grade : "all",
    pkg: pkg || "all",
    search: q || "",
    family,
    sub,
    brand,
  };
}

function buildProductsUrl(filters) {
  const params = new URLSearchParams();
  if (filters.category !== "all") params.set("category", filters.category);
  if (filters.manufacturer !== "all") params.set("manufacturer", filters.manufacturer);
  if (filters.grade !== "all") params.set("grade", filters.grade);
  if (filters.pkg !== "all") params.set("pkg", filters.pkg);
  if (filters.search.trim()) params.set("q", filters.search.trim());
  if (filters.family) params.set("family", filters.family);
  if (filters.sub) params.set("sub", filters.sub);
  if (filters.brand) params.set("brand", filters.brand);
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      const isInput =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        e.target?.isContentEditable;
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

  useEffect(() => {
    if (path === "/products") {
      setFilters((prev) => ({
        ...parseFiltersFromSearch(search),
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
    const params = new URLSearchParams(search || "");
    const raw = params.get("part") || "";
    const lower = raw.toLowerCase();
    const matched = PRODUCTS.find(
      (p) => p.id.toLowerCase() === lower || p.partNumber.toLowerCase() === lower
    );
    setQuotePartId(matched?.id || "");
    setQuoteModalOpen(true);
  }, [path, search]);

  const closeQuoteModal = useCallback(() => {
    setQuoteModalOpen(false);
    setQuotePartId("");
    if (path === "/request-quote") {
      navigate("/", { replace: true });
    }
  }, [navigate, path]);

  // Dynamic SEO title & meta description
  useEffect(() => {
    let title = "Page Not Found — NAEMCON Semiconductors";
    let desc = PAGE_META["/"].description;
    if (productSlug) {
      if (activeProduct) {
        title = `${activeProduct.partNumber} — ${activeProduct.name} | NAEMCON Semiconductors`;
        desc = activeProduct.summary;
      } else {
        title = "Part Not Found — NAEMCON Semiconductors";
      }
    } else if (PAGE_META[path]) {
      title = PAGE_META[path].title;
      desc = PAGE_META[path].description;
    } else if (path === "/request-quote") {
      title = "RFQ Form — NAEMCON Semiconductors";
    }
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", desc);
  }, [path, productSlug, activeProduct]);

  const packages = useMemo(() => getUniquePackages(PRODUCTS), []);
  const manufacturerCounts = useMemo(() => getManufacturerCounts(PRODUCTS), []);

  const activeSub = useMemo(() => findSubcategoryById(filters.sub), [filters.sub]);

  const filteredProducts = useMemo(() => {
    if (filters.brand) return [];
    if (activeSub && !activeSub.catalogCategory) return [];
    if (!activeSub && filters.family) return [];
    const effectiveCategory =
      activeSub?.catalogCategory && activeSub.catalogCategory !== "all"
        ? activeSub.catalogCategory
        : filters.category;
    return filterAndSortProducts(PRODUCTS, {
      ...filters,
      category: effectiveCategory,
    });
  }, [filters, activeSub]);

  const activeFamilyLabel = useMemo(() => {
    if (filters.brand) return filters.brand;
    if (activeSub) return activeSub.name;
    if (!filters.family) return "";
    const match = BROWSE_CATEGORIES.find((c) => c.id === filters.family);
    return match ? match.name : filters.family;
  }, [filters.brand, filters.family, activeSub]);

  const handleFilterChange = useCallback(
    (field, value) => {
      setFilters((prev) => {
        let next;
        if (field === "sub") {
          const picked = findSubcategoryById(value);
          next = {
            ...prev,
            sub: value,
            brand: "",
            family: picked && !picked.catalogCategory ? picked.parentId : "",
            category:
              picked?.catalogCategory && picked.catalogCategory !== "all"
                ? picked.catalogCategory
                : "all",
          };
        } else if (field === "category" || field === "family") {
          next = {
            ...prev,
            [field]: value,
            family: field === "family" ? value : "",
            sub: "",
            brand: "",
          };
        } else {
          next = {
            ...prev,
            [field]: value,
          };
        }
        if (path === "/products") {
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
          activeFamilyLabel={activeFamilyLabel}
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
          onOpenAssistant={() =>
            handleAppNavigate(
              activeProduct
                ? `/datasheet-ai?part=${encodeURIComponent(activeProduct.partNumber)}`
                : "/datasheet-ai"
            )
          }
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
      return <ToolsPage products={PRODUCTS} onNavigate={handleAppNavigate} />;
    }

    if (path === "/manufacturers") {
      return (
        <ManufacturersPage
          manufacturers={MANUFACTURERS}
          manufacturerCounts={manufacturerCounts}
          activeManufacturer={filters.manufacturer}
          onViewManufacturerProducts={handleViewManufacturerProducts}
          onNavigate={handleAppNavigate}
        />
      );
    }

    if (path === "/datasheet-ai") {
      const params = new URLSearchParams(search || "");
      return (
        <DatasheetAiPage
          products={PRODUCTS}
          initialPart={params.get("part") || ""}
          onNavigate={handleAppNavigate}
        />
      );
    }

    if (path === "/about") {
      return <AboutPage categories={CATEGORIES} onNavigate={handleAppNavigate} />;
    }

    if (path === "/contact") {
      return <ContactPage onNavigate={handleAppNavigate} />;
    }

    return (
      <section className="pt-[140px] pb-24">
        <div className="mx-auto max-w-[640px] px-4 text-center">
          <p className="tabular-mono m-0 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-[#1749AD]">
            404 · Not Found
          </p>
          <h1 className="m-0 mt-2 text-[2.25rem] font-semibold text-[#0B1929]">
            Page not found
          </h1>
          <p className="m-0 mt-3 text-[0.96rem] text-[#475569]">
            The requested URL does not exist. Use the navigation bar or return to the homepage.
          </p>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="btn-soft mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-[#1749AD] px-6 text-[0.9rem] font-medium text-white hover:bg-[#123B8C]"
          >
            Return to Home
          </a>
        </div>
      </section>
    );
  };

  return (
    <div className="flex min-h-screen min-w-0 flex-col overflow-x-clip bg-white text-[#0B1929]">
      <a
        href="#main-content"
        className="fixed -top-24 left-4 z-[999] rounded-lg bg-[#0B1929] px-4 py-2.5 text-sm font-medium text-white transition-[top] duration-150 focus:top-3"
      >
        Skip to main content
      </a>

      <Header
        currentPath={isKnownRoute ? path : ""}
        onNavigate={handleAppNavigate}
        onMenuToggle={setMobileMenuOpen}
      />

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
      />

      <FloatingWhatsApp hidden={quoteModalOpen || mobileMenuOpen} />
    </div>
  );
}
