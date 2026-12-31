import React, { useEffect, useMemo, useRef, useState } from "react";
import { getProductMedia } from "../data/media.js";
import { ALL_SUBCATEGORIES } from "../data/categories.js";
import {
  PRESET_PRODUCT_IMAGES,
  STOCK_STATUS_OPTIONS,
  STOCK_STATUS_STYLES,
  exportProductsJson,
  isSafeImageUrl,
  parseImportedInventory,
  slugifyPartId,
} from "../utils/inventoryStore.js";
import { loginAdmin } from "../utils/inventoryApi.js";
import {
  signInSupabaseAdmin,
  uploadMediaToSupabase,
} from "../utils/supabaseApi.js";
import { AdminManufacturerDrawer } from "../components/admin/AdminManufacturerDrawer.jsx";
import {
  AdminCategoriesView,
  AdminManufacturersView,
  AdminOverviewView,
  AdminSettingsView,
  CategoryIcon,
  ExternalIcon,
  FactoryIcon,
  InventoryIcon,
  LogoutIcon,
  OverviewIcon,
  SettingsIcon,
} from "../components/admin/AdminDashboardViews.jsx";
import {
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  MenuIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from "../components/Icons.jsx";

const ADMIN_TABS = [
  { id: "overview", label: "Overview", icon: OverviewIcon },
  { id: "inventory", label: "Inventory", icon: InventoryIcon },
  { id: "categories", label: "Categories", icon: CategoryIcon },
  { id: "manufacturers", label: "Manufacturers", icon: FactoryIcon },
  { id: "settings", label: "Data & Sync", icon: SettingsIcon },
];

function readInitialTab() {
  if (typeof window === "undefined") return "overview";
  const tab = new URLSearchParams(window.location.search).get("tab");
  return ADMIN_TABS.some((t) => t.id === tab) ? tab : "overview";
}

function createEmptyDraft(manufacturers) {
  return {
    id: "",
    isNew: true,
    partNumber: "",
    name: "",
    manufacturerId: manufacturers[0]?.id || "",
    category: "",
    subcategory: "",
    grade: "Industrial",
    package: "",
    mount: "SMD",
    featured: false,
    badge: "",
    sampleStatus: "In Stock",
    stockQty: "",
    leadTime: "",
    summary: "",
    datasheetNote: "",
    imageUrl: "",
    tagsText: "",
    keySpecs: [
      { label: "", value: "" },
      { label: "", value: "" },
      { label: "", value: "" },
    ],
    specRows: [
      { key: "Supply Voltage", value: "" },
      { key: "Operating Temp", value: "" },
      { key: "Package", value: "" },
    ],
    pricingRows: [{ minQty: "1", unitPrice: "" }],
  };
}

function productToDraft(product, isDuplicate = false) {
  const specEntries = Object.entries(product.specs || {});
  const keySpecs = (product.keySpecs || []).map((s) => ({
    label: s.label || "",
    value: s.value || "",
  }));
  const pricingRows = (product.pricingTiers || []).map((t) => ({
    minQty: String(t.minQty ?? 1),
    unitPrice: String(t.unitPrice ?? ""),
  }));

  return {
    id: isDuplicate ? "" : product.id,
    isNew: isDuplicate,
    partNumber: isDuplicate ? `${product.partNumber}-COPY` : product.partNumber,
    name: isDuplicate ? `${product.name} (Copy)` : product.name,
    manufacturerId: product.manufacturerId || "",
    category: product.category || "",
    subcategory: product.subcategory || "",
    grade: product.grade || "Industrial",
    package: product.package || "",
    mount: product.mount || "SMD",
    featured: isDuplicate ? false : Boolean(product.featured),
    badge: product.badge || "",
    sampleStatus: product.sampleStatus || "Sample Available",
    stockQty:
      product.stockQty === null || product.stockQty === undefined
        ? ""
        : String(product.stockQty),
    leadTime: product.leadTime || "",
    summary: product.summary || "",
    datasheetNote: product.datasheetNote || "",
    imageUrl: product.imageUrl || "",
    tagsText: (product.tags || []).join(", "),
    keySpecs: keySpecs.length > 0 ? keySpecs : [{ label: "", value: "" }],
    specRows:
      specEntries.length > 0
        ? specEntries.map(([key, value]) => ({ key, value: String(value) }))
        : [{ key: "", value: "" }],
    pricingRows:
      pricingRows.length > 0 ? pricingRows : [{ minQty: "1", unitPrice: "" }],
  };
}

export function AdminPage({
  products = [],
  categories = [],
  manufacturers = [],
  grades = [],
  hasLocalOverrides = false,
  backendMode = "local",
  apiMode = false,
  apiError = "",
  authChecking = false,
  adminToken = "",
  adminEmail = "",
  onAdminLogin,
  onAdminLogout,
  onSaveProduct,
  onDeleteProduct,
  onToggleFeatured,
  onSaveManufacturer,
  onDeleteManufacturer,
  onImportProducts,
  onResetCatalog,
  onNavigate,
}) {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState(readInitialTab);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
    if (typeof window !== "undefined") {
      const nextUrl = tabId === "overview" ? "/admin" : `/admin?tab=${tabId}`;
      window.history.replaceState({}, "", nextUrl);
    }
  };

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [manufacturerFilter, setManufacturerFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [gradeFilter, setGradeFilter] = useState("all");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [draft, setDraft] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [mfrDrawerOpen, setMfrDrawerOpen] = useState(false);
  const [editingMfr, setEditingMfr] = useState(null);
  const [confirmDeleteMfr, setConfirmDeleteMfr] = useState(null);
  const [toast, setToast] = useState(null);
  const [uploadingProductImg, setUploadingProductImg] = useState(false);

  const fileInputRef = useRef(null);
  const productImgInputRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = (message, tone = "ok") => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ message, tone });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen && !confirmDelete && !confirmReset && !confirmDeleteMfr) {
      return undefined;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setConfirmDelete(null);
        setConfirmReset(false);
        setConfirmDeleteMfr(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen, confirmDelete, confirmReset, confirmDeleteMfr]);

  const categoryMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories]
  );
  const subcategoryMap = useMemo(
    () => Object.fromEntries(ALL_SUBCATEGORIES.map((s) => [s.id, s])),
    []
  );
  const categoryOptions = useMemo(() => {
    const map = new Map();
    for (const c of categories) {
      map.set(c.id, { id: c.id, label: c.name, shortLabel: c.shortName });
    }
    for (const p of products) {
      if (p.category && !map.has(p.category)) {
        map.set(p.category, {
          id: p.category,
          label: p.category,
          shortLabel: p.category,
        });
      }
    }
    return [...map.values()];
  }, [categories, products]);
  const subcategorySuggestions = useMemo(() => {
    const seen = new Set();
    const list = [];
    for (const s of ALL_SUBCATEGORIES) {
      const key = s.name.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ value: s.name, parent: s.parentName });
      }
    }
    for (const p of products) {
      const custom = String(p.subcategory || "").trim();
      if (!custom || subcategoryMap[custom]) continue;
      const key = custom.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ value: custom, parent: "Custom" });
      }
    }
    return list;
  }, [products, subcategoryMap]);
  const manufacturerMap = useMemo(
    () => Object.fromEntries(manufacturers.map((m) => [m.id, m])),
    [manufacturers]
  );

  // Live inventory summary metrics computed strictly from current records
  const stats = useMemo(() => {
    const total = products.length;
    const available = products.filter(
      (p) => p.sampleStatus === "In Stock" || p.sampleStatus === "Sample Available"
    ).length;
    const attention = products.filter(
      (p) => p.sampleStatus === "Low Stock" || p.sampleStatus === "Out of Stock"
    ).length;
    const featured = products.filter((p) => p.featured).length;
    const trackedItems = products.filter(
      (p) => p.stockQty !== null && p.stockQty !== undefined
    );
    const totalUnits =
      trackedItems.length > 0
        ? trackedItems.reduce((sum, p) => sum + Number(p.stockQty || 0), 0)
        : null;
    return { total, available, attention, featured, totalUnits };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== "all" && p.category !== categoryFilter) {
        return false;
      }
      if (manufacturerFilter !== "all" && p.manufacturerId !== manufacturerFilter)
        return false;
      if (statusFilter !== "all" && p.sampleStatus !== statusFilter) return false;
      if (gradeFilter !== "all" && p.grade !== gradeFilter) return false;
      if (q) {
        const mfrName = manufacturerMap[p.manufacturerId]?.name || "";
        const catName = categoryMap[p.category]?.name || "";
        const subName = subcategoryMap[p.subcategory]?.name || "";
        const haystack = [
          p.partNumber,
          p.name,
          p.summary,
          p.package,
          p.grade,
          mfrName,
          catName,
          subName,
          ...(p.tags || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    products,
    search,
    categoryFilter,
    manufacturerFilter,
    statusFilter,
    gradeFilter,
    manufacturerMap,
    categoryMap,
    subcategoryMap,
  ]);

  const hasActiveFilters =
    search.trim() !== "" ||
    categoryFilter !== "all" ||
    manufacturerFilter !== "all" ||
    statusFilter !== "all" ||
    gradeFilter !== "all";

  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("all");
    setManufacturerFilter("all");
    setStatusFilter("all");
    setGradeFilter("all");
  };

  const openAddDrawer = () => {
    setDraft(createEmptyDraft(manufacturers));
    setFormErrors({});
    setDrawerOpen(true);
  };

  const openEditDrawer = (product, isDuplicate = false) => {
    const nextDraft = productToDraft(product, isDuplicate);
    nextDraft.category = categoryMap[product.category]?.name || product.category || "";
    nextDraft.subcategory =
      subcategoryMap[product.subcategory]?.name || product.subcategory || "";
    setDraft(nextDraft);
    setFormErrors({});
    setDrawerOpen(true);
  };

  const updateDraftField = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSave = async (e, viewAfter = false) => {
    e?.preventDefault();
    if (!draft || isSaving) return;

    const errors = {};
    const partNumber = draft.partNumber.trim();
    const name = draft.name.trim();
    const summary = draft.summary.trim();

    if (!partNumber) errors.partNumber = "Part number is required.";
    if (!name) errors.name = "Product name is required.";
    if (!draft.category.trim()) errors.category = "Category is required.";
    if (!summary) errors.summary = "Description is required.";

    if (partNumber) {
      const duplicate = products.find(
        (p) =>
          p.partNumber.toLowerCase() === partNumber.toLowerCase() &&
          (draft.isNew || p.id !== draft.id)
      );
      if (duplicate) {
        errors.partNumber = `Part number "${partNumber}" already exists.`;
      }
    }

    if (draft.stockQty !== "") {
      const num = Number(draft.stockQty);
      if (!Number.isFinite(num) || num < 0 || !Number.isInteger(num)) {
        errors.stockQty = "Enter a whole number (0 or higher).";
      }
    }

    if (draft.imageUrl.trim() && !isSafeImageUrl(draft.imageUrl)) {
      errors.imageUrl = "Use a valid https://, http://, or /images/... path.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const specs = {};
    for (const row of draft.specRows) {
      const key = row.key.trim();
      const value = row.value.trim();
      if (key && value) specs[key] = value;
    }

    const keySpecs = draft.keySpecs
      .map((s) => ({ label: s.label.trim(), value: s.value.trim() }))
      .filter((s) => s.label && s.value);

    const pricingTiers = draft.pricingRows
      .filter((t) => t.unitPrice !== "" && Number.isFinite(Number(t.unitPrice)))
      .map((t) => ({
        minQty: Math.max(1, Math.floor(Number(t.minQty) || 1)),
        unitPrice: Math.max(0, Number(t.unitPrice) || 0),
      }))
      .sort((a, b) => a.minQty - b.minQty);

    let nextId = draft.id;
    if (draft.isNew || !nextId) {
      const baseSlug = slugifyPartId(partNumber, name);
      let candidate = baseSlug;
      let counter = 2;
      while (products.some((p) => p.id.toLowerCase() === candidate.toLowerCase())) {
        candidate = `${baseSlug}-${counter}`;
        counter += 1;
      }
      nextId = candidate;
    }

    const rawCategoryInput = draft.category.trim();
    const rawSubInput = draft.subcategory.trim();
    const matchedCategory = categories.find(
      (c) =>
        c.id.toLowerCase() === rawCategoryInput.toLowerCase() ||
        c.name.toLowerCase() === rawCategoryInput.toLowerCase() ||
        c.shortName.toLowerCase() === rawCategoryInput.toLowerCase()
    );
    const matchedSub = ALL_SUBCATEGORIES.find(
      (s) =>
        s.id.toLowerCase() === rawSubInput.toLowerCase() ||
        s.name.toLowerCase() === rawSubInput.toLowerCase()
    );

    const payload = {
      id: nextId,
      partNumber,
      name,
      manufacturerId: draft.manufacturerId || manufacturers[0]?.id || "",
      category: matchedCategory ? matchedCategory.id : rawCategoryInput,
      subcategory: rawSubInput
        ? matchedSub
          ? matchedSub.id
          : rawSubInput
        : "",
      grade: draft.grade || "Industrial",
      package: draft.package.trim() || "SMD",
      mount: draft.mount || "SMD",
      featured: Boolean(draft.featured),
      badge: draft.badge.trim(),
      sampleStatus: draft.sampleStatus || "In Stock",
      stockQty: draft.stockQty === "" ? null : Number(draft.stockQty),
      leadTime: draft.leadTime.trim(),
      summary,
      datasheetNote: draft.datasheetNote.trim(),
      imageUrl: draft.imageUrl.trim(),
      tags: draft.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      keySpecs,
      specs,
      pricingTiers,
      updatedAt: new Date().toISOString(),
    };

    setIsSaving(true);
    const result = await onSaveProduct(payload, draft.isNew);
    setIsSaving(false);
    if (result && result.ok === false) {
      showToast(result.error || "Could not save changes.", "error");
      return;
    }

    const finalId = result?.product?.id || nextId;
    setDrawerOpen(false);
    setDraft(null);
    showToast(draft.isNew ? `Added ${partNumber}` : `Updated ${partNumber}`);

    if (viewAfter) {
      onNavigate?.(`/products/${encodeURIComponent(finalId)}`);
    }
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const text = await file.text();
    const parsed = parseImportedInventory(text);
    if (!parsed.ok) {
      showToast(parsed.error, "error");
      return;
    }
    const res = await onImportProducts(parsed.products);
    if (res && res.ok === false) {
      showToast(res.error || "Could not import inventory.", "error");
      return;
    }
    showToast(`Imported ${parsed.products.length} products`);
  };

  const handleExport = () => {
    exportProductsJson(products);
    showToast(`Exported ${products.length} products as JSON`);
  };

  const handleConfirmDelete = async () => {
    if (!confirmDelete) return;
    const res = await onDeleteProduct(confirmDelete.id);
    if (res && res.ok === false) {
      showToast(res.error || "Could not delete product.", "error");
      setConfirmDelete(null);
      return;
    }
    showToast(`Deleted ${confirmDelete.partNumber}`);
    setConfirmDelete(null);
  };

  const handleConfirmReset = async () => {
    const res = await onResetCatalog();
    if (res && res.ok === false) {
      showToast(res.error || "Could not reset catalog.", "error");
      setConfirmReset(false);
      return;
    }
    clearFilters();
    setConfirmReset(false);
    showToast("Catalog reset to default dataset");
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (loginLoading) return;
    setLoginError("");
    setLoginLoading(true);
    const res =
      backendMode === "supabase"
        ? await signInSupabaseAdmin(loginEmail, loginPassword)
        : await loginAdmin(loginEmail, loginPassword);
    setLoginLoading(false);
    if (!res.ok) {
      setLoginError(res.error || "Sign in failed.");
      return;
    }
    setLoginPassword("");
    onAdminLogin?.(res.token, res.admin?.email || loginEmail);
  };

  const handleProductImageUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || backendMode !== "supabase") return;
    setUploadingProductImg(true);
    const res = await uploadMediaToSupabase(file, "products");
    setUploadingProductImg(false);
    if (!res.ok) {
      setFormErrors((prev) => ({
        ...prev,
        imageUrl: res.error || "Upload failed.",
      }));
      return;
    }
    updateDraftField("imageUrl", res.url);
    showToast("Product image uploaded to Supabase Storage");
  };

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate?.(path);
  };

  const previewMedia = draft
    ? getProductMedia({
        id: draft.id || "draft",
        name: draft.name || "Product preview",
        partNumber: draft.partNumber,
        category: draft.category,
        imageUrl: isSafeImageUrl(draft.imageUrl) ? draft.imageUrl : "",
      })
    : null;

  if (apiMode && authChecking) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F9FC] px-4">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#CBD8EA] border-t-[#1749AD]" />
        <p className="m-0 mt-4 text-[0.86rem] font-medium text-[#64748B]">
          Verifying admin session...
        </p>
      </div>
    );
  }

  if (apiMode && !adminToken) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F9FC] px-4 py-12">
        <div className="mb-6 flex items-center gap-2.5">
          <img
            src="/images/naemcon-mark.png"
            alt="NAEMCON"
            className="h-9 w-auto object-contain"
          />
          <div>
            <div className="text-[1rem] font-semibold leading-none tracking-[-0.01em] text-[#0B1929]">
              NAEMCON
            </div>
            <div className="mt-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
              Admin Portal
            </div>
          </div>
        </div>

        <div className="w-full max-w-[420px] rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-[0_12px_36px_rgba(11,25,41,0.06)]">
          <h1 className="m-0 text-[1.5rem] font-semibold tracking-[-0.025em] text-[#0B1929]">
            Sign in
          </h1>
          <p className="m-0 mt-1.5 text-[0.86rem] leading-[1.55] text-[#64748B]">
            Sign in with your backend admin account to manage inventory and product details.
          </p>

          {apiError && (
            <p className="m-0 mt-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[0.8rem] text-[#DC2626]">
              {apiError}
            </p>
          )}

          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-login-email"
                className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
              >
                Admin Email
              </label>
              <input
                id="admin-login-email"
                type="email"
                required
                autoComplete="username"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@company.com"
                className="h-11 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.88rem]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-login-password"
                className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
              >
                Password
              </label>
              <input
                id="admin-login-password"
                type="password"
                required
                autoComplete="current-password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password"
                className="h-11 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.88rem]"
              />
            </div>

            {loginError && (
              <p className="m-0 text-[0.8rem] font-medium text-[#DC2626]">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="btn-soft inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#1749AD] px-4 text-[0.9rem] font-medium text-white hover:bg-[#123B8C] disabled:bg-[#CBD5E1] disabled:text-[#64748B]"
            >
              {loginLoading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>

        <a
          href="/"
          onClick={(e) => go(e, "/")}
          className="mt-5 text-[0.82rem] font-medium text-[#64748B] hover:text-[#1749AD]"
        >
          ← Back to Storefront
        </a>
      </div>
    );
  }

  const activeTabMeta = ADMIN_TABS.find((t) => t.id === activeTab) || ADMIN_TABS[0];

  const handleFilterAndOpenInventory = (field, value) => {
    setSearch("");
    setCategoryFilter(field === "category" ? value : "all");
    setManufacturerFilter(field === "manufacturer" ? value : "all");
    setStatusFilter("all");
    setGradeFilter("all");
    selectTab("inventory");
  };

  const handleAddInCategory = (categoryLabel) => {
    const nextDraft = createEmptyDraft(manufacturers);
    nextDraft.category = categoryLabel;
    setDraft(nextDraft);
    setFormErrors({});
    setDrawerOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-[#F7F9FC] text-[#0B1929]">
      {/* Hidden JSON import input shared across tabs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleImportFile}
        className="hidden"
        aria-label="Import inventory JSON"
      />

      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#071222]/45 lg:hidden"
        />
      )}

      {/* Standalone Admin Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] shrink-0 flex-col border-r border-[#E2E8F0] bg-white transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-2 border-b border-[#E2E8F0] px-5">
          <button
            type="button"
            onClick={() => selectTab("overview")}
            className="flex items-center gap-2.5 text-left"
          >
            <img
              src="/images/naemcon-mark.png"
              alt="NAEMCON"
              className="h-8 w-auto object-contain"
            />
            <div>
              <div className="text-[0.94rem] font-semibold leading-none tracking-[-0.015em] text-[#0B1929]">
                NAEMCON
              </div>
              <div className="mt-1 text-[0.64rem] font-semibold uppercase tracking-[0.15em] text-[#1749AD]">
                Admin Portal
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F1F5F9] lg:hidden"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Admin navigation">
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => selectTab(tab.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-[0.86rem] font-medium transition-colors ${
                  isActive
                    ? "bg-[#EDF3FA] text-[#1749AD]"
                    : "text-[#475569] hover:bg-[#F7F9FC] hover:text-[#0B1929]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon size={17} />
                  <span>{tab.label}</span>
                </span>
                {tab.id === "inventory" && (
                  <span className="tabular-mono rounded-full bg-white px-2 py-0.5 text-[0.7rem] font-semibold text-[#64748B] ring-1 ring-[#E2E8F0]">
                    {products.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-[#E2E8F0] p-3">
          <a
            href="/"
            onClick={(e) => go(e, "/")}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-[0.84rem] font-medium text-[#475569] hover:bg-[#F7F9FC] hover:text-[#0B1929]"
          >
            <span>View Storefront</span>
            <ExternalIcon size={14} className="text-[#64748B]" />
          </a>

          {apiMode && (
            <button
              type="button"
              onClick={onAdminLogout}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-[0.84rem] font-medium text-[#64748B] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
            >
              <span className="truncate">{adminEmail || "Sign out"}</span>
              <LogoutIcon size={14} />
            </button>
          )}
        </div>
      </aside>

      {/* Admin Main Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Admin Topbar */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0B1929] lg:hidden"
            >
              <MenuIcon size={18} />
            </button>
            <div className="flex min-w-0 items-center gap-2.5">
              <h1 className="m-0 truncate text-[1.1rem] font-semibold tracking-[-0.02em] text-[#0B1929] sm:text-[1.18rem]">
                {activeTabMeta.label}
              </h1>
              <span
                className={`hidden items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.7rem] font-medium ring-1 sm:inline-flex ${
                  apiMode
                    ? "bg-[#F0FDF4] text-[#15803D] ring-[#BBF7D0]"
                    : "bg-[#EDF3FA] text-[#1749AD] ring-[#CBD8EA]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    apiMode ? "bg-[#16A34A]" : "bg-[#1749AD]"
                  }`}
                />
                {backendMode === "supabase"
                  ? "Supabase"
                  : apiMode
                    ? "Live API"
                    : "Local"}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="btn-soft hidden h-9 items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 text-[0.8rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD] md:inline-flex"
            >
              <DownloadIcon size={14} />
              <span>Export</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (activeTab === "manufacturers") {
                  setEditingMfr(null);
                  setMfrDrawerOpen(true);
                } else {
                  openAddDrawer();
                }
              }}
              className="btn-soft inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#1749AD] px-3.5 text-[0.82rem] font-medium text-white hover:bg-[#123B8C]"
            >
              <PlusIcon size={15} />
              <span className="hidden sm:inline">
                {activeTab === "manufacturers"
                  ? "Add Manufacturer"
                  : "Add Product"}
              </span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </header>

        {/* Active Dashboard View */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeTab === "overview" && (
            <AdminOverviewView
              products={products}
              stats={stats}
              categoryOptions={categoryOptions}
              manufacturers={manufacturers}
              onSelectCategory={(catId) =>
                handleFilterAndOpenInventory("category", catId)
              }
              onSelectManufacturer={(mfrId) =>
                handleFilterAndOpenInventory("manufacturer", mfrId)
              }
              onEditProduct={(product) => openEditDrawer(product, false)}
              onAddProduct={openAddDrawer}
              onOpenInventory={() => selectTab("inventory")}
              onExport={handleExport}
              onNavigate={onNavigate}
            />
          )}

          {activeTab === "categories" && (
            <AdminCategoriesView
              products={products}
              categoryOptions={categoryOptions}
              subcategoryMap={subcategoryMap}
              onSelectCategory={(catId) =>
                handleFilterAndOpenInventory("category", catId)
              }
              onAddInCategory={handleAddInCategory}
            />
          )}

          {activeTab === "manufacturers" && (
            <AdminManufacturersView
              products={products}
              manufacturers={manufacturers}
              onSelectManufacturer={(mfrId) =>
                handleFilterAndOpenInventory("manufacturer", mfrId)
              }
              onAddManufacturer={() => {
                setEditingMfr(null);
                setMfrDrawerOpen(true);
              }}
              onEditManufacturer={(mfr) => {
                setEditingMfr(mfr);
                setMfrDrawerOpen(true);
              }}
              onDeleteManufacturer={(mfr) => setConfirmDeleteMfr(mfr)}
            />
          )}

          {activeTab === "settings" && (
            <AdminSettingsView
              backendMode={backendMode}
              apiMode={apiMode}
              adminEmail={adminEmail}
              hasLocalOverrides={hasLocalOverrides}
              productCount={products.length}
              onImportClick={() => fileInputRef.current?.click()}
              onExport={handleExport}
              onResetClick={() => setConfirmReset(true)}
              onLogout={onAdminLogout}
            />
          )}

          {activeTab === "inventory" && (
            <section>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-[340px]">
            <SearchIcon
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
            />
            <label htmlFor="admin-search" className="sr-only">
              Search inventory
            </label>
            <input
              id="admin-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search part #, name, description..."
              className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white pl-9 pr-3 text-base text-[#0B1929] placeholder:text-[#64748B] focus:border-[#1749AD] focus:outline-none sm:text-[0.84rem]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-10 rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.82rem]"
            >
              <option value="all">All Categories</option>
              {categoryOptions.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.shortLabel}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by manufacturer"
              value={manufacturerFilter}
              onChange={(e) => setManufacturerFilter(e.target.value)}
              className="h-10 rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.82rem]"
            >
              <option value="all">All Manufacturers</option>
              {manufacturers.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.shortName}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.82rem]"
            >
              <option value="all">All Statuses</option>
              {STOCK_STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by grade"
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="h-10 rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.82rem]"
            >
              <option value="all">All Grades</option>
              {grades.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="col-span-2 h-10 px-2 text-[0.8rem] font-medium text-[#1749AD] hover:underline sm:col-span-1"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[0.8rem] text-[#64748B]">
          <span>
            Showing <strong className="text-[#0B1929]">{filteredProducts.length}</strong> of{" "}
            <strong className="text-[#0B1929]">{products.length}</strong> products
          </span>
          {hasLocalOverrides && (
            <span className="inline-flex items-center gap-1.5 text-[0.76rem] font-medium text-[#1749AD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1749AD]" />
              Local browser edits active
            </span>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-[#E2E8F0] bg-white px-6 py-14 text-center">
            <p className="m-0 text-[0.95rem] font-medium text-[#0B1929]">
              No matching inventory items
            </p>
            <p className="m-0 mt-1 text-[0.84rem] text-[#64748B]">
              Try adjusting your search query or filters, or add a new product.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="btn-soft inline-flex h-9 items-center rounded-lg border border-[#CBD5E1] bg-white px-4 text-[0.82rem] font-medium text-[#0B1929] hover:border-[#1749AD]"
                >
                  Clear filters
                </button>
              )}
              <button
                type="button"
                onClick={openAddDrawer}
                className="btn-soft inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1749AD] px-4 text-[0.82rem] font-medium text-white hover:bg-[#123B8C]"
              >
                <PlusIcon size={14} />
                Add Product
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white lg:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F7F9FC] text-[0.7rem] font-semibold uppercase tracking-[0.07em] text-[#64748B]">
                    <th scope="col" className="px-4 py-3">
                      Product
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Family / Brand
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Package / Grade
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Status
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Qty
                    </th>
                    <th scope="col" className="px-4 py-3 text-center">
                      Featured
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {filteredProducts.map((product) => {
                    const media = getProductMedia(product);
                    const cat = categoryMap[product.category];
                    const mfr = manufacturerMap[product.manufacturerId];
                    const statusClass =
                      STOCK_STATUS_STYLES[product.sampleStatus] ||
                      "bg-[#F1F5F9] text-[#475569] ring-[#CBD5E1]";

                    return (
                      <tr
                        key={product.id}
                        className="transition-colors hover:bg-[#F8FAFC]"
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3.5">
                            <img
                              src={media.src}
                              alt=""
                              loading="lazy"
                              className="h-12 w-16 shrink-0 rounded-lg bg-[#EEF2F7] object-cover"
                            />
                            <div className="min-w-0 max-w-[300px]">
                              <a
                                href={`/products/${encodeURIComponent(product.id)}`}
                                onClick={(e) =>
                                  go(e, `/products/${encodeURIComponent(product.id)}`)
                                }
                                className="block truncate text-[0.88rem] font-semibold text-[#0B1929] hover:text-[#1749AD]"
                              >
                                {product.name}
                              </a>
                              <div className="tabular-mono text-[0.74rem] font-medium text-[#1749AD]">
                                {product.partNumber}
                              </div>
                              <p className="m-0 mt-0.5 truncate text-[0.75rem] text-[#64748B]">
                                {product.summary || "No description"}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-3.5 text-[0.82rem]">
                          <div className="font-medium text-[#0B1929]">
                            {cat?.shortName || product.category || "—"}
                          </div>
                          {product.subcategory && (
                            <div className="text-[0.73rem] text-[#1749AD]">
                              {subcategoryMap[product.subcategory]?.name || product.subcategory}
                            </div>
                          )}
                          <div className="text-[0.76rem] text-[#64748B]">
                            {mfr?.shortName || product.manufacturerId || "—"}
                          </div>
                        </td>

                        <td className="px-4 py-3.5 text-[0.8rem]">
                          <div className="tabular-mono font-medium text-[#0B1929]">
                            {product.package}
                          </div>
                          <div className="text-[0.75rem] text-[#64748B]">
                            {product.grade}
                          </div>
                        </td>

                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.72rem] font-medium ring-1 ${statusClass}`}
                          >
                            {product.sampleStatus}
                          </span>
                          {product.leadTime && (
                            <div className="mt-1 text-[0.72rem] text-[#64748B]">
                              {product.leadTime}
                            </div>
                          )}
                        </td>

                        <td className="tabular-mono px-4 py-3.5 text-right text-[0.84rem] font-medium text-[#0B1929]">
                          {product.stockQty === null ||
                          product.stockQty === undefined
                            ? "—"
                            : product.stockQty.toLocaleString()}
                        </td>

                        <td className="px-4 py-3.5 text-center">
                          <button
                            type="button"
                            onClick={async () => {
                              const res = await onToggleFeatured(product.id);
                              if (res && res.ok === false) {
                                showToast(
                                  res.error || "Could not update Featured flag.",
                                  "error"
                                );
                                return;
                              }
                              showToast(
                                product.featured
                                  ? `Removed ${product.partNumber} from Featured`
                                  : `Marked ${product.partNumber} as Featured`
                              );
                            }}
                            aria-pressed={product.featured}
                            className={`inline-flex h-7 items-center rounded-full px-2.5 text-[0.72rem] font-medium transition-colors ${
                              product.featured
                                ? "bg-[#EDF3FA] text-[#1749AD] ring-1 ring-[#CBD8EA]"
                                : "bg-transparent text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#475569]"
                            }`}
                          >
                            {product.featured ? "Featured" : "Set"}
                          </button>
                        </td>

                        <td className="px-4 py-3.5">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditDrawer(product, false)}
                              className="inline-flex h-8 items-center rounded-lg border border-[#CBD5E1] bg-white px-3 text-[0.78rem] font-medium text-[#0B1929] transition-colors hover:border-[#1749AD] hover:text-[#1749AD]"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditDrawer(product, true)}
                              aria-label={`Duplicate ${product.partNumber}`}
                              title="Duplicate"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#64748B] transition-colors hover:border-[#CBD5E1] hover:text-[#0B1929]"
                            >
                              <CopyIcon size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDelete(product)}
                              aria-label={`Delete ${product.partNumber}`}
                              title="Delete"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#64748B] transition-colors hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                            >
                              <TrashIcon size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile / Tablet Card List */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
              {filteredProducts.map((product) => {
                const media = getProductMedia(product);
                const cat = categoryMap[product.category];
                const mfr = manufacturerMap[product.manufacturerId];
                const statusClass =
                  STOCK_STATUS_STYLES[product.sampleStatus] ||
                  "bg-[#F1F5F9] text-[#475569] ring-[#CBD5E1]";

                return (
                  <article
                    key={product.id}
                    className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-4"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={media.src}
                        alt=""
                        loading="lazy"
                        className="h-14 w-18 shrink-0 rounded-lg bg-[#EEF2F7] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <a
                          href={`/products/${encodeURIComponent(product.id)}`}
                          onClick={(e) =>
                            go(e, `/products/${encodeURIComponent(product.id)}`)
                          }
                          className="block truncate text-[0.9rem] font-semibold text-[#0B1929]"
                        >
                          {product.name}
                        </a>
                        <div className="tabular-mono text-[0.74rem] font-medium text-[#1749AD]">
                          {product.partNumber}
                        </div>
                        <div className="mt-0.5 text-[0.74rem] text-[#64748B]">
                          {[
                            mfr?.shortName,
                            cat?.shortName || product.category,
                            subcategoryMap[product.subcategory]?.name || product.subcategory,
                          ]
                            .filter(Boolean)
                            .join(" · ") || "—"}
                        </div>
                      </div>
                    </div>

                    <p className="m-0 mt-2.5 line-clamp-2 text-[0.8rem] leading-[1.45] text-[#475569]">
                      {product.summary || "No description"}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-[0.72rem]">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium ring-1 ${statusClass}`}
                      >
                        {product.sampleStatus}
                      </span>
                      <span className="tabular-mono text-[#475569]">
                        {product.package}
                      </span>
                      <span className="tabular-mono text-[#64748B]">
                        Qty:{" "}
                        {product.stockQty === null ||
                        product.stockQty === undefined
                          ? "—"
                          : product.stockQty.toLocaleString()}
                      </span>
                    </div>

                    <div className="mt-3.5 flex items-center gap-2 border-t border-[#F1F5F9] pt-3">
                      <button
                        type="button"
                        onClick={() => openEditDrawer(product, false)}
                        className="inline-flex h-9 flex-1 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[0.8rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditDrawer(product, true)}
                        aria-label={`Duplicate ${product.partNumber}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#64748B]"
                      >
                        <CopyIcon size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(product)}
                        aria-label={`Delete ${product.partNumber}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#FECACA] hover:text-[#DC2626]"
                      >
                        <TrashIcon size={14} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
            </section>
          )}
        </main>
      </div>

      {/* Slide-over Product Editor Drawer */}
      {drawerOpen && draft && (
        <div
          className="animate-backdrop-in fixed inset-0 z-[110] flex justify-end bg-[#071222]/55"
          role="dialog"
          aria-modal="true"
          aria-label={draft.isNew ? "Add new product" : `Edit ${draft.partNumber}`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <form
            onSubmit={(e) => handleSave(e, false)}
            className="flex h-full w-full max-w-[660px] flex-col bg-white shadow-[-12px_0_48px_rgba(11,25,41,0.18)]"
          >
            {/* Drawer Header */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E2E8F0] px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="m-0 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
                  {draft.isNew ? "New Inventory SKU" : "Modify Product"}
                </p>
                <h2 className="m-0 mt-0.5 truncate text-[1.18rem] font-semibold text-[#0B1929]">
                  {draft.isNew ? "Add Product" : draft.name || draft.partNumber}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close editor"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0B1929]"
              >
                <CloseIcon size={16} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-6">
              {/* Section 1: Basic Identity */}
              <fieldset className="m-0 space-y-4 border-0 p-0">
                <legend className="mb-3 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
                  Product Identity
                </legend>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ed-mpn"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Part Number <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="ed-mpn"
                      type="text"
                      value={draft.partNumber}
                      onChange={(e) =>
                        updateDraftField("partNumber", e.target.value)
                      }
                      placeholder="e.g. AX-G650-QFN44"
                      className="tabular-mono h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    />
                    {formErrors.partNumber && (
                      <p className="m-0 mt-1 text-[0.75rem] text-[#DC2626]">
                        {formErrors.partNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ed-name"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Product Name <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="ed-name"
                      type="text"
                      value={draft.name}
                      onChange={(e) => updateDraftField("name", e.target.value)}
                      placeholder="e.g. G650 GaN Half-Bridge Stage"
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    />
                    {formErrors.name && (
                      <p className="m-0 mt-1 text-[0.75rem] text-[#DC2626]">
                        {formErrors.name}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ed-cat"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Category <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="ed-cat"
                      type="text"
                      list="ed-category-options"
                      autoComplete="off"
                      value={draft.category}
                      onChange={(e) =>
                        updateDraftField("category", e.target.value)
                      }
                      placeholder="Select or type category..."
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] placeholder:text-[#94A3B8] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    />
                    <datalist id="ed-category-options">
                      {categoryOptions.map((c) => (
                        <option key={c.id} value={c.label} />
                      ))}
                    </datalist>
                    {formErrors.category && (
                      <p className="m-0 mt-1 text-[0.75rem] text-[#DC2626]">
                        {formErrors.category}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ed-subcat"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Subcategory{" "}
                      <span className="font-normal text-[#94A3B8]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="ed-subcat"
                      type="text"
                      list="ed-subcategory-options"
                      autoComplete="off"
                      value={draft.subcategory}
                      onChange={(e) =>
                        updateDraftField("subcategory", e.target.value)
                      }
                      placeholder="Select or type subcategory..."
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] placeholder:text-[#94A3B8] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    />
                    <datalist id="ed-subcategory-options">
                      {subcategorySuggestions.map((sub) => (
                        <option key={sub.value} value={sub.value}>
                          {sub.parent}
                        </option>
                      ))}
                    </datalist>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ed-mfr"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Manufacturer
                    </label>
                    <select
                      id="ed-mfr"
                      value={draft.manufacturerId}
                      onChange={(e) =>
                        updateDraftField("manufacturerId", e.target.value)
                      }
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    >
                      {manufacturers.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ed-grade"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Grade
                    </label>
                    <select
                      id="ed-grade"
                      value={draft.grade}
                      onChange={(e) =>
                        updateDraftField("grade", e.target.value)
                      }
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    >
                      {grades.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ed-pkg"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Package
                    </label>
                    <input
                      id="ed-pkg"
                      type="text"
                      value={draft.package}
                      onChange={(e) =>
                        updateDraftField("package", e.target.value)
                      }
                      placeholder="QFN-44"
                      className="tabular-mono h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ed-mount"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Mount Type
                    </label>
                    <select
                      id="ed-mount"
                      value={draft.mount}
                      onChange={(e) =>
                        updateDraftField("mount", e.target.value)
                      }
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    >
                      <option value="SMD">SMD</option>
                      <option value="Through-Hole">Through-Hole</option>
                      <option value="Module">Module</option>
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* Section 2: Inventory & Availability */}
              <fieldset className="m-0 space-y-4 border-t border-[#E2E8F0] pt-6">
                <legend className="mb-3 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
                  Inventory &amp; Availability
                </legend>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="ed-status"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Stock Status
                    </label>
                    <select
                      id="ed-status"
                      value={draft.sampleStatus}
                      onChange={(e) =>
                        updateDraftField("sampleStatus", e.target.value)
                      }
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    >
                      {STOCK_STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ed-qty"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Stock Quantity
                    </label>
                    <input
                      id="ed-qty"
                      type="number"
                      min="0"
                      step="1"
                      value={draft.stockQty}
                      onChange={(e) =>
                        updateDraftField("stockQty", e.target.value)
                      }
                      placeholder="Optional"
                      className="tabular-mono h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    />
                    {formErrors.stockQty && (
                      <p className="m-0 mt-1 text-[0.75rem] text-[#DC2626]">
                        {formErrors.stockQty}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ed-lead"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Lead Time
                    </label>
                    <input
                      id="ed-lead"
                      type="text"
                      value={draft.leadTime}
                      onChange={(e) =>
                        updateDraftField("leadTime", e.target.value)
                      }
                      placeholder="e.g. 2–3 wks"
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
                  <div>
                    <label
                      htmlFor="ed-badge"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Highlight Badge (Optional)
                    </label>
                    <input
                      id="ed-badge"
                      type="text"
                      value={draft.badge}
                      onChange={(e) =>
                        updateDraftField("badge", e.target.value)
                      }
                      placeholder="e.g. New, AEC-Q100*, Sub-1V"
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    />
                  </div>

                  <label className="flex h-10 cursor-pointer items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-[0.84rem] font-medium text-[#0B1929]">
                    <input
                      type="checkbox"
                      checked={draft.featured}
                      onChange={(e) =>
                        updateDraftField("featured", e.target.checked)
                      }
                      className="h-4 w-4 rounded accent-[#1749AD]"
                    />
                    <span>Show in Featured Products</span>
                  </label>
                </div>
              </fieldset>

              {/* Section 3: Description & Media */}
              <fieldset className="m-0 space-y-4 border-t border-[#E2E8F0] pt-6">
                <legend className="mb-3 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
                  Description &amp; Image
                </legend>

                <div>
                  <label
                    htmlFor="ed-summary"
                    className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                  >
                    Product Description <span className="text-[#DC2626]">*</span>
                  </label>
                  <textarea
                    id="ed-summary"
                    rows={4}
                    value={draft.summary}
                    onChange={(e) =>
                      updateDraftField("summary", e.target.value)
                    }
                    placeholder="Concise technical overview, key architecture highlights, and target applications..."
                    className="w-full resize-y rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-base leading-[1.55] text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                  />
                  {formErrors.summary && (
                    <p className="m-0 mt-1 text-[0.75rem] text-[#DC2626]">
                      {formErrors.summary}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ed-tags"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Search Tags (comma-separated)
                    </label>
                    <input
                      id="ed-tags"
                      type="text"
                      value={draft.tagsText}
                      onChange={(e) =>
                        updateDraftField("tagsText", e.target.value)
                      }
                      placeholder="gan, 650v, power, smd"
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ed-ds-note"
                      className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                    >
                      Datasheet Revision Note
                    </label>
                    <input
                      id="ed-ds-note"
                      type="text"
                      value={draft.datasheetNote}
                      onChange={(e) =>
                        updateDraftField("datasheetNote", e.target.value)
                      }
                      placeholder="Summary sheet Rev 1.0"
                      className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-3.5 sm:flex-row sm:items-start">
                  {previewMedia && (
                    <img
                      src={previewMedia.src}
                      alt="Selected product preview"
                      className="h-20 w-28 shrink-0 rounded-lg bg-[#E2E8F0] object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="ed-image-url"
                        className="block text-[0.78rem] font-medium text-[#334155]"
                      >
                        Product Image URL or preset
                      </label>
                      {backendMode === "supabase" && (
                        <>
                          <input
                            ref={productImgInputRef}
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/svg+xml"
                            onChange={handleProductImageUpload}
                            className="hidden"
                          />
                          <button
                            type="button"
                            disabled={uploadingProductImg}
                            onClick={() => productImgInputRef.current?.click()}
                            className="btn-soft inline-flex h-7 items-center rounded-md bg-[#1749AD] px-2.5 text-[0.72rem] font-medium text-white hover:bg-[#123B8C] disabled:bg-[#CBD5E1]"
                          >
                            {uploadingProductImg ? "Uploading..." : "Upload Image"}
                          </button>
                        </>
                      )}
                    </div>
                    <input
                      id="ed-image-url"
                      type="text"
                      value={draft.imageUrl}
                      onChange={(e) =>
                        updateDraftField("imageUrl", e.target.value)
                      }
                      placeholder="Leave blank for category default or enter /images/..."
                      className="h-9 w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.8rem]"
                    />
                    {formErrors.imageUrl && (
                      <p className="m-0 text-[0.74rem] text-[#DC2626]">
                        {formErrors.imageUrl}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {PRESET_PRODUCT_IMAGES.slice(0, 6).map((preset) => (
                        <button
                          key={preset.src}
                          type="button"
                          onClick={() => updateDraftField("imageUrl", preset.src)}
                          className={`rounded-md px-2 py-0.5 text-[0.69rem] font-medium transition-colors ${
                            draft.imageUrl === preset.src
                              ? "bg-[#1749AD] text-white"
                              : "bg-white text-[#475569] ring-1 ring-[#E2E8F0] hover:text-[#1749AD]"
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </fieldset>

              {/* Section 4: Key Highlights */}
              <fieldset className="m-0 space-y-3 border-t border-[#E2E8F0] pt-6">
                <div className="flex items-center justify-between gap-2">
                  <legend className="text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
                    Key Highlights (Product Card)
                  </legend>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraftField("keySpecs", [
                        ...draft.keySpecs,
                        { label: "", value: "" },
                      ])
                    }
                    className="inline-flex items-center gap-1 text-[0.76rem] font-medium text-[#1749AD] hover:underline"
                  >
                    <PlusIcon size={13} /> Add highlight
                  </button>
                </div>

                <div className="space-y-2">
                  {draft.keySpecs.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item.label}
                        onChange={(e) => {
                          const next = [...draft.keySpecs];
                          next[idx] = { ...next[idx], label: e.target.value };
                          updateDraftField("keySpecs", next);
                        }}
                        placeholder="Label (e.g. Process Node)"
                        className="h-9 min-w-0 flex-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.82rem]"
                      />
                      <input
                        type="text"
                        value={item.value}
                        onChange={(e) => {
                          const next = [...draft.keySpecs];
                          next[idx] = { ...next[idx], value: e.target.value };
                          updateDraftField("keySpecs", next);
                        }}
                        placeholder="Value (e.g. 5 nm FinFET)"
                        className="tabular-mono h-9 min-w-0 flex-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.82rem]"
                      />
                      <button
                        type="button"
                        aria-label="Remove highlight row"
                        onClick={() =>
                          updateDraftField(
                            "keySpecs",
                            draft.keySpecs.filter((_, i) => i !== idx)
                          )
                        }
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] hover:text-[#DC2626]"
                      >
                        <CloseIcon size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </fieldset>

              {/* Section 5: Technical Specifications Table */}
              <fieldset className="m-0 space-y-3 border-t border-[#E2E8F0] pt-6">
                <div className="flex items-center justify-between gap-2">
                  <legend className="text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
                    Technical Specifications
                  </legend>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraftField("specRows", [
                        ...draft.specRows,
                        { key: "", value: "" },
                      ])
                    }
                    className="inline-flex items-center gap-1 text-[0.76rem] font-medium text-[#1749AD] hover:underline"
                  >
                    <PlusIcon size={13} /> Add row
                  </button>
                </div>

                <div className="space-y-2">
                  {draft.specRows.map((row, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={row.key}
                        onChange={(e) => {
                          const next = [...draft.specRows];
                          next[idx] = { ...next[idx], key: e.target.value };
                          updateDraftField("specRows", next);
                        }}
                        placeholder="Parameter"
                        className="h-9 min-w-0 flex-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.82rem]"
                      />
                      <input
                        type="text"
                        value={row.value}
                        onChange={(e) => {
                          const next = [...draft.specRows];
                          next[idx] = { ...next[idx], value: e.target.value };
                          updateDraftField("specRows", next);
                        }}
                        placeholder="Value"
                        className="tabular-mono h-9 min-w-0 flex-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.82rem]"
                      />
                      <button
                        type="button"
                        aria-label="Remove specification row"
                        onClick={() =>
                          updateDraftField(
                            "specRows",
                            draft.specRows.filter((_, i) => i !== idx)
                          )
                        }
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] hover:text-[#DC2626]"
                      >
                        <CloseIcon size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </fieldset>

              {/* Section 6: Reference Pricing Tiers */}
              <fieldset className="m-0 space-y-3 border-t border-[#E2E8F0] pt-6">
                <div className="flex items-center justify-between gap-2">
                  <legend className="text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
                    Reference Pricing Tiers (Optional, USD)
                  </legend>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraftField("pricingRows", [
                        ...draft.pricingRows,
                        { minQty: "", unitPrice: "" },
                      ])
                    }
                    className="inline-flex items-center gap-1 text-[0.76rem] font-medium text-[#1749AD] hover:underline"
                  >
                    <PlusIcon size={13} /> Add tier
                  </button>
                </div>

                <div className="space-y-2">
                  {draft.pricingRows.map((row, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={row.minQty}
                        onChange={(e) => {
                          const next = [...draft.pricingRows];
                          next[idx] = { ...next[idx], minQty: e.target.value };
                          updateDraftField("pricingRows", next);
                        }}
                        placeholder="Min qty"
                        className="tabular-mono h-9 min-w-0 flex-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.82rem]"
                      />
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={row.unitPrice}
                        onChange={(e) => {
                          const next = [...draft.pricingRows];
                          next[idx] = {
                            ...next[idx],
                            unitPrice: e.target.value,
                          };
                          updateDraftField("pricingRows", next);
                        }}
                        placeholder="Unit price ($)"
                        className="tabular-mono h-9 min-w-0 flex-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.82rem]"
                      />
                      <button
                        type="button"
                        aria-label="Remove pricing tier"
                        onClick={() =>
                          updateDraftField(
                            "pricingRows",
                            draft.pricingRows.filter((_, i) => i !== idx)
                          )
                        }
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] hover:text-[#DC2626]"
                      >
                        <CloseIcon size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </fieldset>
            </div>

            {/* Sticky Drawer Footer */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F7F9FC] px-5 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="btn-soft inline-flex h-10 items-center rounded-lg border border-[#CBD5E1] bg-white px-4 text-[0.84rem] font-medium text-[#475569] hover:text-[#0B1929]"
              >
                Cancel
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSave(null, true)}
                  className="btn-soft hidden h-10 items-center gap-1.5 rounded-lg border border-[#CBD8EA] bg-white px-3.5 text-[0.82rem] font-medium text-[#1749AD] hover:bg-[#EDF3FA] sm:inline-flex"
                >
                  <span>Save &amp; View</span>
                  <ArrowRightIcon size={13} />
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="btn-soft inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#1749AD] px-5 text-[0.84rem] font-medium text-white hover:bg-[#123B8C] disabled:bg-[#CBD5E1] disabled:text-[#64748B]"
                >
                  <CheckIcon size={15} />
                  <span>
                    {isSaving
                      ? "Saving..."
                      : draft.isNew
                        ? "Add Product"
                        : "Save Changes"}
                  </span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div
          className="animate-backdrop-in fixed inset-0 z-[120] flex items-center justify-center bg-[#071222]/55 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm delete product"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setConfirmDelete(null);
          }}
        >
          <div className="animate-modal-pop w-full max-w-[420px] rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_64px_rgba(11,25,41,0.22)]">
            <h3 className="m-0 text-[1.1rem] font-semibold text-[#0B1929]">
              Delete {confirmDelete.partNumber}?
            </h3>
            <p className="m-0 mt-2 text-[0.88rem] leading-[1.55] text-[#475569]">
              <strong>{confirmDelete.name}</strong> will be removed from the
              catalog and local inventory. You can restore defaults later if
              needed.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="btn-soft inline-flex h-9 items-center rounded-lg border border-[#CBD5E1] bg-white px-4 text-[0.82rem] font-medium text-[#0B1929]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="btn-soft inline-flex h-9 items-center rounded-lg bg-[#DC2626] px-4 text-[0.82rem] font-medium text-white hover:bg-[#B91C1C]"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Reset Modal */}
      {confirmReset && (
        <div
          className="animate-backdrop-in fixed inset-0 z-[120] flex items-center justify-center bg-[#071222]/55 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm reset catalog"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setConfirmReset(false);
          }}
        >
          <div className="animate-modal-pop w-full max-w-[420px] rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_64px_rgba(11,25,41,0.22)]">
            <h3 className="m-0 text-[1.1rem] font-semibold text-[#0B1929]">
              Reset to default catalog?
            </h3>
            <p className="m-0 mt-2 text-[0.88rem] leading-[1.55] text-[#475569]">
              All browser-saved additions, edits, and deletions will be cleared
              and replaced with the original catalog dataset. Export JSON first
              if you want a backup.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="btn-soft inline-flex h-9 items-center rounded-lg border border-[#CBD5E1] bg-white px-4 text-[0.82rem] font-medium text-[#0B1929]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="btn-soft inline-flex h-9 items-center rounded-lg bg-[#DC2626] px-4 text-[0.82rem] font-medium text-white hover:bg-[#B91C1C]"
              >
                Reset Catalog
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manufacturer Add / Edit Drawer */}
      <AdminManufacturerDrawer
        open={mfrDrawerOpen}
        backendMode={backendMode}
        initialManufacturer={editingMfr}
        existingManufacturers={manufacturers}
        onClose={() => {
          setMfrDrawerOpen(false);
          setEditingMfr(null);
        }}
        onSave={async (payload, isNew) => {
          const res = await onSaveManufacturer?.(payload, isNew);
          if (res && res.ok === false) return res;
          showToast(
            isNew ? `Added ${payload.name}` : `Updated ${payload.name}`
          );
          return { ok: true };
        }}
      />

      {/* Confirm Delete Manufacturer Modal */}
      {confirmDeleteMfr && (
        <div
          className="animate-backdrop-in fixed inset-0 z-[120] flex items-center justify-center bg-[#071222]/55 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm delete manufacturer"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setConfirmDeleteMfr(null);
          }}
        >
          <div className="animate-modal-pop w-full max-w-[420px] rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_64px_rgba(11,25,41,0.22)]">
            <h3 className="m-0 text-[1.1rem] font-semibold text-[#0B1929]">
              Delete {confirmDeleteMfr.name}?
            </h3>
            <p className="m-0 mt-2 text-[0.88rem] leading-[1.55] text-[#475569]">
              This brand will be removed from the manufacturer list and line card. Existing
              product records will keep their manufacturer reference ID.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmDeleteMfr(null)}
                className="btn-soft inline-flex h-9 items-center rounded-lg border border-[#CBD5E1] bg-white px-4 text-[0.82rem] font-medium text-[#0B1929]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const target = confirmDeleteMfr;
                  const res = await onDeleteManufacturer?.(target.id);
                  if (res && res.ok === false) {
                    showToast(
                      res.error || "Could not delete manufacturer.",
                      "error"
                    );
                  } else {
                    showToast(`Deleted ${target.name}`);
                  }
                  setConfirmDeleteMfr(null);
                }}
                className="btn-soft inline-flex h-9 items-center rounded-lg bg-[#DC2626] px-4 text-[0.82rem] font-medium text-white hover:bg-[#B91C1C]"
              >
                Delete Manufacturer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 left-1/2 z-[130] inline-flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-2.5 text-[0.84rem] font-medium shadow-[0_12px_32px_rgba(11,25,41,0.2)] ${
            toast.tone === "error"
              ? "bg-[#DC2626] text-white"
              : "bg-[#0B1929] text-white"
          }`}
        >
          {toast.tone !== "error" && (
            <CheckIcon size={15} className="text-[#60A5FA]" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
