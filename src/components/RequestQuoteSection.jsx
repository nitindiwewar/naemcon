import React, { useState, useRef, useEffect } from "react";
import {
  generateRequestSummaryText,
  buildWhatsAppUrl,
  buildEmailUrl,
} from "../utils/pricing.js";
import { CONTACT_CONFIG } from "../data/contact.js";
import { PlusIcon, TrashIcon, CopyIcon, DownloadIcon, CheckIcon, CloseIcon, ArrowRightIcon } from "./Icons.jsx";

function WhatsAppIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function MailIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <polyline points="3 7 12 13 21 7" />
    </svg>
  );
}

function createBlankLine(defaultProductId = "") {
  return {
    rowId: `row-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    productId: defaultProductId,
    qty: "100",
    lineNote: "",
  };
}

const DRAFTS_KEY = "naemcon-rfq-drafts";

function loadSavedDrafts() {
  try {
    const raw = window.localStorage.getItem(DRAFTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
  } catch {
    return [];
  }
}

function buildCsvFromRecord(record) {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const header = ["Reference ID", "Part Number", "Product Name", "Manufacturer", "Package", "Quantity", "Note"];
  const rows = record.items.map((item) => [
    record.referenceId,
    item.partNumber,
    item.name,
    item.manufacturerName,
    item.package,
    item.qty,
    item.lineNote,
  ]);
  return [header, ...rows].map((r) => r.map(esc).join(",")).join("\r\n");
}

function makeDraftReference() {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `RFQ-${stamp}-${rand}`;
}

export function RequestQuoteSection({ products, manufacturers, initialPartId = "", onNavigate }) {
  const manufacturerMap = Object.fromEntries(manufacturers.map((m) => [m.id, m.name]));
  const productMap = Object.fromEntries(products.map((p) => [p.id, p]));
  const validInitialPart = initialPartId && productMap[initialPartId] ? initialPartId : "";

  const [requestType, setRequestType] = useState("Quote Request");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [notes, setNotes] = useState("");
  const [lines, setLines] = useState(() => [
    createBlankLine(validInitialPart || products[0]?.id || ""),
  ]);
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);
  const [copied, setCopied] = useState(false);
  const [dispatchNotice, setDispatchNotice] = useState("");
  const [bomOpen, setBomOpen] = useState(false);
  const [bomText, setBomText] = useState("");
  const [bomReport, setBomReport] = useState(null);
  const [savedDrafts, setSavedDrafts] = useState(() => loadSavedDrafts());

  const previewRef = useRef(null);
  const bomFileRef = useRef(null);

  const persistDrafts = (next) => {
    const trimmed = next.slice(0, 8);
    setSavedDrafts(trimmed);
    try {
      window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(trimmed));
    } catch {}
  };

  const applyBomText = (rawText) => {
    const rows = rawText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const matched = [];
    const unmatched = [];

    for (const line of rows) {
      if (/^(mpn|part|part number|part_number)\b/i.test(line)) continue;
      const parts = line.split(/[,\t;]+/).map((s) => s.trim().replace(/^"|"$/g, ""));
      const token = (parts[0] || "").toLowerCase();
      if (!token) continue;
      const qtyNum = parseInt(parts[1], 10);
      const safeQty = Number.isInteger(qtyNum) && qtyNum >= 1 && qtyNum <= 1000000 ? String(qtyNum) : "100";
      const note = parts[2] || "";

      const hit = products.find(
        (p) =>
          p.partNumber.toLowerCase() === token ||
          p.id.toLowerCase() === token ||
          p.partNumber.toLowerCase().includes(token)
      );
      if (hit) {
        matched.push({
          ...createBlankLine(hit.id),
          qty: safeQty,
          lineNote: note,
        });
      } else {
        unmatched.push(parts[0]);
      }
    }

    if (matched.length > 0) {
      setLines(matched);
      setErrors((prev) => {
        const cleaned = { ...prev };
        Object.keys(cleaned).forEach((k) => {
          if (k.startsWith("line-")) delete cleaned[k];
        });
        return cleaned;
      });
    }
    setBomReport({ matched: matched.length, unmatched });
  };

  const handleBomFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || "");
      setBomText(content);
      applyBomText(content);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  useEffect(() => {
    if (!validInitialPart) return;
    setLines((prev) => {
      if (prev.length === 1 && prev[0].productId !== validInitialPart) {
        return [{ ...prev[0], productId: validInitialPart }];
      }
      if (prev.some((row) => row.productId === validInitialPart)) return prev;
      return [createBlankLine(validInitialPart), ...prev];
    });
  }, [validInitialPart]);

  const go = (e, path) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const updateLine = (rowId, field, value) => {
    setLines((prev) =>
      prev.map((row) => (row.rowId === rowId ? { ...row, [field]: value } : row))
    );
    setErrors((prev) => {
      if (!prev[`line-${rowId}-product`] && !prev[`line-${rowId}-qty`]) return prev;
      const next = { ...prev };
      if (field === "productId") delete next[`line-${rowId}-product`];
      if (field === "qty") delete next[`line-${rowId}-qty`];
      return next;
    });
  };

  const addLine = () => {
    setLines((prev) => [...prev, createBlankLine("")]);
  };

  const removeLine = (rowId) => {
    setLines((prev) => (prev.length > 1 ? prev.filter((r) => r.rowId !== rowId) : prev));
  };

  const validate = () => {
    const nextErrors = {};
    if (!contactName.trim()) nextErrors.contactName = "Please enter your full name.";
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      nextErrors.email = "Please enter a work email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address (e.g. name@company.com).";
    }
    if (!company.trim()) nextErrors.company = "Please enter your company or organization name.";
    if (lines.length === 0) nextErrors.lines = "Please specify at least one part and quantity.";

    lines.forEach((row) => {
      if (!row.productId || !productMap[row.productId]) {
        nextErrors[`line-${row.rowId}-product`] = "Select a part.";
      }
      const parsedQty = Number(row.qty);
      if (
        !row.qty.toString().trim() ||
        !Number.isInteger(parsedQty) ||
        parsedQty < 1 ||
        parsedQty > 1000000
      ) {
        nextErrors[`line-${row.rowId}-qty`] = "Whole qty (1–1,000,000).";
      }
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const createRecordFromForm = () => {
    const normalizedItems = lines.map((row) => {
      const product = productMap[row.productId];
      return {
        partNumber: product.partNumber,
        name: product.name,
        package: product.package,
        manufacturerName: manufacturerMap[product.manufacturerId] || "Manufacturer",
        qty: parseInt(row.qty, 10),
        lineNote: row.lineNote.trim(),
      };
    });

    const totalUnits = normalizedItems.reduce((sum, item) => sum + item.qty, 0);

    const record = {
      referenceId: makeDraftReference(),
      createdAt: new Date().toISOString(),
      status: "READY TO SEND VIA WHATSAPP / EMAIL",
      requestType,
      contactName: contactName.trim(),
      email: email.trim(),
      company: company.trim(),
      phone: phone.trim(),
      targetDate: targetDate.trim(),
      notes: notes.trim(),
      totalUnits,
      items: normalizedItems,
    };

    setCopied(false);
    setPreview(record);
    persistDrafts([record, ...savedDrafts.filter((d) => d.referenceId !== record.referenceId)]);
    window.setTimeout(() => {
      if (previewRef.current) previewRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
    return record;
  };

  const openWhatsAppWithRecord = (record) => {
    const url = buildWhatsAppUrl(record, CONTACT_CONFIG.whatsappNumber);
    window.open(url, "_blank", "noopener,noreferrer");
    setDispatchNotice(
      CONTACT_CONFIG.whatsappNumber
        ? `WhatsApp opened with request ${record.referenceId} ready to send.`
        : `WhatsApp opened with request ${record.referenceId}. Select a recipient to send.`
    );
  };

  const openEmailWithRecord = (record) => {
    const url = buildEmailUrl(record, CONTACT_CONFIG.email);
    const link = document.createElement("a");
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDispatchNotice(
      CONTACT_CONFIG.email
        ? `Email compose opened for ${CONTACT_CONFIG.email} with request ${record.referenceId}.`
        : `Email compose opened with request ${record.referenceId}. Enter the recipient email to send.`
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setDispatchNotice("");
    createRecordFromForm();
  };

  const handleSendWhatsApp = () => {
    if (!validate()) return;
    const record = createRecordFromForm();
    openWhatsAppWithRecord(record);
  };

  const handleSendEmail = () => {
    if (!validate()) return;
    const record = createRecordFromForm();
    openEmailWithRecord(record);
  };

  const handleReset = () => {
    setRequestType("Quote Request");
    setContactName("");
    setEmail("");
    setCompany("");
    setPhone("");
    setTargetDate("");
    setNotes("");
    setLines([createBlankLine(products[0]?.id || "")]);
    setErrors({});
    setPreview(null);
    setCopied(false);
    setDispatchNotice("");
  };

  const summaryText = preview ? generateRequestSummaryText(preview) : "";

  const handleCopy = async () => {
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable on non-HTTPS origins
    }
  };

  const triggerDownload = (content, filename, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const inputClass = (hasError) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-[0.9rem] text-ink placeholder:text-ink-muted focus:border-brand ${
      hasError ? "border-[#b42318]" : "border-line-strong"
    }`;

  return (
    <section id="request-quote" className="bg-paper py-8 md:py-10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Helpful left column */}
          <aside className="space-y-5 lg:sticky lg:top-[84px] lg:col-span-4">
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="m-0 mb-3 font-display text-[1.2rem] font-semibold text-navy">
                What to include
              </h2>
              <ul className="m-0 space-y-2.5 pl-4 text-[0.86rem] leading-[1.55] text-ink-secondary">
                <li>Exact part number(s) and required unit quantities</li>
                <li>Target need date or packaging preference (tray / reel)</li>
                <li>Alternate footprint or temperature-grade flexibility</li>
                <li>Work email and organization name for your summary</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gold-border bg-gold-wash p-5 text-[0.82rem] leading-[1.58] text-ink-secondary">
              <strong className="block text-navy">Send via WhatsApp or Email</strong>
              Your request is validated locally and opens directly in WhatsApp or your email app
              with all part numbers and quantities prefilled so you can review and send it.
            </div>

            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="m-0 mb-3 text-[0.82rem] text-ink-secondary">
                Still comparing specifications?
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href="/products"
                  onClick={(e) => go(e, "/products")}
                  className="inline-flex items-center justify-between rounded-xl border border-line bg-paper px-3.5 py-2 text-[0.84rem] font-semibold text-navy hover:border-brand hover:bg-brand-wash hover:text-brand"
                >
                  Browse Products <ArrowRightIcon size={14} />
                </a>
                <a
                  href="/manufacturers"
                  onClick={(e) => go(e, "/manufacturers")}
                  className="inline-flex items-center justify-between rounded-xl border border-line bg-paper px-3.5 py-2 text-[0.84rem] font-semibold text-navy hover:border-brand hover:bg-brand-wash hover:text-brand"
                >
                  View Manufacturers <ArrowRightIcon size={14} />
                </a>
              </div>
            </div>

            {savedDrafts.length > 0 && (
              <div className="rounded-2xl border border-line bg-white p-5">
                <h3 className="m-0 mb-3 font-display text-[0.98rem] font-semibold text-navy">
                  Recent Local Drafts ({savedDrafts.length})
                </h3>
                <ul className="m-0 list-none space-y-2 p-0">
                  {savedDrafts.map((d) => (
                    <li
                      key={d.referenceId}
                      className="flex items-center justify-between gap-2 rounded-xl border border-line bg-paper px-3 py-2 text-[0.78rem]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setPreview(d);
                          setCopied(false);
                        }}
                        className="min-w-0 flex-1 text-left hover:text-brand"
                      >
                        <strong className="tabular-mono block truncate text-navy">
                          {d.referenceId}
                        </strong>
                        <span className="block truncate text-[0.7rem] text-ink-muted">
                          {d.items.length} line(s) · {d.totalUnits} units
                        </span>
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete draft ${d.referenceId}`}
                        onClick={() =>
                          persistDrafts(savedDrafts.filter((item) => item.referenceId !== d.referenceId))
                        }
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-ink-muted hover:border-[#b42318] hover:text-[#b42318]"
                      >
                        <TrashIcon size={13} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          {/* Clean two-column form on the right with fine gold top rule */}
          <div className="min-w-0 lg:col-span-8">
            {validInitialPart && (
              <div className="mb-5 rounded-xl border border-brand-border bg-brand-wash px-4 py-3 text-[0.84rem] text-navy">
                Pre-selected from product page:{" "}
                <strong className="tabular-mono text-gold-text">
                  {productMap[validInitialPart].partNumber}
                </strong>{" "}
                — {productMap[validInitialPart].name}.
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-line border-t-2 border-t-gold-dark bg-white p-5 shadow-[0_8px_28px_rgba(12,31,58,0.05)] sm:p-8"
              aria-label="Request for quote or order request form"
            >
              <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label htmlFor="rfq-type" className="mb-1.5 block text-[0.78rem] font-bold text-navy">
                    Request Type
                  </label>
                  <select
                    id="rfq-type"
                    value={requestType}
                    onChange={(e) => setRequestType(e.target.value)}
                    className={inputClass(false)}
                  >
                    <option value="Quote Request">Quote Request (RFQ)</option>
                    <option value="Order Request (Draft)">Order Request (Draft)</option>
                    <option value="Allocation Inquiry">Allocation Inquiry</option>
                  </select>
                </div>

                <div className="min-w-0">
                  <label htmlFor="rfq-date" className="mb-1.5 block text-[0.78rem] font-bold text-navy">
                    Target Need Date <span className="font-normal text-ink-muted">(optional)</span>
                  </label>
                  <input
                    id="rfq-date"
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className={inputClass(false)}
                  />
                </div>

                <div className="min-w-0">
                  <label htmlFor="rfq-name" className="mb-1.5 block text-[0.78rem] font-bold text-navy">
                    Full Name <span className="text-[#b42318]">*</span>
                  </label>
                  <input
                    id="rfq-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => {
                      setContactName(e.target.value);
                      if (errors.contactName) setErrors((p) => ({ ...p, contactName: undefined }));
                    }}
                    placeholder="Jordan Ellis"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.contactName)}
                    aria-describedby={errors.contactName ? "rfq-name-error" : undefined}
                    className={inputClass(Boolean(errors.contactName))}
                  />
                  {errors.contactName && (
                    <p id="rfq-name-error" role="alert" className="m-0 mt-1 text-[0.75rem] font-medium text-[#b42318]">
                      {errors.contactName}
                    </p>
                  )}
                </div>

                <div className="min-w-0">
                  <label htmlFor="rfq-email" className="mb-1.5 block text-[0.78rem] font-bold text-navy">
                    Work Email <span className="text-[#b42318]">*</span>
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="j.ellis@company.example"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "rfq-email-error" : undefined}
                    className={inputClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p id="rfq-email-error" role="alert" className="m-0 mt-1 text-[0.75rem] font-medium text-[#b42318]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="min-w-0">
                  <label htmlFor="rfq-company" className="mb-1.5 block text-[0.78rem] font-bold text-navy">
                    Company / Organization <span className="text-[#b42318]">*</span>
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    value={company}
                    onChange={(e) => {
                      setCompany(e.target.value);
                      if (errors.company) setErrors((p) => ({ ...p, company: undefined }));
                    }}
                    placeholder="Northbridge Hardware Ltd."
                    autoComplete="organization"
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? "rfq-company-error" : undefined}
                    className={inputClass(Boolean(errors.company))}
                  />
                  {errors.company && (
                    <p id="rfq-company-error" role="alert" className="m-0 mt-1 text-[0.75rem] font-medium text-[#b42318]">
                      {errors.company}
                    </p>
                  )}
                </div>

                <div className="min-w-0">
                  <label htmlFor="rfq-phone" className="mb-1.5 block text-[0.78rem] font-bold text-navy">
                    Phone <span className="font-normal text-ink-muted">(optional)</span>
                  </label>
                  <input
                    id="rfq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 010-2400"
                    autoComplete="tel"
                    className={inputClass(false)}
                  />
                </div>
              </div>

              {/* Requested parts */}
              <div className="mb-6 border-t border-line pt-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="m-0 font-display text-[1.08rem] font-semibold text-navy">
                    Parts &amp; Quantities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 rounded-full border border-gold-border bg-gold-wash px-3.5 py-1.5 text-[0.78rem] font-semibold text-gold-text hover:bg-gold-dark hover:text-navy-deep"
                      onClick={() => setBomOpen((prev) => !prev)}
                    >
                      {bomOpen ? "Hide BOM Import" : "Bulk CSV BOM Import"}
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-wash px-3.5 py-1.5 text-[0.78rem] font-bold text-brand hover:bg-navy hover:text-white"
                      onClick={addLine}
                    >
                      <PlusIcon size={13} /> Add Line
                    </button>
                  </div>
                </div>

                {bomOpen && (
                  <div className="animate-slide-down mb-4 rounded-xl border border-gold-border bg-gold-wash p-4">
                    <p className="m-0 mb-2 text-[0.82rem] font-medium text-navy">
                      Paste CSV lines or upload a <code className="tabular-mono">.csv</code> BOM
                      (<code className="tabular-mono">PartNumber, Qty, Note</code>):
                    </p>
                    <textarea
                      rows={3}
                      value={bomText}
                      onChange={(e) => setBomText(e.target.value)}
                      placeholder={"AX-N900-BGA512, 50, Prototype\nAX-G650-QFN44, 250, Cut tape"}
                      className="tabular-mono w-full rounded-lg border border-line-strong bg-white p-2.5 text-[0.8rem] text-navy outline-none focus:border-brand"
                    />
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => applyBomText(bomText)}
                        className="btn-motion rounded-full bg-navy px-4 py-1.5 text-[0.78rem] font-semibold text-white hover:bg-brand"
                      >
                        Match &amp; Fill Lines
                      </button>
                      <input
                        ref={bomFileRef}
                        type="file"
                        accept=".csv,.txt"
                        onChange={handleBomFile}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => bomFileRef.current?.click()}
                        className="btn-soft rounded-full border border-line-strong bg-white px-4 py-1.5 text-[0.78rem] font-semibold text-navy hover:border-brand hover:text-brand"
                      >
                        Upload CSV File
                      </button>
                    </div>
                    {bomReport && (
                      <p className="mb-0 mt-2.5 text-[0.78rem] text-ink-secondary">
                        Matched <strong className="text-ok">{bomReport.matched}</strong> part(s)
                        {bomReport.unmatched.length > 0 && (
                          <>
                            {" "}· Unmatched:{" "}
                            <span className="tabular-mono font-medium text-[#b42318]">
                              {bomReport.unmatched.join(", ")}
                            </span>
                          </>
                        )}
                      </p>
                    )}
                  </div>
                )}

                {errors.lines && (
                  <p role="alert" className="mb-2 text-[0.8rem] font-medium text-[#b42318]">
                    {errors.lines}
                  </p>
                )}

                <div className="space-y-3">
                  {lines.map((row, idx) => {
                    const productErr = errors[`line-${row.rowId}-product`];
                    const qtyErr = errors[`line-${row.rowId}-qty`];
                    return (
                      <div
                        key={row.rowId}
                        className="grid grid-cols-1 gap-3 rounded-xl border border-line bg-paper p-3.5 sm:grid-cols-[minmax(0,2fr)_116px_minmax(0,1.1fr)_auto] sm:items-start"
                      >
                        <div className="min-w-0">
                          <label
                            htmlFor={`part-${row.rowId}`}
                            className="mb-1 block text-[0.68rem] font-bold uppercase tracking-[0.06em] text-ink-muted"
                          >
                            Part #{idx + 1} <span className="text-[#b42318]">*</span>
                          </label>
                          <select
                            id={`part-${row.rowId}`}
                            value={row.productId}
                            onChange={(e) => updateLine(row.rowId, "productId", e.target.value)}
                            aria-invalid={Boolean(productErr)}
                            className={inputClass(Boolean(productErr))}
                          >
                            <option value="">Select a part...</option>
                            {products.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.partNumber} — {p.name}
                              </option>
                            ))}
                          </select>
                          {productErr && (
                            <p role="alert" className="m-0 mt-1 text-[0.72rem] font-medium text-[#b42318]">
                              {productErr}
                            </p>
                          )}
                        </div>

                        <div className="min-w-0">
                          <label
                            htmlFor={`qty-${row.rowId}`}
                            className="mb-1 block text-[0.68rem] font-bold uppercase tracking-[0.06em] text-ink-muted"
                          >
                            Qty <span className="text-[#b42318]">*</span>
                          </label>
                          <input
                            id={`qty-${row.rowId}`}
                            type="number"
                            min="1"
                            max="1000000"
                            step="1"
                            value={row.qty}
                            onChange={(e) => updateLine(row.rowId, "qty", e.target.value)}
                            aria-invalid={Boolean(qtyErr)}
                            className={`tabular-mono ${inputClass(Boolean(qtyErr))}`}
                          />
                          {qtyErr && (
                            <p role="alert" className="m-0 mt-1 text-[0.72rem] font-medium text-[#b42318]">
                              {qtyErr}
                            </p>
                          )}
                        </div>

                        <div className="min-w-0">
                          <label
                            htmlFor={`note-${row.rowId}`}
                            className="mb-1 block text-[0.68rem] font-bold uppercase tracking-[0.06em] text-ink-muted"
                          >
                            Note
                          </label>
                          <input
                            id={`note-${row.rowId}`}
                            type="text"
                            value={row.lineNote}
                            onChange={(e) => updateLine(row.rowId, "lineNote", e.target.value)}
                            placeholder="Tray / reel..."
                            className={inputClass(false)}
                          />
                        </div>

                        <div className="flex sm:pt-[22px]">
                          <button
                            type="button"
                            disabled={lines.length === 1}
                            onClick={() => removeLine(row.rowId)}
                            aria-label={`Remove line ${idx + 1}`}
                            className="inline-flex h-[42px] w-full items-center justify-center rounded-lg border border-line-strong bg-white px-2.5 text-navy hover:border-brand hover:bg-brand-wash disabled:cursor-not-allowed disabled:opacity-40 sm:w-[42px]"
                          >
                            <TrashIcon size={15} />
                            <span className="ml-1.5 text-[0.78rem] font-semibold sm:hidden">
                              Remove Line
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="rfq-notes" className="mb-1.5 block text-[0.78rem] font-bold text-navy">
                  Project Notes <span className="font-normal text-ink-muted">(optional)</span>
                </label>
                <textarea
                  id="rfq-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Operating conditions, delivery notes, or alternate package flexibility..."
                  className="w-full resize-y rounded-lg border border-line-strong bg-white px-3.5 py-2.5 text-[0.9rem] text-ink placeholder:text-ink-muted focus:border-brand"
                />
              </div>

              <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-soft whitespace-nowrap rounded-full border border-line-strong bg-white px-4 py-2 text-[0.82rem] font-medium text-navy hover:border-brand hover:bg-brand-wash"
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    className="btn-soft whitespace-nowrap rounded-full border border-line-strong bg-white px-4 py-2 text-[0.82rem] font-medium text-navy hover:border-gold-dark hover:bg-gold-wash"
                  >
                    Preview Draft
                  </button>
                </div>
                <div className="flex flex-nowrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSendEmail}
                    className="btn-soft inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-navy px-4 py-2.5 text-[0.82rem] font-medium text-white hover:bg-brand sm:flex-none"
                  >
                    <MailIcon size={15} />
                    <span>Email</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="btn-soft inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#15803d] px-4 py-2.5 text-[0.82rem] font-medium text-white hover:bg-[#166534] sm:flex-none"
                  >
                    <WhatsAppIcon size={15} />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            </form>

            {preview && (
              <div
                ref={previewRef}
                className="animate-panel-in mt-6 rounded-2xl border border-brand-border border-t-2 border-t-gold-dark bg-white p-5 sm:p-6"
                role="region"
                aria-label="Request preview and send options"
              >
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="tabular-mono rounded-full border border-gold-border bg-gold-wash px-2.5 py-0.5 text-[0.66rem] font-bold text-gold-text">
                      READY TO SEND · WHATSAPP / EMAIL
                    </span>
                    <h3 className="m-0 mt-1.5 font-display text-[1.25rem] font-normal text-navy">
                      Request Preview — <span className="tabular-mono">{preview.referenceId}</span>
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPreview(null);
                      setDispatchNotice("");
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-white text-navy hover:bg-brand-wash"
                    aria-label="Dismiss local request preview"
                  >
                    <CloseIcon size={16} />
                  </button>
                </div>

                {dispatchNotice && (
                  <p
                    role="status"
                    className="m-0 mb-4 rounded-xl border border-ok/25 bg-ok-wash px-3.5 py-2.5 text-[0.84rem] text-ok"
                  >
                    {dispatchNotice}
                  </p>
                )}

                <pre
                  className="tabular-mono m-0 mb-4 max-h-[320px] max-w-full overflow-x-auto whitespace-pre rounded-xl border border-navy-deep bg-navy-deep p-4 text-[0.76rem] leading-[1.58] text-[#edf2f8]"
                  tabIndex={0}
                >
                  {summaryText}
                </pre>

                <div className="mb-3 flex flex-nowrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openEmailWithRecord(preview)}
                    className="btn-soft inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-navy px-5 py-2.5 text-[0.84rem] font-medium text-white hover:bg-brand sm:flex-none"
                  >
                    <MailIcon size={15} />
                    <span>Email</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openWhatsAppWithRecord(preview)}
                    className="btn-soft inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#15803d] px-5 py-2.5 text-[0.84rem] font-medium text-white hover:bg-[#166534] sm:flex-none"
                  >
                    <WhatsAppIcon size={15} />
                    <span>WhatsApp</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="btn-soft inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-4 py-2 text-[0.84rem] font-medium text-navy hover:border-brand hover:bg-brand-wash"
                  >
                    {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                    <span>{copied ? "Copied" : "Copy Summary"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      triggerDownload(
                        summaryText,
                        `${preview.referenceId.toLowerCase()}.txt`,
                        "text/plain;charset=utf-8"
                      )
                    }
                    className="btn-soft inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-4 py-2 text-[0.84rem] font-semibold text-navy hover:border-brand hover:bg-brand-wash"
                  >
                    <DownloadIcon size={15} />
                    <span>Download TXT</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      triggerDownload(
                        buildCsvFromRecord(preview),
                        `${preview.referenceId.toLowerCase()}.csv`,
                        "text/csv;charset=utf-8"
                      )
                    }
                    className="btn-soft inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-4 py-2 text-[0.84rem] font-semibold text-navy hover:border-brand hover:bg-brand-wash"
                  >
                    <DownloadIcon size={15} />
                    <span>Download CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      triggerDownload(
                        JSON.stringify(preview, null, 2),
                        `${preview.referenceId.toLowerCase()}.json`,
                        "application/json"
                      )
                    }
                    className="btn-motion inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-[0.84rem] font-semibold text-white hover:bg-brand"
                  >
                    <DownloadIcon size={15} />
                    <span>Download JSON</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
