/**
 * Client-side persistent inventory store backed by localStorage.
 *
 * NOTE: This project currently has no connected cloud database or auth server,
 * so edits persist in this browser. Admins can export the updated catalog as
 * JSON at any time (for backup or committing into source control) and import
 * JSON backups back into the dashboard.
 */

export const INVENTORY_STORAGE_KEY = "naemcon.inventory.v1";

export const STOCK_STATUS_OPTIONS = [
  "Sample Available",
  "In Stock",
  "Low Stock",
  "Out of Stock",
  "Lead Time Only",
  "Obsolete",
];

export const STOCK_STATUS_STYLES = {
  "Sample Available": "bg-[#EDF3FA] text-[#1749AD] ring-[#CBD8EA]",
  "In Stock": "bg-[#F0FDF4] text-[#15803D] ring-[#BBF7D0]",
  "Low Stock": "bg-[#FFFBEB] text-[#B45309] ring-[#FDE68A]",
  "Out of Stock": "bg-[#FEF2F2] text-[#DC2626] ring-[#FECACA]",
  "Lead Time Only": "bg-[#F1F5F9] text-[#475569] ring-[#CBD5E1]",
  Obsolete: "bg-[#F1F5F9] text-[#64748B] ring-[#CBD5E1]",
};

export const PRESET_PRODUCT_IMAGES = [
  { src: "/images/hero-die.jpg", label: "Exposed Silicon Die" },
  { src: "/images/package-bga.jpg", label: "BGA Solder Array" },
  { src: "/images/memory-module.jpg", label: "DRAM Memory Module" },
  { src: "/images/wafer-macro.jpg", label: "Wafer Die Macro" },
  { src: "/images/cat-mcu.jpg", label: "MCU on PCB" },
  { src: "/images/cat-power.jpg", label: "Power & SMD IC" },
  { src: "/images/cat-rf.jpg", label: "RF / Optical Wafer" },
  { src: "/images/cat-memory.jpg", label: "Memory BGA ICs" },
  { src: "/images/cat-analog.jpg", label: "Analog Substrate" },
  { src: "/images/cat-sensor.jpg", label: "MEMS Sensor Grid" },
];

export function isSafeImageUrl(url) {
  const trimmed = String(url || "").trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function slugifyPartId(partNumber, fallbackName = "part") {
  const raw = String(partNumber || fallbackName)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return raw || `part-${Date.now()}`;
}

export function normalizeProduct(raw) {
  if (!raw || typeof raw !== "object") return null;

  const partNumber = String(raw.partNumber || "").trim();
  const name = String(raw.name || "").trim();
  if (!partNumber && !name) return null;

  const id = String(raw.id || slugifyPartId(partNumber, name)).trim();
  const rawStock = raw.stockQty;
  const stockQty =
    rawStock === "" || rawStock === null || rawStock === undefined
      ? null
      : Number.isFinite(Number(rawStock)) && Number(rawStock) >= 0
        ? Math.floor(Number(rawStock))
        : null;

  const tags = Array.isArray(raw.tags)
    ? raw.tags.map((t) => String(t).trim()).filter(Boolean)
    : typeof raw.tags === "string"
      ? raw.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

  const pricingTiers = Array.isArray(raw.pricingTiers)
    ? raw.pricingTiers
        .map((t) => ({
          minQty: Math.max(1, Math.floor(Number(t?.minQty) || 1)),
          unitPrice: Math.max(0, Number(t?.unitPrice) || 0),
        }))
        .filter((t) => Number.isFinite(t.minQty) && Number.isFinite(t.unitPrice))
        .sort((a, b) => a.minQty - b.minQty)
    : [];

  const keySpecs = Array.isArray(raw.keySpecs)
    ? raw.keySpecs
        .map((s) => ({
          label: String(s?.label || "").trim(),
          value: String(s?.value || "").trim(),
        }))
        .filter((s) => s.label && s.value)
    : [];

  const specs = {};
  if (raw.specs && typeof raw.specs === "object" && !Array.isArray(raw.specs)) {
    for (const [k, v] of Object.entries(raw.specs)) {
      const key = String(k).trim();
      const val = String(v ?? "").trim();
      if (key && val) specs[key] = val;
    }
  }

  const imageUrl =
    typeof raw.imageUrl === "string" && isSafeImageUrl(raw.imageUrl)
      ? raw.imageUrl.trim()
      : "";

  return {
    id,
    partNumber: partNumber || id.toUpperCase(),
    name: name || partNumber,
    manufacturerId: String(raw.manufacturerId || "").trim(),
    category: String(raw.category || "").trim(),
    subcategory: String(raw.subcategory || "").trim(),
    grade: String(raw.grade || "Industrial").trim(),
    package: String(raw.package || "SMD").trim(),
    mount: String(raw.mount || "SMD").trim(),
    featured: Boolean(raw.featured),
    nodeRank: Number.isFinite(Number(raw.nodeRank)) ? Number(raw.nodeRank) : 999,
    badge: String(raw.badge || "").trim(),
    sampleStatus: String(raw.sampleStatus || "Sample Available").trim(),
    stockQty,
    leadTime: String(raw.leadTime || "").trim(),
    summary: String(raw.summary || "").trim(),
    datasheetNote: String(raw.datasheetNote || "").trim(),
    imageUrl,
    tags,
    pricingTiers,
    keySpecs,
    specs,
    updatedAt: raw.updatedAt || null,
  };
}

export function loadProducts(fallbackProducts = []) {
  if (typeof window === "undefined") return fallbackProducts;
  try {
    const raw = window.localStorage.getItem(INVENTORY_STORAGE_KEY);
    if (!raw) return fallbackProducts;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallbackProducts;
    const normalized = parsed.map(normalizeProduct).filter(Boolean);
    return normalized.length > 0 ? normalized : fallbackProducts;
  } catch {
    return fallbackProducts;
  }
}

export function saveProducts(products) {
  if (typeof window === "undefined") return { ok: true };
  try {
    window.localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(products));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err?.message || "Could not save inventory to browser storage.",
    };
  }
}

export function clearStoredProducts() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(INVENTORY_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

export function hasStoredOverrides() {
  if (typeof window === "undefined") return false;
  try {
    return Boolean(window.localStorage.getItem(INVENTORY_STORAGE_KEY));
  } catch {
    return false;
  }
}

export function exportProductsJson(products) {
  const dateStamp = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(products, null, 2)], {
    type: "application/json;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `naemcon-inventory-${dateStamp}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function parseImportedInventory(jsonText) {
  try {
    const parsed = JSON.parse(jsonText);
    const list = Array.isArray(parsed) ? parsed : parsed?.products;
    if (!Array.isArray(list) || list.length === 0) {
      return {
        ok: false,
        error: "Expected a non-empty JSON array of product objects.",
      };
    }
    const seen = new Set();
    const products = [];
    for (const item of list) {
      const normalized = normalizeProduct(item);
      if (!normalized) continue;
      if (seen.has(normalized.id)) continue;
      seen.add(normalized.id);
      products.push(normalized);
    }
    if (products.length === 0) {
      return {
        ok: false,
        error: "No valid products (with partNumber or name) found in JSON.",
      };
    }
    return { ok: true, products };
  } catch {
    return {
      ok: false,
      error: "Invalid JSON file. Please choose a valid inventory export.",
    };
  }
}
