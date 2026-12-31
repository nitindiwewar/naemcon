import React, { useState, useMemo } from "react";
import { VolumePricingChart } from "../components/ProductCharts.jsx";
import { getUnitPriceForQty, formatCurrency } from "../utils/pricing.js";
import { ArrowRightIcon } from "../components/Icons.jsx";

const TOOL_TABS = [
  { id: "power", label: "GaN / SiC Loss" },
  { id: "adc", label: "ADC Resolution" },
  { id: "rc", label: "RC & Divider" },
  { id: "cost", label: "Volume Cost" },
];

export function ToolsPage({ products, onNavigate }) {
  const [activeTool, setActiveTool] = useState("power");

  // 1. Power Loss state
  const [vds, setVds] = useState(400);
  const [idCurrent, setIdCurrent] = useState(20);
  const [rdsMohm, setRdsMohm] = useState(28);
  const [duty, setDuty] = useState(50);
  const [fswKhz, setFswKhz] = useState(200);
  const [trNs, setTrNs] = useState(12);
  const [rthJC, setRthJC] = useState(0.65);

  const powerStats = useMemo(() => {
    const rOhm = Math.max(0.001, rdsMohm / 1000);
    const d = Math.min(1, Math.max(0, duty / 100));
    const pCond = idCurrent * idCurrent * rOhm * d;
    const tSw = Math.max(1e-9, (trNs * 2) * 1e-9);
    const pSw = 0.5 * vds * idCurrent * tSw * (fswKhz * 1000);
    const pTotal = pCond + pSw;
    const pOut = Math.max(1, vds * idCurrent * d);
    const eff = (pOut / (pOut + pTotal)) * 100;
    const dT = pTotal * rthJC;
    return { pCond, pSw, pTotal, eff, dT, pOut };
  }, [vds, idCurrent, rdsMohm, duty, fswKhz, trNs, rthJC]);

  // 2. ADC state
  const [adcBits, setAdcBits] = useState(24);
  const [vref, setVref] = useState(2.5);
  const [noiseRmsUv, setNoiseRmsUv] = useState(1.2);

  const adcStats = useMemo(() => {
    const levels = Math.pow(2, adcBits);
    const lsbV = vref / levels;
    const idealSnr = 6.02 * adcBits + 1.76;
    const fsRms = vref / (2 * Math.sqrt(2));
    const noiseV = Math.max(1e-12, noiseRmsUv * 1e-6);
    const dynamicRange = 20 * Math.log10(fsRms / noiseV);
    const enob = Math.max(0, Math.min(adcBits, (dynamicRange - 1.76) / 6.02));
    return { levels, lsbUv: lsbV * 1e6, idealSnr, dynamicRange, enob };
  }, [adcBits, vref, noiseRmsUv]);

  // 3. RC Filter & Divider state
  const [resKohm, setResKohm] = useState(10);
  const [capNf, setCapNf] = useState(10);
  const [vin, setVin] = useState(12);
  const [rTopKohm, setRTopKohm] = useState(10);
  const [rBotKohm, setRBotKohm] = useState(3.3);

  const rcStats = useMemo(() => {
    const r = Math.max(1, resKohm * 1000);
    const c = Math.max(1e-12, capNf * 1e-9);
    const fc = 1 / (2 * Math.PI * r * c);
    const tauMs = r * c * 1000;
    const sumR = Math.max(0.01, rTopKohm + rBotKohm);
    const vout = vin * (rBotKohm / sumR);
    const ratio = (rBotKohm / sumR) * 100;
    const iMa = vin / sumR;
    return { fc, tauMs, vout, ratio, iMa };
  }, [resKohm, capNf, vin, rTopKohm, rBotKohm]);

  // Bode curve points (log10 f/fc from -2 to +2)
  const bodePts = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 32; i++) {
      const dec = -2 + (i / 32) * 4;
      const ratio = Math.pow(10, dec);
      const db = -10 * Math.log10(1 + ratio * ratio);
      const x = 48 + (i / 32) * 410;
      const y = 20 + Math.min(40, Math.abs(db)) * 3.1;
      pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  }, []);

  // 4. Cost Simulator state
  const [selectedPartId, setSelectedPartId] = useState(products[0]?.id || "");
  const [qty, setQty] = useState(250);
  const costPart = products.find((p) => p.id === selectedPartId) || products[0];
  const hasPricingTiers =
    Array.isArray(costPart?.pricingTiers) && costPart.pricingTiers.length > 0;
  const unitUsd = hasPricingTiers
    ? Number(getUnitPriceForQty(costPart, qty)?.unitPrice) || 0
    : 0;
  const baseUsd = hasPricingTiers
    ? Number(costPart.pricingTiers[0]?.unitPrice) || 0
    : 0;
  const savingsTotalUsd = hasPricingTiers ? Math.max(0, (baseUsd - unitUsd) * qty) : 0;

  const go = (e, path) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white pt-[68px]">
      <section className="border-b border-line bg-white py-8 md:py-11">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h1 className="m-0 font-display text-[clamp(2rem,4vw,2.9rem)] font-normal leading-[1.1] tracking-[-0.024em] text-navy">
            Engineering Tools
          </h1>
          <p className="m-0 mt-2.5 max-w-[52ch] text-[0.98rem] leading-[1.55] text-ink-secondary">
            Quick estimators for power loss, ADC, RC filters, and pricing.
          </p>

          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Calculator tools">
            {TOOL_TABS.map((t) => {
              const active = t.id === activeTool;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTool(t.id)}
                  className={`rounded-full px-4 py-2 text-[0.84rem] font-semibold transition-all ${
                    active
                      ? "bg-navy text-white shadow-[0_6px_18px_rgba(12,31,58,0.2)]"
                      : "border border-line bg-paper text-ink-secondary hover:border-brand hover:text-navy"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-paper py-8 md:py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* 1. Power Loss Estimator */}
          {activeTool === "power" && (
            <div className="animate-panel-in grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-line bg-white p-6 lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="m-0 font-display text-[1.35rem] font-semibold text-navy">
                    GaN / SiC Loss Estimator
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => { setVds(400); setIdCurrent(20); setRdsMohm(28); setDuty(50); setFswKhz(250); setTrNs(10); setRthJC(0.65); }}
                      className="rounded-full border border-[#CBD8EA] bg-[#EDF3FA] px-3 py-1 text-[0.72rem] font-semibold text-[#1749AD] hover:bg-[#1749AD] hover:text-white"
                    >
                      Preset: AX-G650
                    </button>
                    <button
                      type="button"
                      onClick={() => { setVds(800); setIdCurrent(45); setRdsMohm(16); setDuty(50); setFswKhz(80); setTrNs(24); setRthJC(0.32); }}
                      className="rounded-full border border-brand-border bg-brand-wash px-3 py-1 text-[0.72rem] font-semibold text-brand hover:bg-navy hover:text-white"
                    >
                      Preset: AX-S1200
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    ["Bus Voltage VDS (V)", vds, setVds, 12, 1200],
                    ["Drain Current ID (A)", idCurrent, setIdCurrent, 1, 150],
                    ["RDS(on) (mΩ)", rdsMohm, setRdsMohm, 2, 500],
                    ["Duty Cycle (%)", duty, setDuty, 5, 95],
                    ["Switching Freq (kHz)", fswKhz, setFswKhz, 10, 2000],
                    ["Rise/Fall Time (ns)", trNs, setTrNs, 2, 100],
                    ["Thermal RθJC (°C/W)", rthJC, setRthJC, 0.1, 5],
                  ].map(([label, val, setter, min, max]) => (
                    <label key={label} className="block text-[0.8rem] font-medium text-ink-secondary">
                      <span>{label}</span>
                      <input
                        type="number"
                        value={val}
                        min={min}
                        max={max}
                        step="any"
                        onChange={(e) => setter(Number(e.target.value) || 0)}
                        className="tabular-mono mt-1 w-full rounded-lg border border-line-strong bg-paper px-3 py-2 text-[0.9rem] font-medium text-navy outline-none focus:border-brand focus:bg-white"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-line border-t-2 border-t-gold-dark bg-white p-6 lg:col-span-5">
                <div>
                  <span className="tabular-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-gold-text">
                    Estimated Dissipation
                  </span>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-paper p-3.5">
                      <span className="block text-[0.72rem] text-ink-muted">Conduction Loss</span>
                      <strong className="tabular-mono text-[1.25rem] text-navy">
                        {powerStats.pCond.toFixed(2)} W
                      </strong>
                    </div>
                    <div className="rounded-xl bg-paper p-3.5">
                      <span className="block text-[0.72rem] text-ink-muted">Switching Loss</span>
                      <strong className="tabular-mono text-[1.25rem] text-navy">
                        {powerStats.pSw.toFixed(2)} W
                      </strong>
                    </div>
                    <div className="rounded-xl bg-brand-wash p-3.5">
                      <span className="block text-[0.72rem] text-brand">Total Loss</span>
                      <strong className="tabular-mono text-[1.25rem] text-navy">
                        {powerStats.pTotal.toFixed(2)} W
                      </strong>
                    </div>
                    <div className="rounded-xl bg-ok-wash p-3.5">
                      <span className="block text-[0.72rem] text-ok">Ideal Efficiency</span>
                      <strong className="tabular-mono text-[1.25rem] text-ok">
                        {powerStats.eff.toFixed(2)}%
                      </strong>
                    </div>
                  </div>

                  {/* Loss split visual bar */}
                  <div className="mt-5">
                    <div className="mb-1.5 flex justify-between text-[0.74rem] text-ink-muted">
                      <span>Conduction vs. Switching split</span>
                      <span className="tabular-mono">ΔTjc ≈ +{powerStats.dT.toFixed(1)}°C</span>
                    </div>
                    <div className="animate-bar-grow flex h-3.5 w-full overflow-hidden rounded-full bg-well">
                      <div
                        className="bg-brand transition-all duration-300"
                        style={{
                          width: `${powerStats.pTotal > 0 ? (powerStats.pCond / powerStats.pTotal) * 100 : 50}%`,
                        }}
                      />
                      <div
                        className="bg-gold-dark transition-all duration-300"
                        style={{
                          width: `${powerStats.pTotal > 0 ? (powerStats.pSw / powerStats.pTotal) * 100 : 50}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
                <p className="mb-0 mt-5 text-[0.74rem] text-ink-muted">
                  First-order hard-switching estimate ignoring reverse recovery, gate drive, and PCB
                  copper resistance.
                </p>
              </div>
            </div>
          )}

          {/* 2. ADC Resolution Calculator */}
          {activeTool === "adc" && (
            <div className="animate-panel-in grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-line bg-white p-6 lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="m-0 font-display text-[1.35rem] font-semibold text-navy">
                    ADC Resolution &amp; ENOB Calculator
                  </h2>
                  <button
                    type="button"
                    onClick={() => { setAdcBits(32); setVref(2.5); setNoiseRmsUv(0.22); }}
                    className="rounded-full border border-[#CBD8EA] bg-[#EDF3FA] px-3 py-1 text-[0.72rem] font-semibold text-[#1749AD] hover:bg-[#1749AD] hover:text-white"
                  >
                    Preset: AX-AD32 (132 dB)
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block text-[0.8rem] font-medium text-ink-secondary">
                    Resolution (Bits): <strong className="tabular-mono text-navy">{adcBits}-bit</strong>
                    <input
                      type="range"
                      min={8}
                      max={32}
                      value={adcBits}
                      onChange={(e) => setAdcBits(Number(e.target.value))}
                      className="mt-2 w-full accent-[#154C91]"
                    />
                  </label>
                  <label className="block text-[0.8rem] font-medium text-ink-secondary">
                    Reference Voltage VREF (V)
                    <input
                      type="number"
                      min={0.5}
                      max={10}
                      step="0.1"
                      value={vref}
                      onChange={(e) => setVref(Number(e.target.value) || 2.5)}
                      className="tabular-mono mt-1 w-full rounded-lg border border-line-strong bg-paper px-3 py-2 text-[0.9rem] font-medium text-navy outline-none focus:border-brand focus:bg-white"
                    />
                  </label>
                  <label className="block text-[0.8rem] font-medium text-ink-secondary sm:col-span-2">
                    RMS Input Noise (µVrms)
                    <input
                      type="number"
                      min={0.01}
                      max={5000}
                      step="0.05"
                      value={noiseRmsUv}
                      onChange={(e) => setNoiseRmsUv(Number(e.target.value) || 0.1)}
                      className="tabular-mono mt-1 w-full rounded-lg border border-line-strong bg-paper px-3 py-2 text-[0.9rem] font-medium text-navy outline-none focus:border-brand focus:bg-white"
                    />
                  </label>
                </div>
              </div>

              <div className="rounded-2xl border border-line border-t-2 border-t-gold-dark bg-white p-6 lg:col-span-5">
                <span className="tabular-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-gold-text">
                  Computed Parameters
                </span>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-paper p-3.5">
                    <span className="block text-[0.72rem] text-ink-muted">LSB Step Size</span>
                    <strong className="tabular-mono text-[1.1rem] text-navy">
                      {adcStats.lsbUv >= 1 ? `${adcStats.lsbUv.toFixed(2)} µV` : `${(adcStats.lsbUv * 1000).toFixed(3)} nV`}
                    </strong>
                  </div>
                  <div className="rounded-xl bg-paper p-3.5">
                    <span className="block text-[0.72rem] text-ink-muted">Ideal SNR</span>
                    <strong className="tabular-mono text-[1.1rem] text-navy">
                      {adcStats.idealSnr.toFixed(1)} dB
                    </strong>
                  </div>
                  <div className="rounded-xl bg-brand-wash p-3.5">
                    <span className="block text-[0.72rem] text-brand">Noise-Limited DR</span>
                    <strong className="tabular-mono text-[1.1rem] text-navy">
                      {adcStats.dynamicRange.toFixed(1)} dB
                    </strong>
                  </div>
                  <div className="rounded-xl bg-ok-wash p-3.5">
                    <span className="block text-[0.72rem] text-ok">Effective Bits (ENOB)</span>
                    <strong className="tabular-mono text-[1.1rem] text-ok">
                      {adcStats.enob.toFixed(2)} bits
                    </strong>
                  </div>
                </div>
                <p className="mb-0 mt-4 text-[0.76rem] text-ink-muted">
                  Total quantization codes:{" "}
                  <span className="tabular-mono font-medium text-navy">
                    {adcStats.levels.toLocaleString("en-US")}
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* 3. RC Filter & Voltage Divider */}
          {activeTool === "rc" && (
            <div className="animate-panel-in grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="rounded-2xl border border-line bg-white p-6">
                  <h2 className="m-0 mb-4 font-display text-[1.25rem] font-semibold text-navy">
                    First-Order RC Low-Pass Filter
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="text-[0.8rem] font-medium text-ink-secondary">
                      Resistor R (kΩ)
                      <input
                        type="number"
                        min={0.01}
                        step="any"
                        value={resKohm}
                        onChange={(e) => setResKohm(Number(e.target.value) || 1)}
                        className="tabular-mono mt-1 w-full rounded-lg border border-line-strong bg-paper px-3 py-2 text-[0.9rem] font-medium text-navy"
                      />
                    </label>
                    <label className="text-[0.8rem] font-medium text-ink-secondary">
                      Capacitor C (nF)
                      <input
                        type="number"
                        min={0.001}
                        step="any"
                        value={capNf}
                        onChange={(e) => setCapNf(Number(e.target.value) || 1)}
                        className="tabular-mono mt-1 w-full rounded-lg border border-line-strong bg-paper px-3 py-2 text-[0.9rem] font-medium text-navy"
                      />
                    </label>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-brand-wash p-3.5">
                      <span className="block text-[0.72rem] text-brand">Cutoff −3 dB (fc)</span>
                      <strong className="tabular-mono text-[1.15rem] text-navy">
                        {rcStats.fc >= 1000
                          ? `${(rcStats.fc / 1000).toFixed(2)} kHz`
                          : `${rcStats.fc.toFixed(1)} Hz`}
                      </strong>
                    </div>
                    <div className="rounded-xl bg-paper p-3.5">
                      <span className="block text-[0.72rem] text-ink-muted">Time Constant τ</span>
                      <strong className="tabular-mono text-[1.15rem] text-navy">
                        {rcStats.tauMs >= 1
                          ? `${rcStats.tauMs.toFixed(2)} ms`
                          : `${(rcStats.tauMs * 1000).toFixed(1)} µs`}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-line bg-white p-6">
                  <h2 className="m-0 mb-4 font-display text-[1.25rem] font-semibold text-navy">
                    Resistor Voltage Divider
                  </h2>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <label className="text-[0.78rem] font-medium text-ink-secondary">
                      Vin (V)
                      <input
                        type="number"
                        step="any"
                        value={vin}
                        onChange={(e) => setVin(Number(e.target.value) || 0)}
                        className="tabular-mono mt-1 w-full rounded-lg border border-line-strong bg-paper px-3 py-2 text-base text-navy sm:text-[0.88rem]"
                      />
                    </label>
                    <label className="text-[0.78rem] font-medium text-ink-secondary">
                      R1 Top (kΩ)
                      <input
                        type="number"
                        min={0.01}
                        step="any"
                        value={rTopKohm}
                        onChange={(e) => setRTopKohm(Number(e.target.value) || 1)}
                        className="tabular-mono mt-1 w-full rounded-lg border border-line-strong bg-paper px-3 py-2 text-base text-navy sm:text-[0.88rem]"
                      />
                    </label>
                    <label className="text-[0.78rem] font-medium text-ink-secondary">
                      R2 Bottom (kΩ)
                      <input
                        type="number"
                        min={0.01}
                        step="any"
                        value={rBotKohm}
                        onChange={(e) => setRBotKohm(Number(e.target.value) || 1)}
                        className="tabular-mono mt-1 w-full rounded-lg border border-line-strong bg-paper px-3 py-2 text-base text-navy sm:text-[0.88rem]"
                      />
                    </label>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 text-center min-[400px]:grid-cols-3">
                    <div className="rounded-xl bg-gold-wash p-3">
                      <span className="block text-[0.7rem] text-gold-text">Vout</span>
                      <strong className="tabular-mono text-[1.08rem] text-navy">
                        {rcStats.vout.toFixed(2)} V
                      </strong>
                    </div>
                    <div className="rounded-xl bg-paper p-3">
                      <span className="block text-[0.7rem] text-ink-muted">Ratio</span>
                      <strong className="tabular-mono text-[1.08rem] text-navy">
                        {rcStats.ratio.toFixed(1)}%
                      </strong>
                    </div>
                    <div className="rounded-xl bg-paper p-3">
                      <span className="block text-[0.7rem] text-ink-muted">Current</span>
                      <strong className="tabular-mono text-[1.08rem] text-navy">
                        {rcStats.iMa.toFixed(2)} mA
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-line border-t-2 border-t-gold-dark bg-white p-6 lg:col-span-6">
                <span className="tabular-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-gold-text">
                  Normalized Bode Response (−20 dB / decade)
                </span>
                <svg viewBox="0 0 480 185" className="mt-4 block h-auto w-full" role="img" aria-label="RC low-pass filter Bode magnitude curve">
                  {[0, -10, -20, -30, -40].map((db) => {
                    const y = 20 + Math.abs(db) * 3.1;
                    return (
                      <g key={db}>
                        <line x1="48" y1={y} x2="458" y2={y} stroke="#CBD7E6" strokeDasharray="3 4" />
                        <text x="40" y={y + 4} textAnchor="end" className="tabular-mono fill-[#5C6E85] text-[10px]">
                          {db}dB
                        </text>
                      </g>
                    );
                  })}
                  <line x1="253" y1="16" x2="253" y2="152" stroke="#C9A74A" strokeDasharray="4 3" strokeWidth="1.5" />
                  <path
                    d={bodePts}
                    fill="none"
                    stroke="#154C91"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    className="animate-chart-draw"
                  />
                  <circle cx="253" cy={20 + 3 * 3.1} r="5" fill="#C9A74A" stroke="#0C1F3A" strokeWidth="1.5" />
                  <text x="253" y="172" textAnchor="middle" className="tabular-mono fill-[#7D6016] text-[10.5px] font-semibold">
                    fc = {rcStats.fc >= 1000 ? `${(rcStats.fc / 1000).toFixed(2)} kHz` : `${rcStats.fc.toFixed(1)} Hz`}
                  </text>
                </svg>
                <p className="mb-0 mt-3 text-[0.78rem] text-ink-muted">
                  The gold vertical marker highlights the −3 dB corner frequency where output
                  amplitude reaches 70.7% of input.
                </p>
              </div>
            </div>
          )}

          {/* 4. Volume Cost Break Simulator */}
          {activeTool === "cost" && costPart && (
            <div className="animate-panel-in grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-5 rounded-2xl border border-line bg-white p-6 lg:col-span-5">
                <h2 className="m-0 font-display text-[1.35rem] font-semibold text-navy">
                  Volume Cost Break Simulator
                </h2>
                <label className="block text-[0.8rem] font-medium text-ink-secondary">
                  Select Component
                  <select
                    value={costPart.id}
                    onChange={(e) => setSelectedPartId(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line-strong bg-paper px-3 py-2 text-[0.88rem] font-medium text-navy"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.partNumber} — {p.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-[0.8rem] font-medium text-ink-secondary">
                  Build Quantity: <strong className="tabular-mono text-navy">{qty} units</strong>
                  <input
                    type="range"
                    min={1}
                    max={2000}
                    step={1}
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="mt-2 w-full accent-[#154C91]"
                  />
                  <input
                    type="number"
                    min={1}
                    max={100000}
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                    className="tabular-mono mt-2 w-full rounded-lg border border-line-strong bg-paper px-3 py-2 text-[0.9rem] font-medium text-navy"
                  />
                </label>

                {hasPricingTiers ? (
                  <>
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="rounded-xl bg-paper p-3.5">
                        <span className="block text-[0.72rem] text-ink-muted">Ref. Unit (USD)</span>
                        <strong className="tabular-mono text-[1.12rem] text-navy">
                          {formatCurrency(unitUsd)}
                        </strong>
                      </div>
                      <div className="rounded-xl bg-brand-wash p-3.5">
                        <span className="block text-[0.72rem] text-brand">Extended Total</span>
                        <strong className="tabular-mono text-[1.12rem] text-navy">
                          {formatCurrency(unitUsd * qty)}
                        </strong>
                      </div>
                    </div>
                    {savingsTotalUsd > 0 && (
                      <p className="m-0 rounded-xl bg-ok-wash px-3.5 py-2.5 text-[0.8rem] font-medium text-ok">
                        Volume break saves {formatCurrency(savingsTotalUsd)} compared to 1-unit
                        reference tier.
                      </p>
                    )}
                  </>
                ) : (
                  <p className="m-0 rounded-xl border border-line bg-paper px-3.5 py-3 text-[0.82rem] text-ink-secondary">
                    Reference pricing tiers are not published for this part. Submit your required
                    quantity via the RFQ Form for verified pricing.
                  </p>
                )}

                <a
                  href={`/request-quote?part=${encodeURIComponent(costPart.id)}`}
                  onClick={(e) => go(e, `/request-quote?part=${encodeURIComponent(costPart.id)}`)}
                  className="btn-motion inline-flex items-center gap-1.5 rounded-full bg-navy px-5 py-2 text-[0.84rem] font-semibold text-white hover:bg-brand"
                >
                  Draft Quote for {costPart.partNumber} <ArrowRightIcon size={13} className="arrow-nudge" />
                </a>
              </div>

              <div className="rounded-2xl border border-line border-t-2 border-t-gold-dark bg-white p-6 lg:col-span-7">
                {hasPricingTiers ? (
                  <VolumePricingChart tiers={costPart.pricingTiers} />
                ) : (
                  <div className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-line bg-paper p-6 text-center">
                    <p className="m-0 font-display text-[1.05rem] font-semibold text-navy">
                      Pricing on Request
                    </p>
                    <p className="m-0 mt-1.5 max-w-[38ch] text-[0.84rem] text-ink-secondary">
                      No indicative volume breaks are stored for{" "}
                      <span className="tabular-mono font-semibold text-navy">
                        {costPart.partNumber}
                      </span>
                      . Request a live quote using the RFQ Form.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
