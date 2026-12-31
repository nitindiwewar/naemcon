import { MEDIA_BUCKET, supabase } from "./supabaseClient.js";

const ALLOWED_MEDIA_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

function requireClient() {
  if (!supabase) {
    return { ok: false, status: 503, error: "Supabase is not configured." };
  }
  return null;
}

function mapError(error, fallback = "Database request failed.") {
  const code = error?.code || "";
  const message = error?.message || fallback;
  if (code === "23505") {
    return { ok: false, status: 409, error: "A record with that unique value already exists." };
  }
  if (code === "42501" || /row-level security/i.test(message)) {
    return {
      ok: false,
      status: 403,
      error: "Admin access required (add your user UUID to public.admin_users).",
    };
  }
  return { ok: false, status: 400, error: message };
}

function productFromRow(row) {
  return {
    id: row.id,
    partNumber: row.part_number,
    name: row.name,
    manufacturerId: row.manufacturer_id || "",
    category: row.category || "",
    subcategory: row.subcategory || "",
    grade: row.grade || "Industrial",
    package: row.package || "SMD",
    mount: row.mount || "SMD",
    featured: Boolean(row.featured),
    nodeRank: Number.isFinite(Number(row.node_rank)) ? Number(row.node_rank) : 999,
    badge: row.badge || "",
    sampleStatus: row.sample_status || "In Stock",
    stockQty: row.stock_qty === null || row.stock_qty === undefined ? null : Number(row.stock_qty),
    leadTime: row.lead_time || "",
    summary: row.summary || "",
    datasheetNote: row.datasheet_note || "",
    imageUrl: row.image_url || "",
    tags: Array.isArray(row.tags) ? row.tags : [],
    pricingTiers: Array.isArray(row.pricing_tiers) ? row.pricing_tiers : [],
    keySpecs: Array.isArray(row.key_specs) ? row.key_specs : [],
    specs: row.specs && typeof row.specs === "object" ? row.specs : {},
    updatedAt: row.updated_at || null,
  };
}

function productToRow(p) {
  return {
    id: p.id,
    part_number: p.partNumber,
    name: p.name,
    manufacturer_id: p.manufacturerId || "",
    category: p.category,
    subcategory: p.subcategory || "",
    grade: p.grade || "Industrial",
    package: p.package || "SMD",
    mount: p.mount || "SMD",
    featured: Boolean(p.featured),
    node_rank: Number.isFinite(Number(p.nodeRank)) ? Number(p.nodeRank) : 999,
    badge: p.badge || "",
    sample_status: p.sampleStatus || "In Stock",
    stock_qty: p.stockQty === null || p.stockQty === undefined || p.stockQty === "" ? null : Number(p.stockQty),
    lead_time: p.leadTime || "",
    summary: p.summary || "",
    datasheet_note: p.datasheetNote || "",
    image_url: p.imageUrl || "",
    tags: Array.isArray(p.tags) ? p.tags : [],
    pricing_tiers: Array.isArray(p.pricingTiers) ? p.pricingTiers : [],
    key_specs: Array.isArray(p.keySpecs) ? p.keySpecs : [],
    specs: p.specs && typeof p.specs === "object" ? p.specs : {},
  };
}

function manufacturerFromRow(row) {
  return {
    id: row.id,
    name: row.name,
    shortName: row.short_name || row.name,
    logoSrc: row.logo_src || "",
    region: row.region || "",
    founded: row.founded || "",
    focus: row.focus || "",
    processFocus: row.process_focus || "",
    certifications: row.certifications || "",
    description: row.description || "",
    tags: Array.isArray(row.tags) ? row.tags : [],
    showInLineCard: row.show_in_line_card !== false,
    updatedAt: row.updated_at || null,
  };
}

function manufacturerToRow(m) {
  return {
    id: m.id,
    name: m.name,
    short_name: m.shortName || m.name,
    logo_src: m.logoSrc || "",
    region: m.region || "",
    founded: m.founded || "",
    focus: m.focus || "",
    process_focus: m.processFocus || "",
    certifications: m.certifications || "",
    description: m.description || "",
    tags: Array.isArray(m.tags) ? m.tags : [],
    show_in_line_card: m.showInLineCard !== false,
  };
}

async function verifyIsAdminUser(userId) {
  if (!userId || !supabase) return false;
  const { data, error } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();
  return !error && Boolean(data?.user_id);
}

// ---------- Auth ----------

export async function signInSupabaseAdmin(email, password) {
  const missing = requireClient();
  if (missing) return missing;

  const { data, error } = await supabase.auth.signInWithPassword({
    email: String(email || "").trim(),
    password: String(password || ""),
  });

  if (error || !data?.session?.user) {
    return {
      ok: false,
      status: 401,
      error: error?.message || "Invalid email or password.",
    };
  }

  const isAdmin = await verifyIsAdminUser(data.session.user.id);
  if (!isAdmin) {
    await supabase.auth.signOut();
    return {
      ok: false,
      status: 403,
      error:
        "This account is not authorized as an admin. Add its user UUID to public.admin_users in Supabase SQL Editor.",
    };
  }

  return {
    ok: true,
    token: data.session.access_token,
    admin: { email: data.session.user.email || email, id: data.session.user.id },
  };
}

export async function getSupabaseAdminSession() {
  const missing = requireClient();
  if (missing) return missing;

  // Validate identity against the Supabase Auth server (never trust getSession().user alone)
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData?.user) {
    return { ok: false, status: 401 };
  }

  const isAdmin = await verifyIsAdminUser(userData.user.id);
  if (!isAdmin) {
    await supabase.auth.signOut();
    return { ok: false, status: 403 };
  }

  const { data: sessionData } = await supabase.auth.getSession();
  return {
    ok: true,
    token: sessionData?.session?.access_token || userData.user.id,
    admin: { email: userData.user.email, id: userData.user.id },
  };
}

export function subscribeSupabaseAuth(onChange) {
  if (!supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((event, session) => {
    onChange(event, session);
  });
  return () => data?.subscription?.unsubscribe();
}

export async function signOutSupabaseAdmin() {
  if (!supabase) return;
  await supabase.auth.signOut();
}

// ---------- Products ----------

export async function fetchProductsFromSupabase() {
  const missing = requireClient();
  if (missing) return missing;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) return mapError(error, "Could not load products from Supabase.");
  return { ok: true, products: (data || []).map(productFromRow) };
}

export async function createProductSupabase(product) {
  const missing = requireClient();
  if (missing) return missing;

  const { data, error } = await supabase
    .from("products")
    .insert(productToRow(product))
    .select("*")
    .single();

  if (error) return mapError(error, "Could not add product.");
  return { ok: true, product: productFromRow(data) };
}

export async function updateProductSupabase(id, product) {
  const missing = requireClient();
  if (missing) return missing;

  const row = productToRow({ ...product, id });
  delete row.id;

  const { data, error } = await supabase
    .from("products")
    .update(row)
    .eq("id", id)
    .select("*")
    .single();

  if (error) return mapError(error, "Could not update product.");
  return { ok: true, product: productFromRow(data) };
}

export async function toggleFeaturedSupabase(id, nextFeatured) {
  const missing = requireClient();
  if (missing) return missing;

  const { data, error } = await supabase
    .from("products")
    .update({ featured: Boolean(nextFeatured) })
    .eq("id", id)
    .select("*")
    .single();

  if (error) return mapError(error, "Could not update Featured flag.");
  return { ok: true, product: productFromRow(data) };
}

export async function deleteProductSupabase(id) {
  const missing = requireClient();
  if (missing) return missing;

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return mapError(error, "Could not delete product.");
  return { ok: true };
}

export async function importProductsSupabase(products) {
  const missing = requireClient();
  if (missing) return missing;

  const rows = products
    .filter((p) => p && String(p.category || "").trim())
    .map(productToRow);

  if (rows.length === 0) {
    return {
      ok: false,
      status: 400,
      error: "No valid products (with required category) found to import.",
    };
  }

  const { data, error } = await supabase
    .from("products")
    .upsert(rows, { onConflict: "id" })
    .select("*");

  if (error) return mapError(error, "Could not import products to Supabase.");
  return { ok: true, products: (data || []).map(productFromRow) };
}

// ---------- Manufacturers ----------

export async function fetchManufacturersFromSupabase() {
  const missing = requireClient();
  if (missing) return missing;

  const { data, error } = await supabase
    .from("manufacturers")
    .select("*")
    .order("name", { ascending: true });

  if (error) return mapError(error, "Could not load manufacturers from Supabase.");
  return { ok: true, manufacturers: (data || []).map(manufacturerFromRow) };
}

export async function createManufacturerSupabase(manufacturer) {
  const missing = requireClient();
  if (missing) return missing;

  const { data, error } = await supabase
    .from("manufacturers")
    .insert(manufacturerToRow(manufacturer))
    .select("*")
    .single();

  if (error) return mapError(error, "Could not add manufacturer.");
  return { ok: true, manufacturer: manufacturerFromRow(data) };
}

export async function updateManufacturerSupabase(id, manufacturer) {
  const missing = requireClient();
  if (missing) return missing;

  const row = manufacturerToRow({ ...manufacturer, id });
  delete row.id;

  const { data, error } = await supabase
    .from("manufacturers")
    .update(row)
    .eq("id", id)
    .select("*")
    .single();

  if (error) return mapError(error, "Could not update manufacturer.");
  return { ok: true, manufacturer: manufacturerFromRow(data) };
}

export async function deleteManufacturerSupabase(id) {
  const missing = requireClient();
  if (missing) return missing;

  const { error } = await supabase.from("manufacturers").delete().eq("id", id);
  if (error) return mapError(error, "Could not delete manufacturer.");
  return { ok: true };
}

// ---------- Storage (Product Images & Manufacturer Logos) ----------

export async function uploadMediaToSupabase(file, folder = "logos") {
  const missing = requireClient();
  if (missing) return missing;

  if (!file || !ALLOWED_MEDIA_TYPES.has(file.type)) {
    return {
      ok: false,
      error: "Only PNG, JPG, WebP, or SVG files are allowed.",
    };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: "File must be under 5 MB." };
  }

  const ext = String(file.name || "img")
    .split(".")
    .pop()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 6) || "png";
  const baseName = String(file.name || "asset")
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32) || "asset";

  const objectPath = `${folder}/${Date.now()}-${baseName}.${ext}`;

  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(objectPath, file, {
      contentType: file.type,
      cacheControl: "3600",
      upsert: false,
    });

  if (error) return mapError(error, "Could not upload image to Supabase Storage.");

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(objectPath);
  if (!data?.publicUrl) {
    return { ok: false, error: "Upload succeeded but public URL could not be resolved." };
  }

  return { ok: true, url: data.publicUrl, path: objectPath };
}
