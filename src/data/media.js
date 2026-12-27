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
};

export function getCategoryMedia(categoryId) {
  return CATEGORY_MEDIA[categoryId] || SITE_MEDIA.heroDie;
}

export function getProductMedia(product) {
  if (!product) return SITE_MEDIA.heroDie;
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
