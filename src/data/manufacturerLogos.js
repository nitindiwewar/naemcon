/**
 * Manufacturer logo asset registry shared by the homepage marquee and the
 * Manufacturers page.
 *
 * The six entries below are original custom SVG logo marks created for the
 * fictional reference manufacturer profiles in `src/data/products.js` (no
 * real-company trademarks are used). When replacing these profiles with real
 * partner brands, place the approved SVG/PNG files in `public/images/manufacturers/`
 * and update `logoSrc` below.
 */
export const MANUFACTURER_LOGOS = {
  "helvetia-micro": {
    logoSrc: "/images/manufacturers/helvetia-micro.svg",
  },
  "nordkapp-power": {
    logoSrc: "/images/manufacturers/nordkapp-power.svg",
  },
  "kestrel-rf": {
    logoSrc: "/images/manufacturers/kestrel-rf.svg",
  },
  "valencia-memory": {
    logoSrc: "/images/manufacturers/valencia-memory.svg",
  },
  "meridian-analog": {
    logoSrc: "/images/manufacturers/meridian-analog.svg",
  },
  "solis-mems": {
    logoSrc: "/images/manufacturers/solis-mems.svg",
  },
};

export function getManufacturerLogo(manufacturerId) {
  return MANUFACTURER_LOGOS[manufacturerId] || null;
}
