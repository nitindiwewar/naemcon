/**
 * Approved Line Card manufacturer logos displayed in the homepage marquee and
 * the Manufacturers directory page (matching the user-provided line card).
 *
 * Optical height classes keep wide wordmarks (Toshiba, Winbond) visually
 * balanced alongside taller marks (Fujitsu, NXP, Texas Instruments, Fairchild).
 */
export const LINE_CARD_BRANDS = [
  {
    id: "toshiba",
    name: "Toshiba",
    logoSrc: "/images/manufacturers/toshiba.svg",
    marqueeClass: "h-5 sm:h-[22px]",
    gridClass: "h-5 sm:h-[22px]",
    spotlightClass: "h-7 sm:h-8",
    origin: "Japan · 1875",
    tags: ["IGBTs & FETs", "Memory"],
    description:
      "Power semiconductors including IGBTs, MOSFETs, and memory devices for industrial use.",
  },
  {
    id: "texas-instruments",
    name: "Texas Instruments",
    logoSrc: "/images/manufacturers/texas-instruments.svg",
    marqueeClass: "h-8 sm:h-10",
    gridClass: "h-8 sm:h-9",
    spotlightClass: "h-10 sm:h-11",
    origin: "USA · 1930",
    tags: ["Analog ICs", "Embedded MCUs"],
    description:
      "Analog ICs, signal-chain devices, power management, and embedded microcontrollers.",
  },
  {
    id: "nxp",
    name: "NXP",
    logoSrc: "/images/manufacturers/nxp.svg",
    marqueeClass: "h-9 sm:h-10",
    gridClass: "h-9 sm:h-10",
    spotlightClass: "h-10 sm:h-11",
    origin: "Netherlands · 2006",
    tags: ["Automotive MCUs", "RF & NFC"],
    description:
      "Automotive microcontrollers, NFC, secure ID, and RF solutions for connected systems.",
  },
  {
    id: "avago-technologies",
    name: "Avago Technologies",
    logoSrc: "/images/manufacturers/avago-technologies.svg",
    marqueeClass: "h-7 sm:h-8",
    gridClass: "h-7 sm:h-8",
    spotlightClass: "h-9 sm:h-10",
    origin: "USA / SG · 1961",
    tags: ["Optocouplers", "Gate Drivers"],
    description:
      "Optocouplers, isolated gate drivers, and analog interface ICs for power and telecom.",
  },
  {
    id: "dallas-semiconductor",
    name: "Dallas Semiconductor",
    logoSrc: "/images/manufacturers/dallas-semiconductor.svg",
    marqueeClass: "h-6 sm:h-7",
    gridClass: "h-6 sm:h-7",
    spotlightClass: "h-7 sm:h-8",
    origin: "USA · 1984",
    tags: ["RTC & Timers", "1-Wire ICs"],
    description:
      "Real-time clocks, precision timers, thermal sensors, and 1-Wire interface components.",
  },
  {
    id: "rockwell",
    name: "Rockwell",
    logoSrc: "/images/manufacturers/rockwell.svg",
    marqueeClass: "h-8 sm:h-9",
    gridClass: "h-8 sm:h-9",
    spotlightClass: "h-9 sm:h-10",
    origin: "USA · 1903",
    tags: ["Modem & DSP ICs", "Control ICs"],
    description:
      "Modem, DSP, and control integrated circuits used in industrial and telecom equipment.",
  },
  {
    id: "winbond",
    name: "Winbond",
    logoSrc: "/images/manufacturers/winbond.svg",
    marqueeClass: "h-5 sm:h-[22px]",
    gridClass: "h-5 sm:h-[22px]",
    spotlightClass: "h-6 sm:h-7",
    origin: "Taiwan · 1987",
    tags: ["NOR / NAND Flash", "Specialty DRAM"],
    description:
      "Specialty DRAM, serial NOR flash, and NAND memory for industrial and embedded builds.",
  },
  {
    id: "fairchild-semiconductor",
    name: "Fairchild Semiconductor",
    logoSrc: "/images/manufacturers/fairchild-semiconductor.svg",
    marqueeClass: "h-8 sm:h-9",
    gridClass: "h-8 sm:h-9",
    spotlightClass: "h-9 sm:h-10",
    origin: "USA · 1957",
    tags: ["Power MOSFETs", "Analog ICs"],
    description:
      "Power MOSFETs, discrete switching devices, and analog ICs for power conversion.",
  },
  {
    id: "fujitsu",
    name: "Fujitsu",
    logoSrc: "/images/manufacturers/fujitsu.svg",
    marqueeClass: "h-9 sm:h-11",
    gridClass: "h-9 sm:h-10",
    spotlightClass: "h-11 sm:h-12",
    origin: "Japan · 1935",
    tags: ["Microcontrollers", "Logic ICs"],
    description:
      "Microcontrollers, standard logic ICs, and semiconductor parts for commercial systems.",
  },
];

/**
 * Legacy logo map for the 6 sample reference manufacturer records used by
 * catalog SKUs in `src/data/products.js`.
 */
export const MANUFACTURER_LOGOS = {
  "helvetia-micro": {
    logoSrc: "/images/manufacturers/helvetia-micro.svg",
    darkLogoSrc: "/images/manufacturers/helvetia-micro-dark.svg",
  },
  "nordkapp-power": {
    logoSrc: "/images/manufacturers/nordkapp-power.svg",
    darkLogoSrc: "/images/manufacturers/nordkapp-power-dark.svg",
  },
  "kestrel-rf": {
    logoSrc: "/images/manufacturers/kestrel-rf.svg",
    darkLogoSrc: "/images/manufacturers/kestrel-rf-dark.svg",
  },
  "valencia-memory": {
    logoSrc: "/images/manufacturers/valencia-memory.svg",
    darkLogoSrc: "/images/manufacturers/valencia-memory-dark.svg",
  },
  "meridian-analog": {
    logoSrc: "/images/manufacturers/meridian-analog.svg",
    darkLogoSrc: "/images/manufacturers/meridian-analog-dark.svg",
  },
  "solis-mems": {
    logoSrc: "/images/manufacturers/solis-mems.svg",
    darkLogoSrc: "/images/manufacturers/solis-mems-dark.svg",
  },
};

export function getManufacturerLogo(manufacturerId) {
  return MANUFACTURER_LOGOS[manufacturerId] || null;
}
