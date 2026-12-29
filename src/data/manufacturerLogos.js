/**
 * Manufacturer logo asset registry shared by the homepage marquee and the
 * Manufacturers page.
 *
 * The entries below are original custom SVG logo marks created for the
 * fictional reference manufacturer profiles in `src/data/products.js` (no
 * real-company trademarks are used). Light-surface logos render on the
 * Manufacturers page cards; vibrant dark-surface variants render inside the
 * homepage full-bleed marquee band.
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
