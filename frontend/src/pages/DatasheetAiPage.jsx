import React, { useEffect, useState } from "react";
import { askDatasheetAi } from "../utils/datasheetAiClient.js";
import { ArrowRightIcon } from "../components/Icons.jsx";

const QUICK_QUESTIONS = [
  "Package and grade",
  "Operating voltage and current",
  "Typical applications",
  "Stock and RFQ",
];

function parseSpecPair(line) {
  const idx = line.indexOf(":");
  if (idx <= 0 || idx > 36) return null;
  return { label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() };
}

export function DatasheetAiPage({
  products = [],
  initialPart = "",
  onNavigate,
}) {
  const [partNumber, setPartNumber] = useState(initialPart);
  const [question, setQuestion] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (initialPart) setPartNumber(initialPart);
  }, [initialPart]);

  const matchedProduct = (() => {
    const clean = partNumber.trim().toLowerCase();
    if (!clean) return null;
    return (
      products.find(
        (p) =>
          p.partNumber.toLowerCase() === clean || p.id.toLowerCase() === clean
      ) || null
    );
  })();

  const runQuery = async (rawQuestion, overridePart = null) => {
    if (loading) return;
    const q = String(rawQuestion || "").trim();
    const pStr = overridePart !== null ? overridePart.trim() : partNumber.trim();
    if (!q && !pStr) return;

    setErrorMsg("");
    setLoading(true);

    const history = results
      .slice(0, 4)
      .reverse()
      .map((entry) => ({
        part: entry.part,
        question: entry.question,
        answer: entry.response?.text || "",
      }));

    const res = await askDatasheetAi({
      partNumber: pStr,
      question: q || "Full specifications",
      history,
    });
    setLoading(false);

    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }

    setResults((prev) => [
      {
        id: `${Date.now()}-${Math.random()}`,
        part: pStr,
        question: q || "Full specifications",
        response: res.response,
      },
      ...prev,
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runQuery(question);
  };

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate?.(path);
  };

  const canSubmit = Boolean(question.trim() || partNumber.trim());

  return (
    <div className="bg-white pt-[68px]">
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-[780px] px-4 sm:px-6">
          {/* Calm, clean editorial header */}
          <div className="text-center">
            <h1 className="m-0 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0B1929]">
              Datasheet Assistant
            </h1>
            <p className="mx-auto m-0 mt-3 max-w-[52ch] text-[0.98rem] leading-[1.6] text-[#64748B]">
              Look up verified package, electrical, temperature, and sourcing details across our
              NAEMCON product catalog.
            </p>
          </div>

          {/* Single cohesive rounded search bar */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-2 rounded-2xl border border-[#CBD5E1] bg-white p-2 shadow-[0_8px_30px_rgba(11,25,41,0.06)] transition-colors focus-within:border-[#1749AD] focus-within:shadow-[0_10px_34px_rgba(23,73,173,0.1)] sm:flex-row sm:items-center sm:gap-0 sm:p-1.5"
          >
            <div className="w-full sm:w-[196px] sm:shrink-0 sm:border-r sm:border-[#E2E8F0]">
              <label htmlFor="ai-part-number" className="sr-only">
                Part number
              </label>
              <input
                id="ai-part-number"
                type="text"
                list="catalog-part-numbers"
                value={partNumber}
                onChange={(e) => setPartNumber(e.target.value)}
                placeholder="Part number"
                autoComplete="off"
                className="tabular-mono h-11 w-full bg-transparent px-3.5 text-base text-[#0B1929] placeholder:font-sans placeholder:text-[#94A3B8] focus:outline-none sm:text-[0.88rem]"
              />
              <datalist id="catalog-part-numbers">
                {products.map((p) => (
                  <option key={p.id} value={p.partNumber}>
                    {p.name}
                  </option>
                ))}
              </datalist>
            </div>

            <div className="min-w-0 flex-1 border-t border-[#E2E8F0] pt-1 sm:border-t-0 sm:pt-0">
              <label htmlFor="ai-question" className="sr-only">
                Ask about this part
              </label>
              <input
                id="ai-question"
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about voltage, package, specs, or RFQ..."
                autoComplete="off"
                className="h-11 w-full bg-transparent px-3.5 text-base text-[#0B1929] placeholder:text-[#94A3B8] focus:outline-none sm:text-[0.9rem]"
              />
            </div>

            <button
              type="submit"
              disabled={!canSubmit || loading}
              className="btn-soft inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-[#1749AD] px-6 text-[0.88rem] font-medium text-white hover:bg-[#123B8C] disabled:bg-[#CBD5E1] disabled:text-[#64748B]"
            >
              {loading ? "Searching..." : "Ask"}
            </button>
          </form>

          {errorMsg && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[0.84rem] leading-[1.5] text-[#991B1B]"
            >
              {errorMsg}
            </div>
          )}

          {loading && (
            <p className="m-0 mt-4 text-center text-[0.82rem] text-[#64748B]">
              Searching NAEMCON catalog...
            </p>
          )}

          {/* Quick question prompts */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {QUICK_QUESTIONS.map((qq) => (
              <button
                key={qq}
                type="button"
                onClick={() => {
                  setQuestion(qq);
                  runQuery(qq);
                }}
                className="rounded-full bg-[#F7F9FC] px-3.5 py-1.5 text-[0.78rem] font-medium text-[#475569] ring-1 ring-[#E2E8F0] transition-colors hover:bg-[#EDF3FA] hover:text-[#1749AD] hover:ring-[#CBD8EA]"
              >
                {qq}
              </button>
            ))}
          </div>

          {matchedProduct && results.length === 0 && (
            <p className="m-0 mt-5 text-center text-[0.82rem] text-[#475569]">
              In NAEMCON Catalog:{" "}
              <a
                href={`/products/${encodeURIComponent(matchedProduct.id)}`}
                onClick={(e) => go(e, `/products/${encodeURIComponent(matchedProduct.id)}`)}
                className="tabular-mono font-semibold text-[#1749AD] hover:underline"
              >
                {matchedProduct.partNumber}
              </a>{" "}
              ({matchedProduct.name})
            </p>
          )}

          {/* Clean datasheet-style answers */}
          {results.length > 0 && (
            <div className="mt-10">
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setResults([])}
                  className="text-[0.78rem] font-medium text-[#64748B] transition-colors hover:text-[#1749AD]"
                >
                  Clear
                </button>
              </div>

              <div className="mt-3 space-y-8">
              {results.map((entry) => {
                const r = entry.response;
                const pairs = (r.bullets || []).map(parseSpecPair);
                const isKeyValueList =
                  pairs.length > 0 && pairs.every((item) => item !== null);
                const catalogParts = Array.isArray(r.catalogParts) ? r.catalogParts : [];
                const partLookup = new Map();
                for (const p of products) {
                  partLookup.set(p.partNumber.trim().toLowerCase(), {
                    id: p.id,
                    partNumber: p.partNumber,
                    href: `/products/${encodeURIComponent(p.id)}`,
                  });
                }
                for (const cp of catalogParts) {
                  partLookup.set(String(cp.partNumber || "").trim().toLowerCase(), cp);
                }
                const linkedInBullets = new Set();
                if (isKeyValueList) {
                  for (const pair of pairs) {
                    const hit = partLookup.get(pair.label.trim().toLowerCase());
                    if (hit) linkedInBullets.add(hit.partNumber.trim().toLowerCase());
                  }
                }
                const extraCatalogParts = catalogParts.filter(
                  (cp) => !linkedInBullets.has(String(cp.partNumber || "").trim().toLowerCase())
                );
                const cleanSource = String(r.source || "")
                  .replace(/\bgemini\b\s*[·:–—-]?\s*/gi, "")
                  .trim();
                const displaySource =
                  r.inScope === false
                    ? "Out of Scope"
                    : cleanSource || "NAEMCON Catalog";

                return (
                  <article
                    key={entry.id}
                    className="animate-page-enter border-t border-[#E2E8F0] pt-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="m-0 text-[1.06rem] font-semibold text-[#0B1929]">
                          {r.title}
                        </h2>
                        {r.inScope !== false && catalogParts.length > 0 && (
                          <span className="inline-flex items-center rounded-full bg-[#EDF3FA] px-2.5 py-0.5 text-[0.7rem] font-medium text-[#1749AD] ring-1 ring-[#CBD8EA]">
                            In NAEMCON Catalog
                          </span>
                        )}
                      </div>
                      <span className="tabular-mono text-[0.74rem] text-[#64748B]">
                        {entry.part ? `${entry.part} · ` : ""}
                        {entry.question}
                      </span>
                    </div>

                    <p className="m-0 mt-2 text-[0.94rem] leading-[1.62] text-[#475569]">
                      {r.text}
                    </p>

                    {r.bullets?.length > 0 &&
                      (isKeyValueList ? (
                        <dl className="m-0 mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                          {pairs.map((pair, i) => {
                            const hitPart = partLookup.get(pair.label.trim().toLowerCase());
                            return (
                              <div
                                key={i}
                                className="flex items-baseline justify-between gap-4 border-b border-[#F1F5F9] py-2.5 text-[0.84rem]"
                              >
                                <dt className="shrink-0 text-[#64748B]">
                                  {hitPart ? (
                                    <a
                                      href={hitPart.href}
                                      onClick={(e) => go(e, hitPart.href)}
                                      className="tabular-mono font-semibold text-[#1749AD] hover:underline"
                                    >
                                      {pair.label}
                                    </a>
                                  ) : (
                                    pair.label
                                  )}
                                </dt>
                                <dd className="tabular-mono m-0 text-right font-medium text-[#0B1929]">
                                  {pair.value}
                                </dd>
                              </div>
                            );
                          })}
                        </dl>
                      ) : (
                        <ul className="m-0 mt-4 space-y-1.5 pl-4 text-[0.88rem] leading-[1.55] text-[#334155]">
                          {r.bullets.map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                        </ul>
                      ))}

                    {extraCatalogParts.length > 1 && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="text-[0.74rem] font-medium text-[#64748B]">
                          On NAEMCON:
                        </span>
                        {extraCatalogParts.slice(0, 8).map((cp) => (
                          <a
                            key={cp.id}
                            href={cp.href}
                            onClick={(e) => go(e, cp.href)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#F7F9FC] px-3 py-1 text-[0.75rem] font-medium text-[#1749AD] ring-1 ring-[#E2E8F0] transition-colors hover:bg-[#EDF3FA] hover:ring-[#CBD8EA]"
                          >
                            <span className="tabular-mono">{cp.partNumber}</span>
                            {cp.package ? (
                              <span className="text-[#64748B]">· {cp.package}</span>
                            ) : null}
                          </a>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <p className="m-0 text-[0.75rem] text-[#94A3B8]">
                        {displaySource}
                        {r.note ? ` · ${r.note}` : ""}
                      </p>
                      {r.action && (
                        <a
                          href={r.action.href}
                          onClick={(e) => go(e, r.action.href)}
                          className="group inline-flex items-center gap-1 text-[0.84rem] font-medium text-[#1749AD] hover:text-[#123B8C]"
                        >
                          <span>{r.action.label}</span>
                          <ArrowRightIcon size={13} className="arrow-nudge" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
