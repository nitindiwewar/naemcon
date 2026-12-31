import React, { useState } from "react";
import { formatCurrency } from "../utils/pricing.js";

/**
 * Parse strings like "-40°C to +150°C" or "0°C to +85°C (case)" into numeric bounds.
 */
export function parseTempRange(specs) {
  const safeSpecs = specs && typeof specs === "object" ? specs : {};
  const raw =
    safeSpecs["Operating Temp"] ||
    safeSpecs["Junction Temp"] ||
    safeSpecs["Temperature Range"] ||
    "";
  const match = raw.match(/(-?\d+)\s*°?\s*C?\s*(?:to|–|-)\s*\+?(-?\d+)\s*°?\s*C/i);
  if (!match) return null;
  return { min: Number(match[1]), max: Number(match[2]), raw };
}

export function TemperatureRangeBar({ specs }) {
  const range = parseTempRange(specs);
  if (!range) return null;

  const SCALE_MIN = -60;
  const SCALE_MAX = 185;
  const span = SCALE_MAX - SCALE_MIN;
  const leftPct = Math.max(0, Math.min(100, ((range.min - SCALE_MIN) / span) * 100));
  const rightPct = Math.max(leftPct + 2, Math.min(100, ((range.max - SCALE_MIN) / span) * 100));
  const widthPct = rightPct - leftPct;

  const ticks = [-55, 0, 85, 125, 175];

  return (
    <div className="rounded-xl border border-line bg-paper p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="tabular-mono block text-[0.68rem] font-semibold uppercase tracking-[0.07em] text-ink-muted">
            Thermal Operating Envelope
          </span>
          <strong className="tabular-mono text-[0.95rem] font-semibold text-navy">
            {range.min}°C to +{range.max}°C
          </strong>
        </div>
        <span className="tabular-mono rounded-full border border-gold-border bg-gold-wash px-2.5 py-0.5 text-[0.68rem] font-medium text-gold-text">
          Span: {range.max - range.min}°C
        </span>
      </div>

      {/* Track */}
      <div className="relative h-4 w-full overflow-hidden rounded-full bg-well">
        <div
          className="animate-bar-grow absolute inset-y-0 rounded-full bg-gradient-to-r from-brand via-brand-mid to-gold-dark transition-all duration-500"
          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
        />
        {ticks.map((t) => {
          const pct = ((t - SCALE_MIN) / span) * 100;
          return (
            <span
              key={t}
              aria-hidden="true"
              className="absolute inset-y-0 w-[1px] bg-white/55"
              style={{ left: `${pct}%` }}
            />
          );
        })}
      </div>

      <div className="relative mt-2 h-4 text-[0.68rem] text-ink-muted">
        {ticks.map((t) => {
          const pct = ((t - SCALE_MIN) / span) * 100;
          return (
            <span
              key={t}
              className="tabular-mono absolute -translate-x-1/2 whitespace-nowrap"
              style={{ left: `${pct}%` }}
            >
              {t > 0 ? `+${t}°` : `${t}°`}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function VolumePricingChart({ tiers }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  if (!tiers || tiers.length === 0) return null;

  const W = 520;
  const H = 200;
  const PAD = { top: 24, right: 24, bottom: 38, left: 66 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const prices = tiers.map((t) => t.unitPrice);
  const maxP = Math.max(...prices) * 1.1;
  const minP = Math.max(0, Math.min(...prices) * 0.85);
  const pSpan = Math.max(0.01, maxP - minP);

  const pts = tiers.map((t, i) => {
    const x =
      tiers.length === 1
        ? PAD.left + innerW / 2
        : PAD.left + (i / (tiers.length - 1)) * innerW;
    const y = PAD.top + innerH - ((t.unitPrice - minP) / pSpan) * innerH;
    return { ...t, x, y, idx: i };
  });

  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${PAD.top + innerH} L${pts[0].x.toFixed(1)},${PAD.top + innerH} Z`;
  const active = hoverIdx !== null ? pts[hoverIdx] : pts[pts.length - 1];
  const savingsPct =
    tiers[0].unitPrice > 0
      ? Math.round(((tiers[0].unitPrice - tiers[tiers.length - 1].unitPrice) / tiers[0].unitPrice) * 100)
      : 0;

  return (
    <div className="rounded-xl border border-line bg-paper p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="tabular-mono block text-[0.68rem] font-semibold uppercase tracking-[0.07em] text-ink-muted">
            Indicative Unit Price Curve (USD)
          </span>
          <strong className="tabular-mono text-[0.98rem] font-semibold text-navy">
            {active.minQty}+ units: {formatCurrency(active.unitPrice)} / ea
          </strong>
        </div>
        {savingsPct > 0 && (
          <span className="tabular-mono rounded-full bg-ok-wash px-2.5 py-0.5 text-[0.7rem] font-semibold text-ok">
            Up to −{savingsPct}% at volume
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Volume pricing curve showing indicative unit price across quantity breaks"
      >
        <defs>
          <linearGradient id="priceAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#154C91" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#154C91" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {[0, 0.5, 1].map((frac) => {
          const y = PAD.top + innerH - frac * innerH;
          const val = minP + frac * pSpan;
          return (
            <g key={frac}>
              <line
                x1={PAD.left}
                y1={y}
                x2={W - PAD.right}
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.12"
                strokeDasharray="3 4"
              />
              <text
                x={PAD.left - 8}
                y={y + 4}
                textAnchor="end"
                className="tabular-mono fill-[#5C6E85] text-[10px]"
              >
                {formatCurrency(val)}
              </text>
            </g>
          );
        })}

        {/* Area & Line */}
        <path d={areaPath} fill="url(#priceAreaGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="#154C91"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-chart-draw"
        />

        {/* Points */}
        {pts.map((pt) => {
          const isSelected = active.idx === pt.idx;
          return (
            <g
              key={pt.minQty}
              className="cursor-pointer"
              onMouseEnter={() => setHoverIdx(pt.idx)}
              onMouseLeave={() => setHoverIdx(null)}
              onClick={() => setHoverIdx(pt.idx)}
            >
              <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isSelected ? 6 : 4.5}
                fill={isSelected ? "#C9A74A" : "#FFFFFF"}
                stroke="#154C91"
                strokeWidth="2"
              />
              <text
                x={pt.x}
                y={H - 12}
                textAnchor="middle"
                className="tabular-mono fill-[#5C6E85] text-[10.5px] font-medium"
              >
                {pt.minQty}+
              </text>
            </g>
          );
        })}
      </svg>
      <p className="m-0 mt-1 text-[0.72rem] text-ink-muted">
        Indicative reference breaks converted for display only; not a live quotation.
      </p>
    </div>
  );
}
