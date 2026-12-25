import React, { useState, useEffect } from "react";
import { APPLICATIONS } from "../data/applications.js";
import { ArrowRightIcon } from "../components/Icons.jsx";

function toneStyles(tone, isActive) {
  if (isActive) {
    return { fill: "#C9A74A", stroke: "#0C1F3A", title: "#071222", sub: "#2B220B" };
  }
  switch (tone) {
    case "navy":
      return { fill: "#0C1F3A", stroke: "#C9A74A", title: "#FFFFFF", sub: "#C7D9EE" };
    case "gold":
      return { fill: "#FAF6EA", stroke: "#B89335", title: "#0C1F3A", sub: "#7D6016" };
    case "brand":
      return { fill: "#EAF1FB", stroke: "#154C91", title: "#0C1F3A", sub: "#1F5EA8" };
    default:
      return { fill: "#FFFFFF", stroke: "#9BB0C9", title: "#0C1F3A", sub: "#52657D" };
  }
}

export function ApplicationsPage({ products, initialSystemId = "", onNavigate }) {
  const [selectedSystemId, setSelectedSystemId] = useState(
    APPLICATIONS.some((a) => a.id === initialSystemId) ? initialSystemId : APPLICATIONS[0].id
  );
  const system = APPLICATIONS.find((a) => a.id === selectedSystemId) || APPLICATIONS[0];
  const [activeBlockId, setActiveBlockId] = useState(
    system.blocks.find((b) => b.partId)?.id || system.blocks[0].id
  );

  useEffect(() => {
    if (initialSystemId && APPLICATIONS.some((a) => a.id === initialSystemId)) {
      setSelectedSystemId(initialSystemId);
    }
  }, [initialSystemId]);

  useEffect(() => {
    const firstWithPart = system.blocks.find((b) => b.partId) || system.blocks[0];
    setActiveBlockId(firstWithPart?.id || "");
  }, [system.id]);

  const activeBlock = system.blocks.find((b) => b.id === activeBlockId) || system.blocks[0];
  const linkedPart = activeBlock?.partId
    ? products.find((p) => p.id === activeBlock.partId)
    : null;

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-line bg-white py-8 md:py-11">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="animate-rule-draw gold-rule-gradient mb-4 h-[2px] w-14 rounded-full" aria-hidden="true" />
          <h1 className="m-0 font-display text-[clamp(2.15rem,4.4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-navy">
            Applications
          </h1>
          <p className="m-0 mt-3 max-w-[62ch] text-[1rem] leading-[1.64] text-ink-secondary">
            Explore interactive reference architectures. Click any subsystem block in the diagram to
            inspect its role and open the matching catalog component.
          </p>

          {/* Architecture selector pills */}
          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Reference architectures">
            {APPLICATIONS.map((app) => {
              const isSelected = app.id === system.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSystemId(app.id)}
                  className={`rounded-full px-4 py-2 text-[0.84rem] font-semibold transition-all ${
                    isSelected
                      ? "bg-navy text-white shadow-[0_6px_18px_rgba(12,31,58,0.2)]"
                      : "border border-line bg-paper text-ink-secondary hover:border-brand hover:text-navy"
                  }`}
                >
                  {app.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Architecture Diagram */}
      <section className="border-b border-line bg-paper py-8 md:py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Banner card */}
          <div
            key={system.id}
            className="animate-panel-in mb-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-12"
          >
            <div className="relative aspect-[16/9] min-h-[200px] overflow-hidden bg-navy-deep lg:col-span-5 lg:aspect-auto">
              <img
                src={system.image}
                alt={system.title}
                decoding="async"
                className="block h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071222]/65 via-transparent to-transparent"
              />
              <span className="tabular-mono absolute bottom-3 left-4 rounded-full border border-gold-dark/50 bg-[#071222]/80 px-3 py-1 text-[0.68rem] font-medium text-gold-dark backdrop-blur-sm">
                {system.categoryTag}
              </span>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
              <h2 className="m-0 font-display text-[1.6rem] font-semibold tracking-[-0.02em] text-navy">
                {system.title}
              </h2>
              <p className="m-0 mt-2.5 max-w-[58ch] text-[0.94rem] leading-[1.62] text-ink-secondary">
                {system.summary}
              </p>
              <dl className="m-0 mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
                {system.keyMetrics.map((m) => (
                  <div key={m.label} className="min-w-0">
                    <dt className="text-[0.7rem] text-ink-muted">{m.label}</dt>
                    <dd className="tabular-mono m-0 mt-0.5 text-[0.88rem] font-semibold text-navy">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Diagram + Inspector side-by-side */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <div className="overflow-x-auto rounded-2xl border border-line bg-white p-4 sm:p-6 lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="tabular-mono text-[0.72rem] font-semibold uppercase tracking-[0.07em] text-brand-mid">
                  Interactive Block Diagram
                </span>
                <span className="text-[0.74rem] text-ink-muted">
                  Select a block to inspect subsystem &amp; linked part
                </span>
              </div>

              <svg
                viewBox="0 0 880 312"
                className="block h-auto w-full min-w-[580px]"
                role="img"
                aria-label={`${system.title} interactive system block diagram`}
              >
                <defs>
                  <marker
                    id="blkArrow"
                    markerWidth="8"
                    markerHeight="8"
                    refX="6"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L6,3 z" fill="#6483A8" />
                  </marker>
                  <pattern id="blkGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="0.9" fill="#CBD7E6" />
                  </pattern>
                </defs>

                <rect width="880" height="312" rx="12" fill="url(#blkGrid)" opacity="0.55" />

                {/* Edges with subtle animated signal-flow pulses */}
                {system.edges.map((edge, idx) => {
                  const mx = (edge.from[0] + edge.to[0]) / 2;
                  const my = (edge.from[1] + edge.to[1]) / 2;
                  return (
                    <g key={idx}>
                      <line
                        x1={edge.from[0]}
                        y1={edge.from[1]}
                        x2={edge.to[0]}
                        y2={edge.to[1]}
                        stroke="#6483A8"
                        strokeOpacity="0.45"
                        strokeWidth="1.8"
                        markerEnd="url(#blkArrow)"
                      />
                      <line
                        x1={edge.from[0]}
                        y1={edge.from[1]}
                        x2={edge.to[0]}
                        y2={edge.to[1]}
                        stroke="#C9A74A"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        className="animate-signal-flow"
                      />
                      {edge.label && (
                        <g>
                          <rect
                            x={mx - 18}
                            y={my - 9}
                            width="36"
                            height="16"
                            rx="4"
                            fill="#FFFFFF"
                            stroke="#D7E1ED"
                          />
                          <text
                            x={mx}
                            y={my + 2.5}
                            textAnchor="middle"
                            className="tabular-mono fill-[#3D5573] text-[9px] font-semibold"
                          >
                            {edge.label}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Clickable Blocks */}
                {system.blocks.map((blk) => {
                  const isActive = blk.id === activeBlockId;
                  const s = toneStyles(blk.tone, isActive);
                  return (
                    <g
                      key={blk.id}
                      className={`cursor-pointer transition-transform duration-200 hover:opacity-95 ${
                        isActive ? "animate-block-pulse" : ""
                      }`}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${blk.label}`}
                      onClick={() => setActiveBlockId(blk.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveBlockId(blk.id);
                        }
                      }}
                    >
                      <rect
                        x={blk.x}
                        y={blk.y}
                        width={blk.w}
                        height={blk.h}
                        rx="12"
                        fill={s.fill}
                        stroke={s.stroke}
                        strokeWidth={isActive ? 2.5 : 1.5}
                      />
                      <text
                        x={blk.x + blk.w / 2}
                        y={blk.y + blk.h / 2 - 4}
                        textAnchor="middle"
                        fill={s.title}
                        fontSize="12.5"
                        fontWeight="600"
                        fontFamily="Neue Montreal, Avenir Next, sans-serif"
                      >
                        {blk.label}
                      </text>
                      <text
                        x={blk.x + blk.w / 2}
                        y={blk.y + blk.h / 2 + 14}
                        textAnchor="middle"
                        fill={s.sub}
                        fontSize="10"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {blk.sub}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Subsystem Inspector */}
            <aside
              key={`${system.id}-${activeBlock.id}`}
              className="animate-panel-in rounded-2xl border border-line border-t-2 border-t-gold-dark bg-white p-6 lg:col-span-4"
            >
              <span className="tabular-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-gold-text">
                Selected Subsystem
              </span>
              <h3 className="m-0 mt-1 font-display text-[1.28rem] font-semibold text-navy">
                {activeBlock.label}
              </h3>
              <p className="tabular-mono m-0 mt-1 text-[0.76rem] font-medium text-brand-mid">
                {activeBlock.sub}
              </p>
              <p className="m-0 mt-3 text-[0.88rem] leading-[1.6] text-ink-secondary">
                {activeBlock.role}
              </p>

              {linkedPart ? (
                <div className="mt-5 rounded-xl border border-line bg-paper p-4">
                  <span className="tabular-mono block text-[0.7rem] font-semibold text-ink-muted">
                    Linked Reference Part
                  </span>
                  <strong className="mt-1 block font-display text-[1rem] text-navy">
                    {linkedPart.name}
                  </strong>
                  <span className="tabular-mono block text-[0.78rem] font-medium text-gold-text">
                    {linkedPart.partNumber}
                  </span>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={`/products/${encodeURIComponent(linkedPart.id)}`}
                      onClick={(e) => go(e, `/products/${encodeURIComponent(linkedPart.id)}`)}
                      className="btn-motion inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-1.5 text-[0.8rem] font-semibold text-white hover:bg-brand"
                    >
                      View Details <ArrowRightIcon size={12} className="arrow-nudge" />
                    </a>
                    <a
                      href={`/request-quote?part=${encodeURIComponent(linkedPart.id)}`}
                      onClick={(e) => go(e, `/request-quote?part=${encodeURIComponent(linkedPart.id)}`)}
                      className="btn-soft inline-flex items-center rounded-full border border-line-strong bg-white px-3.5 py-1.5 text-[0.8rem] font-semibold text-navy hover:border-brand hover:text-brand"
                    >
                      Draft Quote
                    </a>
                  </div>
                </div>
              ) : (
                <p className="mt-5 rounded-xl border border-dashed border-line-strong bg-paper p-4 text-[0.82rem] text-ink-muted">
                  External system input block. Select any blue, navy, or gold semiconductor block to
                  inspect a matching reference part.
                </p>
              )}
            </aside>
          </div>

          <p className="mb-0 mt-5 text-[0.78rem] text-ink-muted">
            Note: Block diagrams are conceptual reference architectures illustrating typical device
            placement — not production schematics or verified bill-of-materials designs.
          </p>
        </div>
      </section>
    </div>
  );
}
