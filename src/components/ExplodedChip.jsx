import React, { useMemo } from "react";

const LAYERS = [
  {
    id: "bga",
    code: "01",
    name: "BGA Solder Grid",
    sub: "512-ball I/O array",
    baseZ: 0,
    spreadZ: -116,
  },
  {
    id: "substrate",
    code: "02",
    name: "ABF Substrate",
    sub: "Multi-layer organic core",
    baseZ: 4,
    spreadZ: -56,
  },
  {
    id: "rdl",
    code: "03",
    name: "RDL & Interconnect",
    sub: "Copper fan-out & µ-bumps",
    baseZ: 8,
    spreadZ: 6,
  },
  {
    id: "die",
    code: "04",
    name: "Silicon Die",
    sub: "5 nm compute & SRAM",
    baseZ: 12,
    spreadZ: 72,
  },
  {
    id: "lid",
    code: "05",
    name: "Heat Spreader",
    sub: "Anodized IHS cap",
    baseZ: 16,
    spreadZ: 146,
  },
];

function BgaGridSvg() {
  const dots = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const isEdge = r === 0 || r === 8 || c === 0 || c === 8;
      const isCenter = r >= 3 && r <= 5 && c >= 3 && c <= 5;
      dots.push({
        key: `${r}-${c}`,
        x: 24 + c * 21.5,
        y: 24 + r * 21.5,
        gold: isCenter || (isEdge && (r + c) % 2 === 0),
      });
    }
  }
  return (
    <svg viewBox="0 0 220 220" className="block h-full w-full" aria-hidden="true">
      <rect x="6" y="6" width="208" height="208" rx="14" fill="#102442" stroke="#1649B8" strokeWidth="1.5" />
      <rect x="14" y="14" width="192" height="192" rx="10" fill="none" stroke="#1649B8" strokeOpacity="0.45" strokeWidth="1" />
      {dots.map((d) => (
        <g key={d.key}>
          <circle cx={d.x + 0.8} cy={d.y + 1.4} r="5.2" fill="#081426" fillOpacity="0.6" />
          <circle
            cx={d.x}
            cy={d.y}
            r="4.8"
            fill={d.gold ? "#C4AA78" : "#F1F5FA"}
            stroke={d.gold ? "#8C7344" : "#8FA3BD"}
            strokeWidth="0.9"
          />
          <circle cx={d.x - 1.4} cy={d.y - 1.4} r="1.4" fill="#FFFFFF" fillOpacity="0.85" />
        </g>
      ))}
    </svg>
  );
}

function SubstrateSvg() {
  const pads = [];
  for (let i = 0; i < 8; i++) {
    pads.push(28 + i * 23);
  }
  return (
    <svg viewBox="0 0 220 220" className="block h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="subGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1649B8" />
          <stop offset="65%" stopColor="#102442" />
          <stop offset="100%" stopColor="#0C1C35" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="212" height="212" rx="14" fill="url(#subGrad)" stroke="#C4AA78" strokeWidth="1.5" />
      {pads.map((p, i) => (
        <React.Fragment key={i}>
          <rect x={p - 3} y="10" width="6" height="14" rx="1" fill="#C4AA78" />
          <rect x={p - 3} y="196" width="6" height="14" rx="1" fill="#C4AA78" />
          <rect x="10" y={p - 3} width="14" height="6" rx="1" fill="#C4AA78" />
          <rect x="196" y={p - 3} width="14" height="6" rx="1" fill="#C4AA78" />
        </React.Fragment>
      ))}
      <g fill="none" stroke="#F1F5FA" strokeOpacity="0.45" strokeWidth="1.2">
        <path d="M24 52 H56 L72 68 H148 L164 52 H196" />
        <path d="M24 168 H56 L72 152 H148 L164 168 H196" />
        <path d="M52 24 V56 L68 72 V148 L52 164 V196" />
        <path d="M168 24 V56 L152 72 V148 L168 164 V196" />
      </g>
      <rect x="52" y="52" width="116" height="116" rx="6" fill="#102442" stroke="#F1F5FA" strokeOpacity="0.55" strokeWidth="1.2" />
      <rect x="64" y="64" width="92" height="92" rx="4" fill="#0D1F3A" stroke="#C4AA78" strokeOpacity="0.55" strokeDasharray="3 3" strokeWidth="1" />
      <circle cx="30" cy="30" r="3" fill="#C4AA78" />
      <circle cx="190" cy="30" r="2.2" fill="#F1F5FA" />
      <circle cx="30" cy="190" r="2.2" fill="#F1F5FA" />
      <circle cx="190" cy="190" r="2.2" fill="#F1F5FA" />
    </svg>
  );
}

function RdlSvg() {
  const traces = [];
  for (let i = 0; i < 6; i++) {
    traces.push(62 + i * 19);
  }
  return (
    <svg viewBox="0 0 220 220" className="block h-full w-full" aria-hidden="true">
      <rect x="14" y="14" width="192" height="192" rx="12" fill="#F1F5FA" fillOpacity="0.72" stroke="#1649B8" strokeWidth="1.4" />
      <g fill="none" stroke="#1649B8" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.75">
        {traces.map((t, idx) => (
          <React.Fragment key={idx}>
            <path d={`M ${t} 26 L ${t} 52 L ${80 + idx * 12} 68`} />
            <path d={`M ${t} 194 L ${t} 168 L ${80 + idx * 12} 152`} />
            <path d={`M 26 ${t} L 52 ${t} L 68 ${80 + idx * 12}`} />
            <path d={`M 194 ${t} L 168 ${t} L 152 ${80 + idx * 12}`} />
          </React.Fragment>
        ))}
      </g>
      <rect x="64" y="64" width="92" height="92" rx="5" fill="#FFFFFF" fillOpacity="0.78" stroke="#C4AA78" strokeWidth="1.6" />
      <g fill="#C4AA78">
        {[74, 92, 110, 128, 146].map((p) => (
          <React.Fragment key={p}>
            <circle cx={p} cy="72" r="2.2" />
            <circle cx={p} cy="148" r="2.2" />
            <circle cx="72" cy={p} r="2.2" />
            <circle cx="148" cy={p} r="2.2" />
          </React.Fragment>
        ))}
      </g>
    </svg>
  );
}

function SiliconDieSvg() {
  return (
    <svg viewBox="0 0 220 220" className="block h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dieBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1649B8" />
          <stop offset="55%" stopColor="#102442" />
          <stop offset="100%" stopColor="#0C1C35" />
        </linearGradient>
      </defs>
      <rect x="34" y="34" width="152" height="152" rx="6" fill="url(#dieBg)" stroke="#F1F5FA" strokeWidth="1.8" />
      <rect x="44" y="44" width="60" height="54" rx="2.5" fill="#1649B8" fillOpacity="0.7" stroke="#F1F5FA" strokeOpacity="0.7" strokeWidth="0.9" />
      {[0, 1].map((r) =>
        [0, 1].map((c) => (
          <rect
            key={`core-${r}-${c}`}
            x={49 + c * 26}
            y={49 + r * 23}
            width="23"
            height="20"
            rx="1.5"
            fill="#102442"
            stroke="#F1F5FA"
            strokeOpacity="0.45"
            strokeWidth="0.7"
          />
        ))
      )}
      <rect x="110" y="44" width="66" height="54" rx="2.5" fill="#102442" stroke="#C4AA78" strokeWidth="1" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={`sram-${i}`} x={115 + i * 14.5} y="49" width="12" height="44" rx="1" fill="#1649B8" fillOpacity="0.35" stroke="#C4AA78" strokeOpacity="0.75" strokeWidth="0.65" />
      ))}
      <rect x="44" y="106" width="84" height="52" rx="2.5" fill="#1649B8" fillOpacity="0.45" stroke="#C4AA78" strokeWidth="1" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect
            key={`npu-${r}-${c}`}
            x={49 + c * 15.2}
            y={111 + r * 14.5}
            width="12.5"
            height="11.5"
            rx="1"
            fill={(r + c) % 3 === 0 ? "#C4AA78" : "#102442"}
            fillOpacity={(r + c) % 3 === 0 ? "0.7" : "0.9"}
            stroke="#F1F5FA"
            strokeOpacity="0.4"
            strokeWidth="0.55"
          />
        ))
      )}
      <rect x="134" y="106" width="42" height="52" rx="2.5" fill="#102442" stroke="#F1F5FA" strokeOpacity="0.55" strokeWidth="0.9" />
      {[0, 1, 2].map((i) => (
        <rect key={`phy-${i}`} x="139" y={112 + i * 14} width="32" height="10" rx="1" fill="#1649B8" fillOpacity="0.45" stroke="#F1F5FA" strokeOpacity="0.4" strokeWidth="0.6" />
      ))}
      <rect x="44" y="164" width="132" height="12" rx="1.5" fill="#0B1930" stroke="#C4AA78" strokeWidth="0.85" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={`io-${i}`} x={50 + i * 15.5} y="167.5" width="9" height="5" rx="0.8" fill="#C4AA78" />
      ))}
    </svg>
  );
}

function HeatSpreaderSvg() {
  return (
    <svg viewBox="0 0 220 220" className="block h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="lidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1649B8" />
          <stop offset="55%" stopColor="#102442" />
          <stop offset="100%" stopColor="#0C1C35" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="208" height="208" rx="16" fill="url(#lidGrad)" stroke="#C4AA78" strokeWidth="2" />
      <rect x="20" y="20" width="180" height="180" rx="10" fill="none" stroke="#F1F5FA" strokeOpacity="0.28" strokeWidth="1" />
      <rect x="26" y="26" width="168" height="168" rx="8" fill="none" stroke="#C4AA78" strokeOpacity="0.55" strokeWidth="0.9" />
      <polygon points="36,36 52,36 36,52" fill="#C4AA78" />
      <text
        x="110"
        y="98"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Neue Montreal, Avenir Next, Arial, sans-serif"
        fontSize="18"
        fontWeight="400"
        letterSpacing="3.8"
      >
        NAEMCON
      </text>
      <line x1="66" y1="110" x2="154" y2="110" stroke="#C4AA78" strokeWidth="1.2" />
      <text
        x="110"
        y="130"
        textAnchor="middle"
        fill="#F1F5FA"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="10.5"
        fontWeight="500"
        letterSpacing="1.6"
      >
        FC-BGA-512
      </text>
      <text
        x="110"
        y="147"
        textAnchor="middle"
        fill="#C4AA78"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="8.8"
        letterSpacing="1.3"
      >
        5 nm · 0.85 V · REV 2.4
      </text>
    </svg>
  );
}

const LAYER_ART = {
  bga: BgaGridSvg,
  substrate: SubstrateSvg,
  rdl: RdlSvg,
  die: SiliconDieSvg,
  lid: HeatSpreaderSvg,
};

export function ExplodedChip({ progress = 0, onTogglePreview, isManualOpen, animateTransition = false }) {
  const clamped = Math.max(0, Math.min(1, progress));
  const pct = Math.round(clamped * 100);

  const rotX = 56 - clamped * 6;
  const rotZ = -38 + clamped * 6;

  const labelOpacity = useMemo(() => {
    if (clamped < 0.24) return 0;
    return Math.min(1, (clamped - 0.24) / 0.32);
  }, [clamped]);

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* Main 3D isometric stage */}
      <div className="relative flex h-[300px] w-full max-w-[580px] items-center justify-center sm:h-[370px] sm:justify-start sm:pl-4 lg:h-[420px] lg:pl-6">
        {/* Soft ambient gold & obsidian glow beneath the chip on black stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[70%] h-[110px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:left-[35%] sm:h-[130px] sm:w-[270px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(196,170,120,0.16) 52%, transparent 78%)",
            filter: "blur(12px)",
            transform: `translate(-50%, -50%) scale(${(1.06 - clamped * 0.16).toFixed(3)})`,
            opacity: (0.9 - clamped * 0.35).toFixed(3),
          }}
        />

        {/* Isometric 3D stack */}
        <div
          className="relative h-[182px] w-[182px] sm:h-[214px] sm:w-[214px] lg:h-[228px] lg:w-[228px]"
          style={{ perspective: "1100px" }}
        >
          <div
            className="relative h-full w-full will-change-transform"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
              transition: animateTransition ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)" : "none",
            }}
          >
            {LAYERS.map((layer, idx) => {
              const Art = LAYER_ART[layer.id];
              const z = layer.baseZ + (layer.spreadZ - layer.baseZ) * clamped;
              const isLid = layer.id === "lid";
              const isBottom = layer.id === "bga";

              const shadowDepth = isBottom
                ? "0 18px 34px rgba(16,36,66,0.28)"
                : `0 ${Math.round(3 + clamped * 10)}px ${Math.round(8 + clamped * 16)}px rgba(16,36,66,${(0.14 + idx * 0.03).toFixed(2)})`;

              return (
                <div
                  key={layer.id}
                  data-layer={layer.id}
                  className="pointer-events-none absolute inset-0 rounded-[14px] will-change-transform"
                  style={{
                    transform: `translate3d(0, 0, ${z.toFixed(1)}px)`,
                    boxShadow: shadowDepth,
                    opacity: isLid && clamped > 0.92 ? 0.96 : 1,
                    transition: animateTransition ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)" : "none",
                  }}
                >
                  <Art />
                </div>
              );
            })}
          </div>
        </div>

        {/* Crisp black & champagne-gold right-side callout legend card */}
        <ul
          aria-hidden={labelOpacity < 0.2}
          className="pointer-events-none absolute right-2 top-1/2 m-0 hidden w-[184px] -translate-y-1/2 list-none flex-col gap-3 rounded-xl border border-[#C4AA78]/40 bg-[#0d1016]/95 p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-opacity duration-200 sm:flex lg:right-0"
          style={{ opacity: labelOpacity }}
        >
          {[...LAYERS].reverse().map((layer) => (
            <li key={layer.id} className="flex items-start gap-2 text-left">
              <span className="mt-1.5 h-[1.5px] w-3.5 shrink-0 bg-[#C4AA78]" aria-hidden="true" />
              <div className="min-w-0 leading-tight">
                <span className="tabular-mono block text-[0.65rem] font-semibold text-[#C4AA78]">
                  {layer.code} · {layer.name}
                </span>
                <span className="block truncate text-[0.64rem] text-[#d4dce6]">
                  {layer.sub}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Compact layer readout & accessible manual toggle */}
      <div className="mt-1 flex flex-wrap items-center justify-center gap-3 text-[0.74rem]">
        <div className="flex items-center gap-2 text-[#e2e8f0]">
          <span className="tabular-mono font-medium">
            {pct < 12 ? "Assembled" : pct > 88 ? "Opened" : "Opening"} · {pct}%
          </span>
          <span className="block h-[3px] w-16 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
            <span
              className="block h-full origin-left bg-[#C4AA78] transition-transform duration-150"
              style={{ transform: `scaleX(${clamped.toFixed(3)})` }}
            />
          </span>
        </div>

        {onTogglePreview && (
          <button
            type="button"
            onClick={onTogglePreview}
            className="rounded-full border border-[#C4AA78]/45 bg-[#0e1117]/80 px-3.5 py-1 text-[0.72rem] font-medium text-white transition-colors hover:border-[#C4AA78] hover:bg-[#C4AA78]/15"
            aria-pressed={isManualOpen}
          >
            {isManualOpen ? "Close Layers" : "Open Layers"}
          </button>
        )}
      </div>

      {/* Mobile compact layer list when expanded */}
      {clamped > 0.35 && (
        <div className="mt-3 flex flex-wrap justify-center gap-1.5 sm:hidden" aria-hidden="true">
          {[...LAYERS].reverse().map((layer) => (
            <span
              key={layer.id}
              className="tabular-mono rounded border border-[#C4AA78]/35 bg-[#0d1016]/95 px-2 py-0.5 text-[0.62rem] font-medium text-[#f1f5fa] shadow-sm"
            >
              {layer.code} {layer.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
