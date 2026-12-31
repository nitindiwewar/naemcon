/**
 * Client-side persistent manufacturer store backed by localStorage.
 * Works alongside the standalone backend REST API when VITE_INVENTORY_API_URL is set.
 */

export const MANUFACTURERS_STORAGE_KEY = "naemcon.manufacturers.v1";

const MAX_DATA_URL_LENGTH = 450000; // ~330 KB raw image encoded as base64

export function isSafeLogoUrl(url) {
  const trimmed = String(url || "").trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  if (trimmed.startsWith("data:image/")) {
    return (
      trimmed.length <= MAX_DATA_URL_LENGTH &&
      /^data:image\/(png|jpeg|jpg|webp|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(
        trimmed
      )
    );
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function slugifyManufacturerId(name) {
  const slug = String(name || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || `mfr-${Date.now()}`;
}

export function normalizeManufacturer(raw) {
  if (!raw || typeof raw !== "object") return null;
  const name = String(raw.name || "").trim();
  if (!name) return null;

  const id = String(raw.id || slugifyManufacturerId(name)).trim();
  const logoSrc =
    typeof raw.logoSrc === "string" && isSafeLogoUrl(raw.logoSrc)
      ? raw.logoSrc.trim()
      : "";

  const tags = Array.isArray(raw.tags)
    ? raw.tags.map((t) => String(t).trim()).filter(Boolean)
    : typeof raw.tags === "string"
      ? raw.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

  return {
    id,
    name,
    shortName: String(raw.shortName || name).trim(),
    logoSrc,
    region: String(raw.region || "").trim(),
    founded: String(raw.founded || "").trim(),
    focus: String(raw.focus || "").trim(),
    processFocus: String(raw.processFocus || "").trim(),
    certifications: String(raw.certifications || "").trim(),
    description: String(raw.description || "").trim(),
    tags,
    showInLineCard: raw.showInLineCard !== false,
    updatedAt: raw.updatedAt || null,
  };
}

export function loadManufacturers(fallback = []) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(MANUFACTURERS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallback;
    const normalized = parsed.map(normalizeManufacturer).filter(Boolean);
    return normalized.length > 0 ? normalized : fallback;
  } catch {
    return fallback;
  }
}

export function saveManufacturers(list) {
  if (typeof window === "undefined") return { ok: true };
  try {
    window.localStorage.setItem(MANUFACTURERS_STORAGE_KEY, JSON.stringify(list));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err?.message ||
        "Could not save manufacturers. Try a smaller logo image.",
    };
  }
}

export function clearStoredManufacturers() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(MANUFACTURERS_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

/**
 * Combine the built-in line card SVG brands with any admin-added manufacturers
 * that have a logo URL / uploaded logo so they appear in the homepage marquee
 * and Manufacturers page automatically.
 */
export function mergeLineCardBrands(defaultBrands = [], manufacturers = []) {
  const seenNames = new Set(
    defaultBrands.map((b) => b.name.trim().toLowerCase())
  );
  const seenIds = new Set(defaultBrands.map((b) => b.id.trim().toLowerCase()));

  const extras = [];
  for (const m of manufacturers) {
    if (!m || !m.logoSrc || m.showInLineCard === false) continue;
    if (
      seenIds.has(m.id.toLowerCase()) ||
      seenNames.has(m.name.trim().toLowerCase())
    ) {
      continue;
    }
    seenIds.add(m.id.toLowerCase());
    seenNames.add(m.name.trim().toLowerCase());
    extras.push({
      id: m.id,
      name: m.name,
      logoSrc: m.logoSrc,
      marqueeClass: "h-7 sm:h-8",
      gridClass: "h-7 sm:h-9",
      spotlightClass: "h-9 sm:h-10",
      origin: m.region || m.founded || "Line Card",
      tags:
        m.tags?.length > 0
          ? m.tags
          : m.processFocus
            ? [m.processFocus]
            : [],
      description: m.description || m.focus || "",
      isCustom: true,
    });
  }

  return [...defaultBrands, ...extras];
}
