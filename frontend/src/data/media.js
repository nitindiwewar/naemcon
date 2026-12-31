/**
 * Verified local semiconductor photography assets stored under /public/images/.
 * Photos represent semiconductor families and packaging concepts generally; they
 * do not depict the specific reference part numbers listed in the catalog.
 */

export const SITE_MEDIA = {
  heroDie: {
    src: "/images/hero-die.jpg",
    alt: "Macro photograph of an exposed silicon processor die with gold wire bonds inside a dark blue ceramic cavity",
    caption: "Exposed silicon die · gold wire-bond frame (representative photography)",
  },
  aboutHeroSilicon: {
    src: "/images/about-hero-silicon.jpg",
    alt: "Studio photograph of a silicon wafer beside a brushed-nickel integrated circuit package on a light neutral surface",
    caption: "Silicon wafer & integrated circuit package — representative imagery",
  },
  waferMacro: {
    src: "/images/wafer-macro.jpg",
    alt: "Close-up macro photograph of a silicon wafer die array reflecting amber and gold light",
    caption: "Silicon wafer die array — representative photography",
  },
  packageBga: {
    src: "/images/package-bga.jpg",
    alt: "Dark navy macro photograph of a dense ball-grid array solder-ball contact pattern",
    caption: "High-density BGA contact array (representative photography)",
  },
  memoryModule: {
    src: "/images/memory-module.jpg",
    alt: "Close-up of a gold-edge DRAM memory module with black IC packages",
    caption: "Gold-edge memory module assembly (representative photography)",
  },
};

export const CATEGORY_MEDIA = {
  "mcu-soc": {
    src: "/images/cat-mcu.jpg",
    alt: "Macro photograph of a surface-mount microcontroller package on a dark blue printed circuit board",
    label: "MCU & SoC reference photo",
  },
  "power-gan": {
    src: "/images/cat-power.jpg",
    alt: "Monochrome close-up of a surface-mount integrated circuit beside cylindrical power capacitors on a dark board",
    label: "Power & SMD reference photo",
  },
  "rf-photonics": {
    src: "/images/cat-rf.jpg",
    alt: "Macro photograph of an iridescent silicon die wafer displaying fine optical lithography structures",
    label: "Optical & RF wafer reference photo",
  },
  memory: {
    src: "/images/cat-memory.jpg",
    alt: "Close-up of matte-black BGA DRAM memory packages with gold circuit board vias",
    label: "Memory IC reference photo",
  },
  "analog-adc": {
    src: "/images/cat-analog.jpg",
    alt: "Digital microscope photograph of a precision silicon die with gold wire bonds on a ceramic substrate",
    label: "Precision analog die microscope photo",
  },
  "sensors-mems": {
    src: "/images/cat-sensor.jpg",
    alt: "Shallow-depth macro photograph of prototype silicon dies arranged in a wafer grid",
    label: "MEMS & sensor wafer reference photo",
  },
  // Live Master Catalog category mappings
  Microcontrollers: {
    src: "/images/cat-mcu.jpg",
    alt: "Macro photograph of a surface-mount microcontroller package on a printed circuit board",
    label: "Microcontrollers reference photo",
  },
  "Programmable Logic": {
    src: "/images/package-bga.jpg",
    alt: "Dense BGA package array representing FPGA and CPLD programmable logic devices",
    label: "Programmable logic reference photo",
  },
  "Memory ICs": {
    src: "/images/cat-memory.jpg",
    alt: "Close-up of matte-black memory IC packages with gold circuit board vias",
    label: "Memory IC reference photo",
  },
  "Integrated Circuits": {
    src: "/images/hero-die.jpg",
    alt: "Macro photograph of an exposed silicon die inside a ceramic IC cavity",
    label: "Integrated circuits reference photo",
  },
  "Analog ICs": {
    src: "/images/cat-analog.jpg",
    alt: "Microscope photograph of a precision analog integrated circuit board",
    label: "Analog IC reference photo",
  },
  "Interface ICs": {
    src: "/images/cat-rf.jpg",
    alt: "High-density semiconductor die representing serial and parallel interface ICs",
    label: "Interface IC reference photo",
  },
  "Power Management": {
    src: "/images/cat-power.jpg",
    alt: "Close-up of surface-mount power management IC beside board capacitors",
    label: "Power management reference photo",
  },
  "Communication ICs": {
    src: "/images/cat-rf.jpg",
    alt: "Semiconductor wafer structures representing telecom and communication ICs",
    label: "Communication IC reference photo",
  },
  "Clock & Timing": {
    src: "/images/cat-analog.jpg",
    alt: "Precision timing and clock circuit board reference photo",
    label: "Clock and timing reference photo",
  },
  "Data Converters": {
    src: "/images/cat-analog.jpg",
    alt: "Precision mixed-signal ADC and DAC reference photo",
    label: "Data converters reference photo",
  },
  "Discrete Semis": {
    src: "/images/cat-power.jpg",
    alt: "Surface-mount power discrete semiconductor reference photo",
    label: "Discrete semiconductors reference photo",
  },
  Optoelectronics: {
    src: "/images/cat-rf.jpg",
    alt: "Iridescent optical lithography die representing optocouplers and optoelectronics",
    label: "Optoelectronics reference photo",
  },
  "RF & Wireless": {
    src: "/images/cat-rf.jpg",
    alt: "Macro wafer die representing RF power amplifiers and wireless prescalers",
    label: "RF and wireless reference photo",
  },
  Microprocessors: {
    src: "/images/cat-mcu.jpg",
    alt: "Processor package on dark PCB representing 8-bit and 32-bit MPUs",
    label: "Microprocessors reference photo",
  },
  Electromechanical: {
    src: "/images/cat-sensor.jpg",
    alt: "Electromechanical switching and relay component reference photo",
    label: "Electromechanical reference photo",
  },
  "Logic ICs": {
    src: "/images/package-bga.jpg",
    alt: "Digital logic IC package array reference photo",
    label: "Logic IC reference photo",
  },
  "Industrial Control": {
    src: "/images/cat-sensor.jpg",
    alt: "Industrial automation control component reference photo",
    label: "Industrial control reference photo",
  },
  "Passive Components": {
    src: "/images/cat-power.jpg",
    alt: "Surface-mount passive shunt resistor and inductor reference photo",
    label: "Passive components reference photo",
  },
  "Circuit Protection": {
    src: "/images/cat-power.jpg",
    alt: "Surge and TVS circuit protection semiconductor reference photo",
    label: "Circuit protection reference photo",
  },
  "Display Drivers": {
    src: "/images/cat-sensor.jpg",
    alt: "Display controller and graphic driver IC reference photo",
    label: "Display drivers reference photo",
  },
};

export function getCategoryMedia(categoryId) {
  return CATEGORY_MEDIA[categoryId] || SITE_MEDIA.heroDie;
}

export function getProductMedia(product) {
  if (!product) return SITE_MEDIA.heroDie;
  if (typeof product.imageUrl === "string") {
    const trimmed = product.imageUrl.trim();
    const isSafe =
      (trimmed.startsWith("/") && !trimmed.startsWith("//")) ||
      trimmed.startsWith("https://") ||
      trimmed.startsWith("http://");
    if (trimmed && isSafe) {
      return {
        src: trimmed,
        alt: `${product.name || product.partNumber} component image`,
      };
    }
  }
  if (product.id === "ax-n900") return SITE_MEDIA.heroDie;
  if (product.id === "ax-lp5x") return SITE_MEDIA.memoryModule;
  if (product.id === "ax-g650") return SITE_MEDIA.packageBga;
  return getCategoryMedia(product.category);
}

export const IMAGE_CREDITS = [
  {
    file: "hero-die.jpg",
    source: "Unsplash (photo-1686195165991-74af7c2918d5)",
    license: "Unsplash License",
  },
  {
    file: "wafer-macro.jpg",
    source: "Unsplash — Maxence Pira (photo-1672307613484-3254a04651fd)",
    license: "Unsplash License",
  },
  {
    file: "package-bga.jpg",
    source: "Unsplash (photo-1756083895945-a37995995b2a)",
    license: "Unsplash License",
  },
  {
    file: "cat-mcu.jpg",
    source: "Unsplash — Alexandre Debiève (photo-1518770660439-4636190af475)",
    license: "Unsplash License",
  },
  {
    file: "cat-power.jpg",
    source: "Unsplash (photo-1561972465-05c968dc2c91)",
    license: "Unsplash License",
  },
  {
    file: "cat-rf.jpg",
    source: "Unsplash (photo-1587845323226-bad89242c735)",
    license: "Unsplash License",
  },
  {
    file: "cat-memory.jpg",
    source: "Unsplash — Jakub Pabis (photo-1771189957022-63bb560121ab)",
    license: "Unsplash License",
  },
  {
    file: "cat-analog.jpg",
    source: "Wikimedia Commons — Jan Helebrant (Electronics PCB circuit board 001)",
    license: "CC0 Public Domain",
  },
  {
    file: "cat-sensor.jpg",
    source: "Unsplash (photo-1666037801539-f30fd661657a)",
    license: "Unsplash License",
  },
  {
    file: "memory-module.jpg",
    source: "Unsplash — Franck V. (photo-1542978709-19c95dc3bc7e)",
    license: "Unsplash License",
  },
];
