/**
 * Optional REST API client connecting the frontend to the standalone backend
 * server (`backend/`).
 *
 * When `VITE_INVENTORY_API_URL` is empty, the app gracefully runs in
 * localStorage mode without failing or blocking local previews.
 */

const TOKEN_STORAGE_KEY = "naemcon.admin.token";

export const INVENTORY_API_BASE = String(
  import.meta.env.VITE_INVENTORY_API_URL || ""
)
  .trim()
  .replace(/\/+$/, "");

export const isInventoryApiConfigured = Boolean(INVENTORY_API_BASE);

export function getStoredAdminToken() {
  if (typeof window === "undefined") return "";
  try {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

export function setStoredAdminToken(token) {
  if (typeof window === "undefined") return;
  try {
    if (token) {
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

async function apiRequest(path, { method = "GET", body, token = "" } = {}) {
  const headers = {};
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${INVENTORY_API_BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    return {
      ok: false,
      status: 0,
      error: "Could not reach the backend API server.",
    };
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      error: data?.error || `Request failed (HTTP ${response.status}).`,
    };
  }

  return { ok: true, status: response.status, data };
}

export async function fetchCatalogFromApi() {
  const res = await apiRequest("/api/products");
  if (!res.ok) return res;
  return { ok: true, products: res.data?.products || [] };
}

export async function loginAdmin(email, password) {
  const res = await apiRequest("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });
  if (!res.ok) return res;
  const token = res.data?.token || "";
  setStoredAdminToken(token);
  return { ok: true, token, admin: res.data?.admin || { email } };
}

export async function verifyAdminSession(token) {
  if (!token) return { ok: false, status: 401 };
  const res = await apiRequest("/api/auth/me", { token });
  if (!res.ok && res.status === 401) {
    setStoredAdminToken("");
  }
  return res;
}

export function logoutAdmin() {
  setStoredAdminToken("");
}

export async function createProductApi(product, token) {
  const res = await apiRequest("/api/products", {
    method: "POST",
    body: product,
    token,
  });
  if (!res.ok) return res;
  return { ok: true, product: res.data?.product };
}

export async function updateProductApi(id, product, token) {
  const res = await apiRequest(`/api/products/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: product,
    token,
  });
  if (!res.ok) return res;
  return { ok: true, product: res.data?.product };
}

export async function toggleFeaturedApi(id, token) {
  const res = await apiRequest(
    `/api/products/${encodeURIComponent(id)}/featured`,
    { method: "PATCH", token }
  );
  if (!res.ok) return res;
  return { ok: true, product: res.data?.product };
}

export async function deleteProductApi(id, token) {
  return apiRequest(`/api/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}

export async function importProductsApi(products, token) {
  const res = await apiRequest("/api/products/import", {
    method: "POST",
    body: { products },
    token,
  });
  if (!res.ok) return res;
  return { ok: true, products: res.data?.products || [] };
}

export async function resetProductsApi(token) {
  const res = await apiRequest("/api/products/reset", {
    method: "POST",
    token,
  });
  if (!res.ok) return res;
  return { ok: true, products: res.data?.products || [] };
}

export async function fetchManufacturersFromApi() {
  const res = await apiRequest("/api/manufacturers");
  if (!res.ok) return res;
  return { ok: true, manufacturers: res.data?.manufacturers || [] };
}

export async function createManufacturerApi(manufacturer, token) {
  const res = await apiRequest("/api/manufacturers", {
    method: "POST",
    body: manufacturer,
    token,
  });
  if (!res.ok) return res;
  return { ok: true, manufacturer: res.data?.manufacturer };
}

export async function updateManufacturerApi(id, manufacturer, token) {
  const res = await apiRequest(
    `/api/manufacturers/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      body: manufacturer,
      token,
    }
  );
  if (!res.ok) return res;
  return { ok: true, manufacturer: res.data?.manufacturer };
}

export async function deleteManufacturerApi(id, token) {
  return apiRequest(`/api/manufacturers/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}
