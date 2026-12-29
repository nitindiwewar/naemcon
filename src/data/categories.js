/**
 * Complete Browse Categories taxonomy (18 primary categories) plus component
 * sub-categories organized under their matching parent groups.
 */
export const BROWSE_CATEGORIES = [
  { id: "circuit-protection", name: "Circuit Protection", iconKey: "shield", catalogCategory: "" },
  { id: "connectors", name: "Connectors", iconKey: "plug", catalogCategory: "" },
  {
    id: "discretes",
    name: "Discretes",
    iconKey: "pulse",
    catalogCategory: "",
    subcategories: [
      { id: "scr-triac-diac", name: "SCR, TRIAC & DIAC", catalogCategory: "" },
      { id: "power-transistor", name: "Power Transistor", catalogCategory: "" },
      { id: "small-signal-transistors", name: "Small Signal Transistors", catalogCategory: "" },
      { id: "rectifier-rf-transistors", name: "Rectifier & RF Transistors", catalogCategory: "" },
      { id: "mosfet", name: "MOSFET", catalogCategory: "power-gan" },
      { id: "zener-diode", name: "Zener Diode", catalogCategory: "" },
    ],
  },
  {
    id: "electromechanical",
    name: "Electromechanical",
    iconKey: "cog",
    catalogCategory: "",
    subcategories: [
      { id: "reed-switch", name: "Reed Switch", catalogCategory: "" },
    ],
  },
  { id: "embedded-solutions", name: "Embedded Solutions", iconKey: "cpu", catalogCategory: "mcu-soc" },
  { id: "enclosures", name: "Enclosures", iconKey: "box", catalogCategory: "" },
  { id: "industrial-automation", name: "Industrial Automation", iconKey: "sliders", catalogCategory: "" },
  { id: "microcontrollers", name: "Microcontrollers", iconKey: "chip", catalogCategory: "mcu-soc" },
  {
    id: "optoelectronics",
    name: "Optoelectronics",
    iconKey: "bolt",
    catalogCategory: "rf-photonics",
    subcategories: [
      { id: "opto-devices", name: "Opto Devices", catalogCategory: "rf-photonics" },
    ],
  },
  { id: "passive-components", name: "Passive Components", iconKey: "layers", catalogCategory: "" },
  {
    id: "power",
    name: "Power",
    iconKey: "power",
    catalogCategory: "power-gan",
    subcategories: [
      { id: "voltage-regulator-ic", name: "Voltage Regulator IC", catalogCategory: "power-gan" },
      { id: "igbt-module-rf-ultra-fast", name: "IGBT, Module, RF & Ultra Fast", catalogCategory: "" },
    ],
  },
  { id: "rf-wireless", name: "RF Wireless", iconKey: "wave", catalogCategory: "rf-photonics" },
  {
    id: "semiconductors",
    name: "Semiconductors",
    iconKey: "chip",
    catalogCategory: "all",
    subcategories: [
      { id: "sram-eprom", name: "SRAM & EPROM", catalogCategory: "" },
      { id: "telecom-ic", name: "Telecom IC", catalogCategory: "" },
      { id: "cmos-standard-circuit", name: "CMOS Standard Circuit", catalogCategory: "" },
      { id: "linear-ic", name: "Linear IC", catalogCategory: "analog-adc" },
      { id: "integrated-circuits", name: "Integrated Circuits", catalogCategory: "all" },
      { id: "smd-ics-transistors-cap", name: "SMD ICs / Transistors / Capacitors", catalogCategory: "" },
    ],
  },
  { id: "sensors", name: "Sensors", iconKey: "sensor", catalogCategory: "sensors-mems" },
  { id: "test-measurement", name: "Test & Measurement", iconKey: "sliders", catalogCategory: "analog-adc" },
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
  const params = new URLSearchParams();
  if (sub.catalogCategory && sub.catalogCategory !== "all") {
    params.set("category", sub.catalogCategory);
  } else if (cat?.id && sub.catalogCategory !== "all") {
    params.set("family", cat.id);
  }
  params.set("sub", sub.id);
  return `/products?${params.toString()}`;
}
