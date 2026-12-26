/**
 * Pure filtering and sorting helpers for the semiconductor catalog.
 */
import { getBasePrice } from "./pricing.js";

export function filterAndSortProducts(products, filters) {
  const {
    search = "",
    category = "all",
    manufacturer = "all",
    grade = "all",
    pkg = "all",
    availability = "all",
    maxPrice = Infinity,
    sort = "featured",
  } = filters;

  const query = search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (category !== "all" && product.category !== category) return false;
    if (manufacturer !== "all" && product.manufacturerId !== manufacturer) return false;
    if (grade !== "all" && product.grade !== grade) return false;
    if (pkg !== "all" && product.package !== pkg) return false;
    if (availability === "sample" && product.sampleStatus !== "Sample Available") {
      return false;
    }
    if (getBasePrice(product) > maxPrice) return false;

    if (query) {
      const haystack = [
        product.partNumber,
        product.name,
        product.category,
        product.manufacturerId,
        product.grade,
        product.package,
        product.summary,
        ...product.tags,
        ...product.keySpecs.map((s) => `${s.label} ${s.value}`),
        ...Object.entries(product.specs).map(([k, v]) => `${k} ${v}`),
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
      sorted.sort((a, b) => a.manufacturerId.localeCompare(b.manufacturerId));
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
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return sorted;
}

export function getUniquePackages(products) {
  return [...new Set(products.map((p) => p.package))].sort((a, b) => a.localeCompare(b));
}

export function getCategoryCounts(products) {
  const counts = {};
  for (const p of products) {
    counts[p.category] = (counts[p.category] || 0) + 1;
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
