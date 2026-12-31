/**
 * Complete Browse Categories taxonomy (18 primary categories) plus component
 * sub-categories mapped to the real Master Catalog categories in Supabase.
 */
export const BROWSE_CATEGORIES = [
  { id: "circuit-protection", name: "Circuit Protection", iconKey: "shield", catalogCategory: "Circuit Protection" },
  { id: "connectors", name: "Connectors", iconKey: "plug", catalogCategory: "" },
  {
    id: "discretes",
    name: "Discretes",
    iconKey: "pulse",
    catalogCategory: "Discrete Semis",
    subcategories: [
      { id: "scr-triac-diac", name: "SCR, TRIAC & DIAC", catalogCategory: "Optoelectronics" },
      { id: "power-transistor", name: "Power Transistor", catalogCategory: "Discrete Semis" },
      { id: "small-signal-transistors", name: "Small Signal Transistors", catalogCategory: "Discrete Semis" },
      { id: "rectifier-rf-transistors", name: "Rectifier & RF Transistors", catalogCategory: "Discrete Semis" },
      { id: "mosfet", name: "MOSFET", catalogCategory: "Discrete Semis" },
      { id: "zener-diode", name: "Zener Diode", catalogCategory: "Circuit Protection" },
    ],
  },
  {
    id: "electromechanical",
    name: "Electromechanical",
    iconKey: "cog",
    catalogCategory: "Electromechanical",
    subcategories: [
      { id: "reed-switch", name: "Signal & Solid-State Relays", catalogCategory: "Electromechanical" },
    ],
  },
  { id: "embedded-solutions", name: "Embedded Solutions", iconKey: "cpu", catalogCategory: "Microprocessors" },
  { id: "enclosures", name: "Enclosures", iconKey: "box", catalogCategory: "" },
  { id: "industrial-automation", name: "Industrial Automation", iconKey: "sliders", catalogCategory: "Industrial Control" },
  { id: "microcontrollers", name: "Microcontrollers", iconKey: "chip", catalogCategory: "Microcontrollers" },
  {
    id: "optoelectronics",
    name: "Optoelectronics",
    iconKey: "bolt",
    catalogCategory: "Optoelectronics",
    subcategories: [
      { id: "opto-devices", name: "Opto Devices", catalogCategory: "Optoelectronics" },
    ],
  },
  { id: "passive-components", name: "Passive Components", iconKey: "layers", catalogCategory: "Passive Components" },
  {
    id: "power",
    name: "Power",
    iconKey: "power",
    catalogCategory: "Power Management",
    subcategories: [
      { id: "voltage-regulator-ic", name: "Voltage Regulator IC", catalogCategory: "Power Management" },
      { id: "igbt-module-rf-ultra-fast", name: "IGBT, Module, RF & Ultra Fast", catalogCategory: "Discrete Semis" },
    ],
  },
  { id: "rf-wireless", name: "RF Wireless", iconKey: "wave", catalogCategory: "RF & Wireless" },
  {
    id: "semiconductors",
    name: "Semiconductors",
    iconKey: "chip",
    catalogCategory: "all",
    subcategories: [
      { id: "sram-eprom", name: "SRAM & EPROM", catalogCategory: "Memory ICs" },
      { id: "telecom-ic", name: "Telecom IC", catalogCategory: "Communication ICs" },
      { id: "cmos-standard-circuit", name: "CMOS Standard Circuit", catalogCategory: "Logic ICs" },
      { id: "linear-ic", name: "Linear IC", catalogCategory: "Analog ICs" },
      { id: "integrated-circuits", name: "Integrated Circuits", catalogCategory: "Integrated Circuits" },
      { id: "smd-ics-transistors-cap", name: "Programmable Logic (CPLD / FPGA)", catalogCategory: "Programmable Logic" },
    ],
  },
  { id: "sensors", name: "Sensors", iconKey: "sensor", catalogCategory: "" },
  { id: "test-measurement", name: "Test & Measurement", iconKey: "sliders", catalogCategory: "Data Converters" },
  { id: "thermal-management", name: "Thermal Management", iconKey: "thermal", catalogCategory: "" },
  { id: "tools-supplies", name: "Tools & Supplies", iconKey: "wrench", catalogCategory: "" },
  { id: "wire-cable", name: "Wire & Cable", iconKey: "plug", catalogCategory: "" },
];

export const ALL_SUBCATEGORIES = BROWSE_CATEGORIES.flatMap((cat) =>
  (cat.subcategories || []).map((sub) => ({
    ...sub,
    parentId: cat.id,
    parentName: cat.name,
  }))
);

export function findSubcategoryById(subId) {
  if (!subId) return null;
  return ALL_SUBCATEGORIES.find((s) => s.id === subId) || null;
}

export function buildCategoryHref(cat) {
  if (!cat) return "/products";
  if (cat.catalogCategory === "all") return "/products";
  if (cat.catalogCategory) {
    return `/products?category=${encodeURIComponent(cat.catalogCategory)}`;
  }
  return `/products?family=${encodeURIComponent(cat.id)}`;
}

export function buildSubcategoryHref(cat, sub) {
  if (!sub) return buildCategoryHref(cat);
  if (sub.catalogCategory === "all") return "/products";
  if (sub.catalogCategory) {
    return `/products?category=${encodeURIComponent(sub.catalogCategory)}`;
  }
  const params = new URLSearchParams();
  if (cat?.id) params.set("family", cat.id);
  params.set("sub", sub.id);
  return `/products?${params.toString()}`;
}
