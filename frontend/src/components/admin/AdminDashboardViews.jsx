import React from "react";
import { STOCK_STATUS_STYLES } from "../../utils/inventoryStore.js";
import {
  ArrowRightIcon,
  DownloadIcon,
  PlusIcon,
  TrashIcon,
} from "../Icons.jsx";

function NavIcon({ children, size = 17, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function OverviewIcon(props) {
  return (
    <NavIcon {...props}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="4" rx="1.5" />
      <rect x="14" y="11" width="7" height="10" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </NavIcon>
  );
}

export function InventoryIcon(props) {
  return (
    <NavIcon {...props}>
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </NavIcon>
  );
}

export function CategoryIcon(props) {
  return (
    <NavIcon {...props}>
      <path d="M12 2 2 7l10 5 10-5-10-5Z" />
      <path d="m2 17 10 5 10-5" />
      <path d="m2 12 10 5 10-5" />
    </NavIcon>
  );
}

export function FactoryIcon(props) {
  return (
    <NavIcon {...props}>
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 12h6" />
      <path d="M9 16h6" />
    </NavIcon>
  );
}

export function SettingsIcon(props) {
  return (
    <NavIcon {...props}>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
      <path d="M3 12a9 3 0 0 0 18 0" />
    </NavIcon>
  );
}

export function ExternalIcon(props) {
  return (
    <NavIcon {...props}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </NavIcon>
  );
}

export function LogoutIcon(props) {
  return (
    <NavIcon {...props}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </NavIcon>
  );
}

export function AdminOverviewView({
  products,
  stats,
  categoryOptions,
  manufacturers,
  onSelectCategory,
  onSelectManufacturer,
  onEditProduct,
  onAddProduct,
  onOpenInventory,
  onExport,
  onNavigate,
}) {
  const categoryBreakdown = categoryOptions
    .map((cat) => ({
      ...cat,
      count: products.filter((p) => p.category === cat.id).length,
    }))
    .sort((a, b) => b.count - a.count);

  const maxCatCount = Math.max(1, ...categoryBreakdown.map((c) => c.count));

  const mfrBreakdown = manufacturers
    .map((m) => ({
      ...m,
      count: products.filter((p) => p.manufacturerId === m.id).length,
    }))
    .sort((a, b) => b.count - a.count);

  const alertItems = products.filter(
    (p) => p.sampleStatus === "Low Stock" || p.sampleStatus === "Out of Stock"
  );

  const recentItems = [...products]
    .sort((a, b) => {
      const ta = a.updatedAt ? Date.parse(a.updatedAt) : 0;
      const tb = b.updatedAt ? Date.parse(b.updatedAt) : 0;
      return tb - ta;
    })
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <dl className="m-0 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5 xl:gap-4">
        {[
          { label: "Total SKUs", value: stats.total, color: "text-[#0B1929]" },
          { label: "Available", value: stats.available, color: "text-[#15803D]" },
          { label: "Low / Out", value: stats.attention, color: "text-[#B45309]" },
          { label: "Featured", value: stats.featured, color: "text-[#1749AD]" },
          {
            label: "Tracked Units",
            value: stats.totalUnits === null ? "—" : stats.totalUnits.toLocaleString(),
            color: "text-[#0B1929]",
            span: "col-span-2 sm:col-span-1",
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className={`rounded-2xl border border-[#E2E8F0] bg-white px-4 py-4 sm:px-5 ${kpi.span || ""}`}
          >
            <dt className="text-[0.72rem] font-medium uppercase tracking-[0.06em] text-[#64748B]">
              {kpi.label}
            </dt>
            <dd className={`tabular-mono m-0 mt-1.5 text-[1.6rem] font-semibold leading-none ${kpi.color}`}>
              {kpi.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Main 2-column dashboard layout */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Left: Category Distribution + Manufacturer Coverage */}
        <div className="space-y-5 xl:col-span-7">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="m-0 text-[0.98rem] font-semibold text-[#0B1929]">
                Inventory by Category
              </h2>
              <button
                type="button"
                onClick={onOpenInventory}
                className="text-[0.78rem] font-medium text-[#1749AD] hover:underline"
              >
                Open Inventory
              </button>
            </div>

            <div className="mt-5 space-y-3.5">
              {categoryBreakdown.map((cat) => {
                const pct = Math.round((cat.count / maxCatCount) * 100);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="group block w-full text-left"
                  >
                    <div className="mb-1.5 flex items-baseline justify-between gap-2 text-[0.82rem]">
                      <span className="truncate font-medium text-[#0B1929] transition-colors group-hover:text-[#1749AD]">
                        {cat.label}
                      </span>
                      <span className="tabular-mono shrink-0 text-[0.76rem] text-[#64748B]">
                        {cat.count} {cat.count === 1 ? "SKU" : "SKUs"}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#EDF3FA]">
                      <div
                        className="h-full rounded-full bg-[#1749AD] transition-[width] duration-300"
                        style={{ width: `${cat.count === 0 ? 0 : Math.max(6, pct)}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
            <h2 className="m-0 text-[0.98rem] font-semibold text-[#0B1929]">
              Manufacturer Coverage
            </h2>
            <div className="mt-4 divide-y divide-[#F1F5F9]">
              {mfrBreakdown.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onSelectManufacturer(m.id)}
                  className="group flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:text-[#1749AD]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[0.86rem] font-medium text-[#0B1929] group-hover:text-[#1749AD]">
                      {m.name}
                    </div>
                    <div className="truncate text-[0.74rem] text-[#64748B]">
                      {m.region}
                    </div>
                  </div>
                  <span className="tabular-mono shrink-0 rounded-full bg-[#F7F9FC] px-2.5 py-0.5 text-[0.74rem] font-medium text-[#475569]">
                    {m.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Quick Actions + Stock Alerts + Recent Items */}
        <div className="space-y-5 xl:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
            <h2 className="m-0 text-[0.98rem] font-semibold text-[#0B1929]">
              Quick Actions
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={onAddProduct}
                className="btn-soft inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#1749AD] px-3.5 text-[0.82rem] font-medium text-white hover:bg-[#123B8C]"
              >
                <PlusIcon size={14} />
                <span>Add Product</span>
              </button>
              <button
                type="button"
                onClick={onExport}
                className="btn-soft inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 text-[0.82rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
              >
                <DownloadIcon size={14} />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                onClick={onOpenInventory}
                className="btn-soft inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-[0.82rem] font-medium text-[#0B1929] hover:border-[#CBD5E1]"
              >
                <span>Manage SKUs</span>
                <ArrowRightIcon size={13} />
              </button>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("/");
                }}
                className="btn-soft inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-[0.82rem] font-medium text-[#0B1929] hover:border-[#CBD5E1]"
              >
                <span>Live Storefront</span>
                <ExternalIcon size={13} />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
            <h2 className="m-0 text-[0.98rem] font-semibold text-[#0B1929]">
              Stock Alerts
            </h2>
            {alertItems.length === 0 ? (
              <p className="m-0 mt-3 text-[0.84rem] text-[#64748B]">
                No SKUs are currently marked Low Stock or Out of Stock.
              </p>
            ) : (
              <div className="mt-3 divide-y divide-[#F1F5F9]">
                {alertItems.slice(0, 6).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-[0.84rem] font-medium text-[#0B1929]">
                        {item.name}
                      </div>
                      <div className="flex items-center gap-2 text-[0.74rem]">
                        <span className="tabular-mono text-[#1749AD]">
                          {item.partNumber}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[0.68rem] font-medium ring-1 ${
                            STOCK_STATUS_STYLES[item.sampleStatus] || ""
                          }`}
                        >
                          {item.sampleStatus}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onEditProduct(item)}
                      className="shrink-0 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-[0.76rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
            <h2 className="m-0 text-[0.98rem] font-semibold text-[#0B1929]">
              Catalog Highlights
            </h2>
            <div className="mt-3 divide-y divide-[#F1F5F9]">
              {recentItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onEditProduct(item)}
                  className="group flex w-full items-center justify-between gap-3 py-2.5 text-left"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[0.84rem] font-medium text-[#0B1929] group-hover:text-[#1749AD]">
                      {item.name}
                    </div>
                    <div className="tabular-mono truncate text-[0.73rem] text-[#64748B]">
                      {item.partNumber} · {item.package}
                    </div>
                  </div>
                  <span className="shrink-0 text-[0.74rem] font-medium text-[#1749AD]">
                    Edit
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminCategoriesView({
  products,
  categoryOptions,
  subcategoryMap,
  onSelectCategory,
  onAddInCategory,
}) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {categoryOptions.map((cat) => {
        const items = products.filter((p) => p.category === cat.id);
        const usedSubs = [
          ...new Set(
            items
              .map((p) => p.subcategory)
              .filter(Boolean)
              .map((sub) => subcategoryMap[sub]?.name || sub)
          ),
        ];

        return (
          <div
            key={cat.id}
            className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="m-0 truncate text-[0.98rem] font-semibold text-[#0B1929]">
                  {cat.label}
                </h3>
                <p className="tabular-mono m-0 mt-0.5 text-[0.72rem] text-[#64748B]">
                  {cat.id}
                </p>
              </div>
              <span className="tabular-mono shrink-0 rounded-full bg-[#EDF3FA] px-2.5 py-0.5 text-[0.74rem] font-semibold text-[#1749AD]">
                {items.length}
              </span>
            </div>

            {usedSubs.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {usedSubs.map((sub) => (
                  <span
                    key={sub}
                    className="rounded-md bg-[#F7F9FC] px-2 py-0.5 text-[0.72rem] text-[#475569] ring-1 ring-[#E2E8F0]"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-auto flex items-center gap-2 pt-4">
              <button
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="btn-soft inline-flex h-9 flex-1 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[0.8rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
              >
                View items
              </button>
              <button
                type="button"
                onClick={() => onAddInCategory(cat.label)}
                className="btn-soft inline-flex h-9 items-center justify-center rounded-lg bg-[#EDF3FA] px-3 text-[0.8rem] font-medium text-[#1749AD] hover:bg-[#1749AD] hover:text-white"
              >
                + Add
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function AdminManufacturersView({
  products,
  manufacturers,
  onSelectManufacturer,
  onAddManufacturer,
  onEditManufacturer,
  onDeleteManufacturer,
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 text-[0.84rem] text-[#64748B]">
          Showing <strong className="text-[#0B1929]">{manufacturers.length}</strong>{" "}
          manufacturers. Brands with a logo appear automatically on the homepage marquee and
          Manufacturers page.
        </p>
        <button
          type="button"
          onClick={onAddManufacturer}
          className="btn-soft inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1749AD] px-3.5 text-[0.82rem] font-medium text-white hover:bg-[#123B8C]"
        >
          <PlusIcon size={14} />
          <span>Add Manufacturer</span>
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F7F9FC] text-[0.7rem] font-semibold uppercase tracking-[0.07em] text-[#64748B]">
              <th scope="col" className="px-5 py-3">
                Manufacturer
              </th>
              <th scope="col" className="px-5 py-3">
                Region
              </th>
              <th scope="col" className="px-5 py-3">
                Process / Focus
              </th>
              <th scope="col" className="px-5 py-3 text-right">
                SKUs
              </th>
              <th scope="col" className="px-5 py-3 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {manufacturers.map((m) => {
              const count = products.filter((p) => p.manufacturerId === m.id).length;
              const initials = m.name
                .split(/\s+/)
                .slice(0, 2)
                .map((w) => w[0])
                .join("")
                .toUpperCase();

              return (
                <tr key={m.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-16 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-2 py-1">
                        {m.logoSrc ? (
                          <img
                            src={m.logoSrc}
                            alt={m.name}
                            className="block max-h-8 w-auto max-w-full object-contain"
                          />
                        ) : (
                          <span className="tabular-mono text-[0.72rem] font-semibold text-[#64748B]">
                            {initials}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 max-w-[300px]">
                        <div className="truncate text-[0.88rem] font-semibold text-[#0B1929]">
                          {m.name}
                        </div>
                        <div className="truncate text-[0.75rem] text-[#64748B]">
                          {m.description || m.focus || "No description"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[0.82rem] text-[#475569]">
                    {m.region || "—"}
                  </td>
                  <td className="tabular-mono px-5 py-3.5 text-[0.78rem] text-[#475569]">
                    {m.processFocus || "—"}
                  </td>
                  <td className="tabular-mono px-5 py-3.5 text-right text-[0.86rem] font-semibold text-[#0B1929]">
                    <button
                      type="button"
                      onClick={() => onSelectManufacturer(m.id)}
                      className="text-[#1749AD] hover:underline"
                      title="Filter inventory by manufacturer"
                    >
                      {count}
                    </button>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEditManufacturer(m)}
                        className="inline-flex h-8 items-center rounded-lg border border-[#CBD5E1] bg-white px-3 text-[0.78rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteManufacturer(m)}
                        aria-label={`Delete ${m.name}`}
                        title="Delete manufacturer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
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
    </div>
  );
}

export function AdminSettingsView({
  backendMode = "local",
  apiMode,
  adminEmail,
  hasLocalOverrides,
  productCount,
  onImportClick,
  onExport,
  onResetClick,
  onLogout,
}) {
  const modeLabel =
    backendMode === "supabase"
      ? "Supabase Connected"
      : apiMode
        ? "Live Backend API"
        : "Local Browser Mode";

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="m-0 text-[1rem] font-semibold text-[#0B1929]">
            Storage &amp; Connection
          </h2>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-medium ring-1 ${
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
            {modeLabel}
          </span>
        </div>

        <p className="m-0 mt-3 text-[0.86rem] leading-[1.6] text-[#475569]">
          {backendMode === "supabase"
            ? `Inventory, manufacturers, admin login, and media uploads are synced live via Supabase${
                adminEmail ? ` (signed in as ${adminEmail})` : ""
              }.`
            : apiMode
              ? `Inventory reads and writes directly against the standalone backend/ API${
                  adminEmail ? ` (signed in as ${adminEmail})` : ""
                }.`
              : "Changes are currently saved inside this browser (localStorage). Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in frontend/.env after running backend/supabase/schema.sql."}
        </p>

        <dl className="m-0 mt-5 divide-y divide-[#F1F5F9] border-t border-[#F1F5F9] text-[0.84rem]">
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-[#64748B]">Active SKUs</dt>
            <dd className="tabular-mono m-0 font-semibold text-[#0B1929]">
              {productCount}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-[#64748B]">Backend Provider</dt>
            <dd className="m-0 font-medium text-[#0B1929]">
              {backendMode === "supabase"
                ? "Supabase (Postgres + Auth + Storage)"
                : apiMode
                  ? "Standalone Node API"
                  : "Local Browser (localStorage)"}
            </dd>
          </div>
        </dl>

        {apiMode && (
          <button
            type="button"
            onClick={onLogout}
            className="btn-soft mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 text-[0.82rem] font-medium text-[#475569] hover:text-[#0B1929]"
          >
            <LogoutIcon size={14} />
            <span>Sign out</span>
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
        <h2 className="m-0 text-[1rem] font-semibold text-[#0B1929]">
          Backup &amp; Restore
        </h2>
        <p className="m-0 mt-2 text-[0.86rem] leading-[1.6] text-[#475569]">
          Export your full catalog as JSON for backup or source control, or import a
          previously saved JSON file to add/update items.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onExport}
            className="btn-soft inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#1749AD] px-4 text-[0.84rem] font-medium text-white hover:bg-[#123B8C]"
          >
            <DownloadIcon size={14} />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={onImportClick}
            className="btn-soft inline-flex h-10 items-center rounded-lg border border-[#CBD5E1] bg-white px-4 text-[0.84rem] font-medium text-[#0B1929] hover:border-[#1749AD] hover:text-[#1749AD]"
          >
            Import JSON
          </button>
          {backendMode !== "supabase" && (hasLocalOverrides || apiMode) && (
            <button
              type="button"
              onClick={onResetClick}
              className="btn-soft inline-flex h-10 items-center rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 text-[0.84rem] font-medium text-[#DC2626] hover:bg-[#FEE2E2]"
            >
              Reset Default
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
