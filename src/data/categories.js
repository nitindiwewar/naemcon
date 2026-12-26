/**
 * Complete Browse Categories taxonomy (18 required categories) mapped to
 * existing product catalog IDs where matching products exist.
 */
export const BROWSE_CATEGORIES = [
  { id: "circuit-protection", name: "Circuit Protection", iconKey: "shield", catalogCategory: "" },
  { id: "connectors", name: "Connectors", iconKey: "plug", catalogCategory: "" },
  { id: "discretes", name: "Discretes", iconKey: "pulse", catalogCategory: "" },
  { id: "electromechanical", name: "Electromechanical", iconKey: "cog", catalogCategory: "" },
  { id: "embedded-solutions", name: "Embedded Solutions", iconKey: "cpu", catalogCategory: "mcu-soc" },
  { id: "enclosures", name: "Enclosures", iconKey: "box", catalogCategory: "" },
  { id: "industrial-automation", name: "Industrial Automation", iconKey: "sliders", catalogCategory: "" },
  { id: "microcontrollers", name: "Microcontrollers", iconKey: "chip", catalogCategory: "mcu-soc" },
  { id: "optoelectronics", name: "Optoelectronics", iconKey: "bolt", catalogCategory: "rf-photonics" },
  { id: "passive-components", name: "Passive Components", iconKey: "layers", catalogCategory: "" },
  { id: "power", name: "Power", iconKey: "power", catalogCategory: "power-gan" },
  { id: "rf-wireless", name: "RF Wireless", iconKey: "wave", catalogCategory: "rf-photonics" },
  { id: "semiconductors", name: "Semiconductors", iconKey: "chip", catalogCategory: "all" },
  { id: "sensors", name: "Sensors", iconKey: "sensor", catalogCategory: "sensors-mems" },
  { id: "test-measurement", name: "Test & Measurement", iconKey: "sliders", catalogCategory: "analog-adc" },
  { id: "thermal-management", name: "Thermal Management", iconKey: "thermal", catalogCategory: "" },
  { id: "tools-supplies", name: "Tools & Supplies", iconKey: "wrench", catalogCategory: "" },
  { id: "wire-cable", name: "Wire & Cable", iconKey: "plug", catalogCategory: "" },
];

export function buildCategoryHref(cat) {
  if (!cat) return "/products";
  if (cat.catalogCategory === "all") return "/products";
  if (cat.catalogCategory) {
    return `/products?category=${encodeURIComponent(cat.catalogCategory)}`;
  }
  return `/products?family=${encodeURIComponent(cat.id)}`;
}
