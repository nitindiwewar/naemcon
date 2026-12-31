import React, { useState, useMemo, useRef, useCallback, useEffect } from "react";
import {
  CATEGORIES,
  MANUFACTURERS as DEFAULT_MANUFACTURERS,
  GRADES,
  QUICK_SHORTCUTS,
  PRODUCTS as DEFAULT_PRODUCTS,
} from "./data/products.js";
import { LINE_CARD_BRANDS } from "./data/manufacturerLogos.js";
import {
  clearStoredProducts,
  hasStoredOverrides,
  loadProducts,
  saveProducts,
} from "./utils/inventoryStore.js";
import {
  clearStoredManufacturers,
  loadManufacturers,
  mergeLineCardBrands,
  saveManufacturers,
} from "./utils/manufacturerStore.js";
import {
  createManufacturerApi,
  createProductApi,
  deleteManufacturerApi,
  deleteProductApi,
  fetchCatalogFromApi,
  fetchManufacturersFromApi,
  getStoredAdminToken,
  importProductsApi,
  isInventoryApiConfigured,
  logoutAdmin,
  resetProductsApi,
  toggleFeaturedApi,
  updateManufacturerApi,
  updateProductApi,
  verifyAdminSession,
} from "./utils/inventoryApi.js";
import { isSupabaseConfigured } from "./utils/supabaseClient.js";
import {
  createManufacturerSupabase,
  createProductSupabase,
  deleteManufacturerSupabase,
  deleteProductSupabase,
  fetchManufacturersFromSupabase,
  fetchProductsFromSupabase,
  getSupabaseAdminSession,
  importProductsSupabase,
  signOutSupabaseAdmin,
  subscribeSupabaseAuth,
  toggleFeaturedSupabase,
  updateManufacturerSupabase,
  updateProductSupabase,
} from "./utils/supabaseApi.js";
import { BROWSE_CATEGORIES, findSubcategoryById } from "./data/categories.js";
import {
  buildCatalogCategories,
  buildCatalogSubcategories,
  buildQuickShortcuts,
  filterAndSortProducts,
  getAvailableGrades,
  getUniquePackages,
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
import { AdminPage } from "./pages/AdminPage.jsx";

const BACKEND_MODE = isSupabaseConfigured
  ? "supabase"
  : isInventoryApiConfigured
    ? "api"
    : "local";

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
  "/admin": {
    title: "Admin Inventory — NAEMCON Semiconductors",
    description: "Add, edit, and manage semiconductor product details, descriptions, and availability.",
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
    category: category ? category.trim() || "all" : "all",
    manufacturer: manufacturer ? manufacturer.trim() || "all" : "all",
    grade: grade ? grade.trim() || "all" : "all",
    pkg: pkg ? pkg.trim() || "all" : "all",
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
  const [products, setProducts] = useState(() => loadProducts(DEFAULT_PRODUCTS));
  const [manufacturers, setManufacturers] = useState(() =>
    loadManufacturers(DEFAULT_MANUFACTURERS)
  );
  const [hasLocalOverrides, setHasLocalOverrides] = useState(() => hasStoredOverrides());
  const [adminToken, setAdminToken] = useState(() => getStoredAdminToken());
  const [adminEmail, setAdminEmail] = useState("");
  const [authChecking, setAuthChecking] = useState(
    () => BACKEND_MODE !== "local"
  );
  const [apiError, setApiError] = useState("");
  const [filters, setFilters] = useState(() => parseFiltersFromSearch(search));
  const filtersRef = useRef(filters);
  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);
  const [viewMode, setViewMode] = useState("grid");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quotePartId, setQuotePartId] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef(null);

  // Hydrate catalog & manufacturers from Supabase or standalone Node API
  useEffect(() => {
    if (BACKEND_MODE === "local") return undefined;
    let active = true;

    const loadAll =
      BACKEND_MODE === "supabase"
        ? Promise.all([
            fetchProductsFromSupabase(),
            fetchManufacturersFromSupabase(),
          ])
        : Promise.all([fetchCatalogFromApi(), fetchManufacturersFromApi()]);

    loadAll.then(([prodRes, mfrRes]) => {
      if (!active) return;
      if (prodRes.ok && Array.isArray(prodRes.products)) {
        setProducts(prodRes.products);
        setApiError("");
      } else {
        setApiError(
          prodRes.error || "Could not load products from the backend."
        );
      }
      if (mfrRes.ok && Array.isArray(mfrRes.manufacturers)) {
        setManufacturers(mfrRes.manufacturers);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  // Verify saved admin session & subscribe to Supabase auth events for protected /admin route
  useEffect(() => {
    if (BACKEND_MODE === "local") {
      setAuthChecking(false);
      return undefined;
    }
    let active = true;

    if (BACKEND_MODE === "supabase") {
      const checkSession = () => {
        getSupabaseAdminSession().then((res) => {
          if (!active) return;
          if (res.ok) {
            setAdminToken(res.token);
            setAdminEmail(res.admin?.email || "");
          } else {
            setAdminToken("");
            setAdminEmail("");
          }
          setAuthChecking(false);
        });
      };

      checkSession();

      const unsubscribe = subscribeSupabaseAuth((event, session) => {
        if (!active) return;
        if (event === "SIGNED_OUT" || !session) {
          setAdminToken("");
          setAdminEmail("");
          setAuthChecking(false);
        } else if (event === "TOKEN_REFRESHED" && session.access_token) {
          setAdminToken(session.access_token);
        } else if (event === "SIGNED_IN") {
          // Defer DB lookup outside the auth callback to avoid deadlocks in supabase-js
          window.setTimeout(checkSession, 0);
        }
      });

      return () => {
        active = false;
        unsubscribe();
      };
    }

    if (!adminToken) {
      setAuthChecking(false);
      return undefined;
    }
    verifyAdminSession(adminToken).then((res) => {
      if (!active) return;
      if (res.ok) {
        setAdminEmail(res.data?.admin?.email || "");
      } else if (res.status === 401) {
        setAdminToken("");
        setAdminEmail("");
      }
      setAuthChecking(false);
    });
    return () => {
      active = false;
    };
  }, [BACKEND_MODE === "supabase" ? "supabase" : adminToken]);

  const handleAdminAuthenticated = useCallback((token, email) => {
    setAdminToken(token);
    setAdminEmail(email || "");
  }, []);

  const handleAdminLogout = useCallback(async () => {
    if (BACKEND_MODE === "supabase") {
      await signOutSupabaseAdmin();
    } else {
      logoutAdmin();
    }
    setAdminToken("");
    setAdminEmail("");
  }, []);

  const handleAuthFailure = useCallback(async (res) => {
    if (res?.status === 401 || res?.status === 403) {
      if (BACKEND_MODE === "supabase") {
        await signOutSupabaseAdmin();
      } else {
        logoutAdmin();
      }
      setAdminToken("");
      setAdminEmail("");
    }
  }, []);

  const persistProducts = useCallback((nextProducts) => {
    const res = saveProducts(nextProducts);
    if (res.ok) {
      setProducts(nextProducts);
      setHasLocalOverrides(true);
    }
    return res;
  }, []);

  const handleSaveProduct = useCallback(
    async (savedProduct, isNew) => {
      if (BACKEND_MODE === "supabase") {
        const res = isNew
          ? await createProductSupabase(savedProduct)
          : await updateProductSupabase(savedProduct.id, savedProduct);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        const persisted = res.product || savedProduct;
        setProducts((prev) =>
          isNew
            ? [persisted, ...prev]
            : prev.map((p) => (p.id === persisted.id ? persisted : p))
        );
        return { ok: true, product: persisted };
      }
      if (BACKEND_MODE === "api") {
        const res = isNew
          ? await createProductApi(savedProduct, adminToken)
          : await updateProductApi(savedProduct.id, savedProduct, adminToken);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        const persisted = res.product || savedProduct;
        setProducts((prev) =>
          isNew
            ? [persisted, ...prev]
            : prev.map((p) => (p.id === persisted.id ? persisted : p))
        );
        return { ok: true, product: persisted };
      }
      const next = isNew
        ? [savedProduct, ...products]
        : products.map((p) => (p.id === savedProduct.id ? savedProduct : p));
      return persistProducts(next);
    },
    [products, persistProducts, adminToken, handleAuthFailure]
  );

  const handleDeleteProduct = useCallback(
    async (productId) => {
      if (BACKEND_MODE === "supabase") {
        const res = await deleteProductSupabase(productId);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        setProducts((prev) => prev.filter((p) => p.id !== productId));
        return { ok: true };
      }
      if (BACKEND_MODE === "api") {
        const res = await deleteProductApi(productId, adminToken);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        setProducts((prev) => prev.filter((p) => p.id !== productId));
        return { ok: true };
      }
      const next = products.filter((p) => p.id !== productId);
      return persistProducts(next);
    },
    [products, persistProducts, adminToken, handleAuthFailure]
  );

  const handleToggleFeatured = useCallback(
    async (productId) => {
      if (BACKEND_MODE === "supabase") {
        const target = products.find((p) => p.id === productId);
        const res = await toggleFeaturedSupabase(productId, !target?.featured);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        const updated = res.product;
        setProducts((prev) =>
          prev.map((p) => (p.id === productId ? updated : p))
        );
        return { ok: true, product: updated };
      }
      if (BACKEND_MODE === "api") {
        const res = await toggleFeaturedApi(productId, adminToken);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        const updated = res.product;
        setProducts((prev) =>
          prev.map((p) => (p.id === productId ? updated : p))
        );
        return { ok: true, product: updated };
      }
      const next = products.map((p) =>
        p.id === productId
          ? { ...p, featured: !p.featured, updatedAt: new Date().toISOString() }
          : p
      );
      return persistProducts(next);
    },
    [products, persistProducts, adminToken, handleAuthFailure]
  );

  const handleImportProducts = useCallback(
    async (importedList) => {
      if (BACKEND_MODE === "supabase") {
        const res = await importProductsSupabase(importedList);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        const refreshed = await fetchProductsFromSupabase();
        if (refreshed.ok) setProducts(refreshed.products);
        return { ok: true };
      }
      if (BACKEND_MODE === "api") {
        const res = await importProductsApi(importedList, adminToken);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        setProducts(res.products);
        return { ok: true };
      }
      return persistProducts(importedList);
    },
    [persistProducts, adminToken, handleAuthFailure]
  );

  const handleSaveManufacturer = useCallback(
    async (savedMfr, isNew) => {
      if (BACKEND_MODE === "supabase") {
        const res = isNew
          ? await createManufacturerSupabase(savedMfr)
          : await updateManufacturerSupabase(savedMfr.id, savedMfr);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        const persisted = res.manufacturer || savedMfr;
        setManufacturers((prev) =>
          isNew
            ? [...prev, persisted]
            : prev.map((m) => (m.id === persisted.id ? persisted : m))
        );
        return { ok: true, manufacturer: persisted };
      }
      if (BACKEND_MODE === "api") {
        const res = isNew
          ? await createManufacturerApi(savedMfr, adminToken)
          : await updateManufacturerApi(savedMfr.id, savedMfr, adminToken);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        const persisted = res.manufacturer || savedMfr;
        setManufacturers((prev) =>
          isNew
            ? [...prev, persisted]
            : prev.map((m) => (m.id === persisted.id ? persisted : m))
        );
        return { ok: true, manufacturer: persisted };
      }
      const next = isNew
        ? [...manufacturers, savedMfr]
        : manufacturers.map((m) => (m.id === savedMfr.id ? savedMfr : m));
      const res = saveManufacturers(next);
      if (res.ok) {
        setManufacturers(next);
        setHasLocalOverrides(true);
      }
      return res;
    },
    [manufacturers, adminToken, handleAuthFailure]
  );

  const handleDeleteManufacturer = useCallback(
    async (mfrId) => {
      if (BACKEND_MODE === "supabase") {
        const res = await deleteManufacturerSupabase(mfrId);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        setManufacturers((prev) => prev.filter((m) => m.id !== mfrId));
        return { ok: true };
      }
      if (BACKEND_MODE === "api") {
        const res = await deleteManufacturerApi(mfrId, adminToken);
        if (!res.ok) {
          await handleAuthFailure(res);
          return res;
        }
        setManufacturers((prev) => prev.filter((m) => m.id !== mfrId));
        return { ok: true };
      }
      const next = manufacturers.filter((m) => m.id !== mfrId);
      const res = saveManufacturers(next);
      if (res.ok) {
        setManufacturers(next);
        setHasLocalOverrides(true);
      }
      return res;
    },
    [manufacturers, adminToken, handleAuthFailure]
  );

  const handleResetCatalog = useCallback(async () => {
    if (BACKEND_MODE === "supabase") {
      return {
        ok: false,
        error: "Re-run backend/supabase/seed.sql in Supabase SQL Editor to reset cloud records.",
      };
    }
    if (BACKEND_MODE === "api") {
      const res = await resetProductsApi(adminToken);
      if (!res.ok) {
        await handleAuthFailure(res);
        return res;
      }
      setProducts(res.products);
      return { ok: true };
    }
    clearStoredProducts();
    clearStoredManufacturers();
    setProducts(DEFAULT_PRODUCTS);
    setManufacturers(DEFAULT_MANUFACTURERS);
    setHasLocalOverrides(false);
    return { ok: true };
  }, [adminToken, handleAuthFailure]);

  const lineCardBrands = useMemo(
    () => mergeLineCardBrands(LINE_CARD_BRANDS, manufacturers),
    [manufacturers]
  );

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
      products.find(
        (p) => p.id.toLowerCase() === lower || p.partNumber.toLowerCase() === lower
      ) || null
    );
  }, [productSlug, products]);

  const handleAppNavigate = useCallback(
    (to, options) => {
      const url = new URL(to, window.location.origin);
      if (url.pathname.replace(/\/+$/, "") === "/request-quote") {
        const rawPart = url.searchParams.get("part") || "";
        const lowerPart = rawPart.toLowerCase();
        const matchedPart = products.find(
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
    [navigate, products]
  );

  useEffect(() => {
    if (path !== "/request-quote") return;
    const params = new URLSearchParams(search || "");
    const raw = params.get("part") || "";
    const lower = raw.toLowerCase();
    const matched = products.find(
      (p) => p.id.toLowerCase() === lower || p.partNumber.toLowerCase() === lower
    );
    setQuotePartId(matched?.id || "");
    setQuoteModalOpen(true);
  }, [path, search, products]);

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

  const packages = useMemo(() => getUniquePackages(products), [products]);
  const manufacturerCounts = useMemo(() => getManufacturerCounts(products), [products]);

  const allCategories = useMemo(
    () => buildCatalogCategories(products, CATEGORIES),
    [products]
  );

  const availableGrades = useMemo(
    () => getAvailableGrades(products, GRADES),
    [products]
  );

  const subcategoriesByCategory = useMemo(
    () => buildCatalogSubcategories(products),
    [products]
  );

  const quickShortcuts = useMemo(
    () => buildQuickShortcuts(products, QUICK_SHORTCUTS),
    [products]
  );

  const activeSub = useMemo(() => findSubcategoryById(filters.sub), [filters.sub]);

  const filteredProducts = useMemo(() => {
    if (filters.brand) return [];
    if (activeSub) {
      const directMatches = products.filter(
        (p) =>
          String(p.subcategory || "").trim().toLowerCase() === activeSub.id.toLowerCase() ||
          String(p.subcategory || "").trim().toLowerCase() === activeSub.name.toLowerCase()
      );
      if (!activeSub.catalogCategory) {
        return filterAndSortProducts(
          directMatches,
          { ...filters, category: "all", sub: "" },
          manufacturers
        );
      }
      const effectiveCategory =
        activeSub.catalogCategory !== "all" ? activeSub.catalogCategory : filters.category;
      const categoryMatches = filterAndSortProducts(
        products,
        { ...filters, category: effectiveCategory, sub: "" },
        manufacturers
      );
      const seen = new Set(directMatches.map((p) => p.id));
      return [
        ...filterAndSortProducts(
          directMatches,
          { ...filters, category: "all", sub: "" },
          manufacturers
        ),
        ...categoryMatches.filter((p) => !seen.has(p.id)),
      ];
    }
    if (filters.family) return [];
    return filterAndSortProducts(products, filters, manufacturers);
  }, [filters, activeSub, products, manufacturers]);

  const activeFamilyLabel = useMemo(() => {
    if (filters.brand) return filters.brand;
    if (activeSub) return activeSub.name;
    if (filters.sub) return filters.sub;
    if (!filters.family) return "";
    const match = BROWSE_CATEGORIES.find((c) => c.id === filters.family);
    return match ? match.name : filters.family;
  }, [filters.brand, filters.family, filters.sub, activeSub]);

  const handleFilterChange = useCallback(
    (field, value) => {
      const prev = filtersRef.current;
      let next;
      if (field === "sub") {
        const pickedLegacy = findSubcategoryById(value);
        if (!value) {
          next = {
            ...prev,
            sub: "",
            brand: "",
            family: "",
          };
        } else if (pickedLegacy) {
          next = {
            ...prev,
            sub: value,
            brand: "",
            family: !pickedLegacy.catalogCategory ? pickedLegacy.parentId : "",
            category:
              pickedLegacy.catalogCategory && pickedLegacy.catalogCategory !== "all"
                ? pickedLegacy.catalogCategory
                : "all",
          };
        } else {
          // Real DB subcategory name — auto-align category only if it narrows incompatibly
          const matchCat = prev.category !== "all"
            ? products.some(
                (p) =>
                  String(p.category || "").toLowerCase() === prev.category.toLowerCase() &&
                  String(p.subcategory || "").toLowerCase() === value.toLowerCase()
              )
            : true;
          next = {
            ...prev,
            sub: value,
            brand: "",
            family: "",
            category: matchCat ? prev.category : "all",
          };
        }
      } else if (field === "category") {
        const keepSub =
          value !== "all" &&
          prev.sub &&
          products.some(
            (p) =>
              String(p.category || "").toLowerCase() === value.toLowerCase() &&
              String(p.subcategory || "").toLowerCase() === prev.sub.toLowerCase()
          );
        next = {
          ...prev,
          category: value,
          family: "",
          brand: "",
          sub: keepSub ? prev.sub : "",
        };
      } else if (field === "family") {
        next = {
          ...prev,
          family: value,
          category: "all",
          sub: "",
          brand: "",
        };
      } else {
        next = {
          ...prev,
          [field]: value,
        };
      }
      filtersRef.current = next;
      setFilters(next);
      if (path === "/products") {
        navigate(buildProductsUrl(next), { replace: true, preserveScroll: true });
      }
    },
    [path, navigate, products]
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
          products={products}
          categories={allCategories}
          manufacturers={manufacturers}
          lineCardBrands={lineCardBrands}
          onNavigate={handleAppNavigate}
        />
      );
    }

    if (path === "/products") {
      return (
        <ProductsPage
          categories={allCategories}
          subcategoriesByCategory={subcategoriesByCategory}
          manufacturers={manufacturers}
          manufacturerCounts={manufacturerCounts}
          grades={availableGrades}
          packages={packages}
          shortcuts={quickShortcuts}
          filteredProducts={filteredProducts}
          totalProductCount={products.length}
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
        ? allCategories.find((c) => c.id === activeProduct.category) ||
          (activeProduct.category
            ? {
                id: activeProduct.category,
                name: activeProduct.category,
                shortName: activeProduct.category,
              }
            : null)
        : null;
      const manufacturer = activeProduct
        ? manufacturers.find((m) => m.id === activeProduct.manufacturerId) || null
        : null;
      const relatedProducts = activeProduct
        ? products.filter(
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
          products={products}
          initialSystemId={params.get("system") || ""}
          onNavigate={handleAppNavigate}
        />
      );
    }

    if (path === "/tools") {
      return <ToolsPage products={products} onNavigate={handleAppNavigate} />;
    }

    if (path === "/manufacturers") {
      return (
        <ManufacturersPage
          brands={lineCardBrands}
          manufacturers={manufacturers}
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
          products={products}
          initialPart={params.get("part") || ""}
          onNavigate={handleAppNavigate}
        />
      );
    }

    if (path === "/about") {
      return <AboutPage categories={allCategories.slice(0, 6)} onNavigate={handleAppNavigate} />;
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

  // Render Admin Portal as a completely standalone dashboard (no public Header/Footer/WhatsApp)
  if (path === "/admin") {
    return (
      <AdminPage
        products={products}
        categories={CATEGORIES}
        manufacturers={manufacturers}
        grades={GRADES}
        hasLocalOverrides={hasLocalOverrides}
        backendMode={BACKEND_MODE}
        apiMode={BACKEND_MODE !== "local"}
        apiError={apiError}
        authChecking={authChecking}
        adminToken={adminToken}
        adminEmail={adminEmail}
        onAdminLogin={handleAdminAuthenticated}
        onAdminLogout={handleAdminLogout}
        onSaveProduct={handleSaveProduct}
        onDeleteProduct={handleDeleteProduct}
        onToggleFeatured={handleToggleFeatured}
        onSaveManufacturer={handleSaveManufacturer}
        onDeleteManufacturer={handleDeleteManufacturer}
        onImportProducts={handleImportProducts}
        onResetCatalog={handleResetCatalog}
        onNavigate={handleAppNavigate}
      />
    );
  }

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

      <Footer categories={allCategories.slice(0, 6)} onNavigate={handleAppNavigate} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        products={products}
        manufacturers={manufacturers}
        onNavigate={handleAppNavigate}
      />

      <RequestQuoteModal
        open={quoteModalOpen}
        products={products}
        manufacturers={manufacturers}
        initialPartId={quotePartId}
        onClose={closeQuoteModal}
      />

      <FloatingWhatsApp hidden={quoteModalOpen || mobileMenuOpen} />
    </div>
  );
}
