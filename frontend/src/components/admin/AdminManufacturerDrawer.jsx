import React, { useEffect, useRef, useState } from "react";
import { LINE_CARD_BRANDS } from "../../data/manufacturerLogos.js";
import {
  isSafeLogoUrl,
  slugifyManufacturerId,
} from "../../utils/manufacturerStore.js";
import { uploadMediaToSupabase } from "../../utils/supabaseApi.js";
import { CheckIcon, CloseIcon } from "../Icons.jsx";

const MAX_LOGO_FILE_BYTES = 300 * 1024; // 300 KB raw upload cap for local/JSON storage

export function AdminManufacturerDrawer({
  open,
  backendMode = "local",
  initialManufacturer = null,
  existingManufacturers = [],
  onClose,
  onSave,
}) {
  const isNew = !initialManufacturer?.id;
  const [name, setName] = useState("");
  const [shortName, setShortName] = useState("");
  const [logoSrc, setLogoSrc] = useState("");
  const [region, setRegion] = useState("");
  const [focus, setFocus] = useState("");
  const [processFocus, setProcessFocus] = useState("");
  const [description, setDescription] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [showInLineCard, setShowInLineCard] = useState(true);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setName(initialManufacturer?.name || "");
    setShortName(initialManufacturer?.shortName || "");
    setLogoSrc(initialManufacturer?.logoSrc || "");
    setRegion(initialManufacturer?.region || "");
    setFocus(initialManufacturer?.focus || "");
    setProcessFocus(initialManufacturer?.processFocus || "");
    setDescription(initialManufacturer?.description || "");
    setTagsText((initialManufacturer?.tags || []).join(", "));
    setShowInLineCard(initialManufacturer?.showInLineCard !== false);
    setErrors({});
  }, [open, initialManufacturer]);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleFilePick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const allowed = [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/svg+xml",
    ];
    if (!allowed.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        logoSrc: "Upload PNG, JPG, WebP, or SVG logo files only.",
      }));
      return;
    }

    // Upload directly to Supabase Storage when Supabase backend is active
    if (backendMode === "supabase") {
      setUploadingLogo(true);
      const res = await uploadMediaToSupabase(file, "logos");
      setUploadingLogo(false);
      if (!res.ok) {
        setErrors((prev) => ({
          ...prev,
          logoSrc: res.error || "Could not upload logo.",
        }));
        return;
      }
      setLogoSrc(res.url);
      setErrors((prev) => {
        const next = { ...prev };
        delete next.logoSrc;
        return next;
      });
      return;
    }

    if (file.size > MAX_LOGO_FILE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        logoSrc: "Logo file must be under 300 KB (or paste an image URL).",
      }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      if (!isSafeLogoUrl(result)) {
        setErrors((prev) => ({
          ...prev,
          logoSrc: "Could not read logo image safely.",
        }));
        return;
      }
      setLogoSrc(result);
      setErrors((prev) => {
        const next = { ...prev };
        delete next.logoSrc;
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;

    const nextErrors = {};
    const cleanName = name.trim();
    const cleanLogo = logoSrc.trim();

    if (!cleanName) {
      nextErrors.name = "Manufacturer name is required.";
    } else {
      const duplicate = existingManufacturers.find(
        (m) =>
          m.name.toLowerCase() === cleanName.toLowerCase() &&
          (isNew || m.id !== initialManufacturer.id)
      );
      if (duplicate) {
        nextErrors.name = `Manufacturer "${cleanName}" already exists.`;
      }
    }

    if (cleanLogo && !isSafeLogoUrl(cleanLogo)) {
      nextErrors.logoSrc =
        "Use a valid https:// URL, /images/... path, or uploaded image (< 300 KB).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    let id = initialManufacturer?.id || "";
    if (isNew || !id) {
      const base = slugifyManufacturerId(cleanName);
      let candidate = base;
      let counter = 2;
      while (
        existingManufacturers.some(
          (m) => m.id.toLowerCase() === candidate.toLowerCase()
        )
      ) {
        candidate = `${base}-${counter}`;
        counter += 1;
      }
      id = candidate;
    }

    const payload = {
      id,
      name: cleanName,
      shortName: shortName.trim() || cleanName,
      logoSrc: cleanLogo,
      region: region.trim(),
      founded: initialManufacturer?.founded || "",
      focus: focus.trim(),
      processFocus: processFocus.trim(),
      certifications: initialManufacturer?.certifications || "",
      description: description.trim(),
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      showInLineCard,
      updatedAt: new Date().toISOString(),
    };

    setSaving(true);
    const res = await onSave(payload, isNew);
    setSaving(false);
    if (res && res.ok === false) {
      setErrors({ form: res.error || "Could not save manufacturer." });
      return;
    }
    onClose?.();
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-[115] flex justify-end bg-[#071222]/55"
      role="dialog"
      aria-modal="true"
      aria-label={isNew ? "Add manufacturer" : `Edit ${initialManufacturer.name}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="flex h-full w-full max-w-[540px] flex-col bg-white shadow-[-12px_0_48px_rgba(11,25,41,0.18)]"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E2E8F0] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="m-0 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
              {isNew ? "New Brand" : "Modify Manufacturer"}
            </p>
            <h2 className="m-0 mt-0.5 truncate text-[1.18rem] font-semibold text-[#0B1929]">
              {isNew ? "Add Manufacturer" : initialManufacturer.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close manufacturer editor"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0B1929]"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-6">
          {errors.form && (
            <p className="m-0 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[0.82rem] text-[#DC2626]">
              {errors.form}
            </p>
          )}

          {/* Brand Logo */}
          <fieldset className="m-0 space-y-3 border-0 p-0">
            <legend className="mb-2 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
              Manufacturer Logo
            </legend>

            <div className="flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-4 sm:flex-row sm:items-center">
              <div className="flex h-20 w-36 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-3 py-2">
                {logoSrc && isSafeLogoUrl(logoSrc) ? (
                  <img
                    src={logoSrc}
                    alt="Manufacturer logo preview"
                    className="block max-h-14 w-auto max-w-full object-contain"
                  />
                ) : (
                  <span className="text-[0.72rem] font-medium text-[#94A3B8]">
                    No logo
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  onChange={handleFilePick}
                  className="hidden"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={uploadingLogo}
                    onClick={() => fileRef.current?.click()}
                    className="btn-soft inline-flex h-8 items-center rounded-lg bg-[#1749AD] px-3 text-[0.78rem] font-medium text-white hover:bg-[#123B8C] disabled:bg-[#CBD5E1]"
                  >
                    {uploadingLogo ? "Uploading..." : "Upload Logo"}
                  </button>
                  {logoSrc && (
                    <button
                      type="button"
                      onClick={() => setLogoSrc("")}
                      className="inline-flex h-8 items-center rounded-lg border border-[#CBD5E1] bg-white px-2.5 text-[0.76rem] font-medium text-[#64748B] hover:text-[#DC2626]"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <p className="m-0 text-[0.72rem] text-[#64748B]">
                  {backendMode === "supabase"
                    ? "PNG, JPG, WebP, or SVG (max 5 MB, uploaded to Supabase Storage)."
                    : "PNG, JPG, WebP, or SVG (max 300 KB) — or paste URL below."}
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="mfr-logo-url"
                className="mb-1.5 block text-[0.78rem] font-medium text-[#334155]"
              >
                Logo URL (Optional)
              </label>
              <input
                id="mfr-logo-url"
                type="text"
                value={logoSrc.startsWith("data:") ? "" : logoSrc}
                onChange={(e) => {
                  setLogoSrc(e.target.value);
                  if (errors.logoSrc) {
                    setErrors((prev) => {
                      const next = { ...prev };
                      delete next.logoSrc;
                      return next;
                    });
                  }
                }}
                placeholder={
                  logoSrc.startsWith("data:")
                    ? "Uploaded image active (paste URL to replace)"
                    : "https://... or /images/manufacturers/brand.svg"
                }
                className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] placeholder:text-[#94A3B8] focus:border-[#1749AD] focus:outline-none sm:text-[0.84rem]"
              />
              {errors.logoSrc && (
                <p className="m-0 mt-1 text-[0.75rem] text-[#DC2626]">
                  {errors.logoSrc}
                </p>
              )}
            </div>

            <div>
              <span className="mb-1.5 block text-[0.72rem] font-medium text-[#64748B]">
                Or pick an existing logo asset:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {LINE_CARD_BRANDS.map((brand) => (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => setLogoSrc(brand.logoSrc)}
                    className={`rounded-md px-2 py-1 text-[0.7rem] font-medium transition-colors ${
                      logoSrc === brand.logoSrc
                        ? "bg-[#1749AD] text-white"
                        : "bg-[#F7F9FC] text-[#475569] ring-1 ring-[#E2E8F0] hover:text-[#1749AD]"
                    }`}
                  >
                    {brand.name}
                  </button>
                ))}
              </div>
            </div>
          </fieldset>

          {/* Identity */}
          <fieldset className="m-0 space-y-4 border-t border-[#E2E8F0] pt-6">
            <legend className="mb-3 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-[#0B1929]">
              Brand Details
            </legend>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="mfr-name"
                  className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                >
                  Manufacturer Name <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="mfr-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.name;
                        return next;
                      });
                    }
                  }}
                  placeholder="e.g. Infineon Technologies"
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                />
                {errors.name && (
                  <p className="m-0 mt-1 text-[0.75rem] text-[#DC2626]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="mfr-short"
                  className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                >
                  Short Name{" "}
                  <span className="font-normal text-[#94A3B8]">(Optional)</span>
                </label>
                <input
                  id="mfr-short"
                  type="text"
                  value={shortName}
                  onChange={(e) => setShortName(e.target.value)}
                  placeholder="e.g. Infineon"
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="mfr-region"
                  className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                >
                  Region / Origin{" "}
                  <span className="font-normal text-[#94A3B8]">(Optional)</span>
                </label>
                <input
                  id="mfr-region"
                  type="text"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder="e.g. Germany · 1999"
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                />
              </div>

              <div>
                <label
                  htmlFor="mfr-process"
                  className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
                >
                  Process / Technology{" "}
                  <span className="font-normal text-[#94A3B8]">(Optional)</span>
                </label>
                <input
                  id="mfr-process"
                  type="text"
                  value={processFocus}
                  onChange={(e) => setProcessFocus(e.target.value)}
                  placeholder="e.g. SiC / GaN Power"
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="mfr-focus"
                className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
              >
                Product Families / Focus{" "}
                <span className="font-normal text-[#94A3B8]">(Optional)</span>
              </label>
              <input
                id="mfr-focus"
                type="text"
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                placeholder="e.g. Power MOSFETs, Gate Drivers & MCUs"
                className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
              />
            </div>

            <div>
              <label
                htmlFor="mfr-desc"
                className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
              >
                Short Description (2 lines){" "}
                <span className="font-normal text-[#94A3B8]">(Optional)</span>
              </label>
              <textarea
                id="mfr-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief 2-line summary shown on the Manufacturers page..."
                className="w-full resize-y rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-base leading-[1.55] text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
              />
            </div>

            <div>
              <label
                htmlFor="mfr-tags"
                className="mb-1.5 block text-[0.8rem] font-medium text-[#334155]"
              >
                Tags (comma-separated){" "}
                <span className="font-normal text-[#94A3B8]">(Optional)</span>
              </label>
              <input
                id="mfr-tags"
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="e.g. MOSFETs, IGBTs, Automotive"
                className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-base text-[#0B1929] focus:border-[#1749AD] focus:outline-none sm:text-[0.86rem]"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 py-2.5 text-[0.84rem] font-medium text-[#0B1929]">
              <input
                type="checkbox"
                checked={showInLineCard}
                onChange={(e) => setShowInLineCard(e.target.checked)}
                className="h-4 w-4 rounded accent-[#1749AD]"
              />
              <span>Show logo in Homepage Marquee &amp; Manufacturers page</span>
            </label>
          </fieldset>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F7F9FC] px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="btn-soft inline-flex h-10 items-center rounded-lg border border-[#CBD5E1] bg-white px-4 text-[0.84rem] font-medium text-[#475569] hover:text-[#0B1929]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="btn-soft inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#1749AD] px-5 text-[0.84rem] font-medium text-white hover:bg-[#123B8C] disabled:bg-[#CBD5E1] disabled:text-[#64748B]"
          >
            <CheckIcon size={15} />
            <span>
              {saving ? "Saving..." : isNew ? "Add Manufacturer" : "Save Changes"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
