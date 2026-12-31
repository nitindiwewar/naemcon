/**
 * Pure filtering, sorting, and dynamic taxonomy helpers for the semiconductor catalog.
 */
import { getBasePrice } from "./pricing.js";

function norm(val) {
  return String(val || "").trim().toLowerCase();
}

export function filterAndSortProducts(products, filters, manufacturers = []) {
  const {
    search = "",
    category = "all",
    sub = "",
    manufacturer = "all",
    grade = "all",
    pkg = "all",
    availability = "all",
    maxPrice = Infinity,
    sort = "featured",
  } = filters || {};

  const query = norm(search);
  const catNorm = category === "all" ? "" : norm(category);
  const subNorm = norm(sub);
  const mfrNorm = manufacturer === "all" ? "" : norm(manufacturer);
  const gradeNorm = grade === "all" ? "" : norm(grade);
  const pkgNorm = pkg === "all" ? "" : norm(pkg);

  const mfrMap = Object.fromEntries(
    (manufacturers || []).map((m) => [m.id, m])
  );

  const filtered = products.filter((product) => {
    if (catNorm && norm(product.category) !== catNorm) return false;
    if (subNorm && norm(product.subcategory) !== subNorm) return false;
    if (mfrNorm && norm(product.manufacturerId) !== mfrNorm) return false;
    if (gradeNorm && norm(product.grade) !== gradeNorm) return false;
    if (pkgNorm && norm(product.package) !== pkgNorm) return false;
    if (availability === "sample" && product.sampleStatus !== "Sample Available") {
      return false;
    }
    if (getBasePrice(product) > maxPrice) return false;

    if (query) {
      const mfr = mfrMap[product.manufacturerId];
      const haystack = [
        product.partNumber,
        product.name,
        product.category,
        product.subcategory,
        product.manufacturerId,
        mfr?.name,
        mfr?.shortName,
        product.grade,
        product.package,
        product.mount,
        product.badge,
        product.summary,
        ...(product.tags || []),
        ...(product.keySpecs || []).map((s) => `${s.label} ${s.value}`),
        ...Object.entries(product.specs || {}).map(([k, v]) => `${k} ${v}`),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (sort) {
    case "name-asc":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "manufacturer":
      sorted.sort((a, b) => {
        const nameA = mfrMap[a.manufacturerId]?.name || a.manufacturerId || "";
        const nameB = mfrMap[b.manufacturerId]?.name || b.manufacturerId || "";
        return nameA.localeCompare(nameB) || a.partNumber.localeCompare(b.partNumber);
      });
      break;
    case "price-asc":
      sorted.sort((a, b) => getBasePrice(a) - getBasePrice(b));
      break;
    case "price-desc":
      sorted.sort((a, b) => getBasePrice(b) - getBasePrice(a));
      break;
    case "part-asc":
      sorted.sort((a, b) => a.partNumber.localeCompare(b.partNumber));
      break;
    case "node-asc":
      sorted.sort((a, b) => (a.nodeRank || 999) - (b.nodeRank || 999));
      break;
    case "featured":
    default:
      sorted.sort(
        (a, b) =>
          Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
          (a.nodeRank || 999) - (b.nodeRank || 999)
      );
      break;
  }

  return sorted;
}

export function getUniquePackages(products) {
  return [...new Set(products.map((p) => String(p.package || "").trim()).filter(Boolean))].sort(
    (a, b) => a.localeCompare(b)
  );
}

export function getCategoryCounts(products) {
  const counts = {};
  for (const p of products) {
    const cat = String(p.category || "").trim();
    if (!cat) continue;
    counts[cat] = (counts[cat] || 0) + 1;
  }
  return counts;
}

export function getManufacturerCounts(products) {
  const counts = {};
  for (const p of products) {
    counts[p.manufacturerId] = (counts[p.manufacturerId] || 0) + 1;
  }
  return counts;
}

/**
 * Derive active categories strictly from live products so zero-count legacy
 * demo slugs never appear as broken filter pills on the storefront.
 */
export function buildCatalogCategories(products, fallbackCategories = []) {
  if (!Array.isArray(products) || products.length === 0) {
    return fallbackCategories;
  }
  const fallbackMap = Object.fromEntries(
    (fallbackCategories || []).map((c) => [c.id, c])
  );
  const counts = getCategoryCounts(products);
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([catId, count]) => {
      const meta = fallbackMap[catId];
      if (meta) return { ...meta, count };
      const sampleSubs = [
        ...new Set(
          products
            .filter((p) => String(p.category || "").trim() === catId && p.subcategory)
            .map((p) => String(p.subcategory).trim())
        ),
      ].slice(0, 3);
      return {
        id: catId,
        name: catId,
        shortName: catId,
        count,
        tagline: sampleSubs.length
          ? sampleSubs.join(" · ")
          : `${count} listed ${count === 1 ? "component" : "components"}`,
        uses: "",
      };
    });
}

/**
 * Group real subcategories from live products under their category for the filter sidebar.
 */
export function buildCatalogSubcategories(products) {
  const groups = new Map();
  for (const p of products) {
    const cat = String(p.category || "").trim();
    const sub = String(p.subcategory || "").trim();
    if (!cat || !sub) continue;
    if (!groups.has(cat)) groups.set(cat, new Map());
    const subMap = groups.get(cat);
    subMap.set(sub, (subMap.get(sub) || 0) + 1);
  }
  return [...groups.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([category, subMap]) => ({
      category,
      subcategories: [...subMap.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([name, count]) => ({ name, count })),
    }));
}

/**
 * Return grades actually present in the catalog, in a predictable engineering order.
 */
export function getAvailableGrades(products, preferredOrder = []) {
  const present = [...new Set(products.map((p) => String(p.grade || "").trim()).filter(Boolean))];
  if (present.length === 0) return preferredOrder;
  const orderIdx = (g) => {
    const i = preferredOrder.indexOf(g);
    return i === -1 ? 999 : i;
  };
  return present.sort((a, b) => orderIdx(a) - orderIdx(b) || a.localeCompare(b));
}

/**
 * Build quick filter shortcuts backed by real SKUs in the active catalog.
 */
export function buildQuickShortcuts(products, fallbackShortcuts = []) {
  if (!Array.isArray(products) || products.length === 0) return fallbackShortcuts;
  const grades = new Set(products.map((p) => String(p.grade || "").trim()));
  const cats = getCategoryCounts(products);
  const shortcuts = [];

  if (grades.has("Industrial")) {
    shortcuts.push({ id: "industrial", label: "Industrial Grade", grade: "Industrial", query: "" });
  }
  if (grades.has("Automotive")) {
    shortcuts.push({ id: "auto", label: "Automotive Grade", grade: "Automotive", query: "" });
  }
  if (cats["Microcontrollers"]) {
    shortcuts.push({ id: "mcu", label: "Microcontrollers", category: "Microcontrollers", query: "" });
  }
  if (cats["Programmable Logic"]) {
    shortcuts.push({ id: "fpga-cpld", label: "FPGA & CPLD", category: "Programmable Logic", query: "" });
  }
  if (cats["Memory ICs"]) {
    shortcuts.push({ id: "memory-ics", label: "Memory ICs", category: "Memory ICs", query: "" });
  }
  if (cats["Power Management"]) {
    shortcuts.push({ id: "power-mgmt", label: "Power Management", category: "Power Management", query: "" });
  }
  return shortcuts.length > 0 ? shortcuts : fallbackShortcuts;
}
