# NAEMCON Semiconductor — Multi-Page Catalog & Quote Request Demo

A responsive, multi-page **React.js + Vite + Tailwind CSS v4** semiconductor catalog and quote-request portal styled in **blue, white, and restrained brushed gold**, with bold editorial serif display headings.

> **Important Disclosure:** This is a **local demonstration site**. All products, part numbers, reference prices, specifications, and manufacturer profiles are fictional sample data. **No direct purchases, buy/add/cart/checkout controls, real manufacturer partnerships, verified customer reviews, live orders, or server submissions exist.** The Request Quote form validates locally and generates an exportable client-side preview only — nothing is transmitted.

## Pages & Routes (History API Routing)
Client-side routing uses the native browser History API (`src/hooks/useRouter.js`) with zero extra routing dependencies — supporting desktop/mobile navigation, `aria-current="page"`, browser **Back / Forward**, and direct URL access under Vite dev/preview (plus shareable query filters on `/products`):

- **`/` — Home** (`src/pages/HomePage.jsx`): Full-height dark hero with real silicon die photography, wafer macro overview, applications accordion, featured-parts carousel, scroll-led device sequence, 4-step workflow strip, and manufacturer line card.
- **`/products` — Products** (`src/pages/ProductsPage.jsx`): Displays **all 16 sample products** with full descriptions, **manufacturer details on every card, table row, and specification modal**, search, category/manufacturer/grade/package/availability/max-reference-price filters, sorting, and Cards vs. Parametric Table toggle. Supports query params such as `/products?category=power-gan` or `/products?manufacturer=nordkapp-power`. Strictly view-only — no buy, add, cart, or checkout controls.
- **`/products/:partId` — Product Detail Page** (`src/pages/ProductDetailPage.jsx`): Tabbed engineering part page (`Overview`, `Specifications`, `Volume Tiers`, `Manufacturer`) with click-to-zoom image lightbox, Copy MPN & Copy Link buttons, thermal operating range bar, interactive SVG volume pricing curve, printable PDF summary (`@media print`), cross-reference related parts, and a direct **Request Quote** link to `/request-quote?part=<id>`.
- **`/applications` — Applications & Block Diagrams** (`src/pages/ApplicationsPage.jsx`): Five interactive reference architectures (**EV Traction Inverter**, **Edge AI Robotics**, **5G & Radar mmWave Array**, **400G Optical Interconnect**, **Precision Industrial Metrology**) with clickable SVG subsystem blocks linking directly to matching catalog parts.
- **`/tools` — Engineering Tools** (`src/pages/ToolsPage.jsx`): Four client-side browser calculators — **GaN / SiC Loss Estimator**, **ADC Resolution & ENOB**, **RC Filter & Voltage Divider** (with normalized Bode curve), and **Volume Cost Break Simulator** (USD reference tiers).
- **`/manufacturers` — Manufacturers** (`src/pages/ManufacturersPage.jsx`): Dedicated line card of 6 sample manufacturer profiles linking directly to filtered products.
- **`/request-quote` — Request Quote** (`src/pages/RequestQuotePage.jsx`): Validated local-demo RFQ form with `?part=<id>` pre-fill, **Bulk CSV BOM Import & Auto-Matcher**, **Recent Local Draft History** (`localStorage`), and **Copy / Download TXT / CSV / JSON** exports. Explicitly discloses that nothing is transmitted or submitted.

### Global UX Features
- **Quick Search Command Palette (`Ctrl+K` / `/`):** Instant fuzzy finder across parts, applications, manufacturers, tools, and pages (`src/components/CommandPalette.jsx`).
- **Category Parametric Chips & Filtered CSV Export:** Dynamic spec chips inside `/products` plus one-click CSV export of matching rows.
- **SPA Hosting Configs:** Includes `vercel.json` and `public/_redirects` for direct route fallback on Vercel and Netlify.

## Stack & Design Tokens
- **React 18 + Vite 5** (`@vitejs/plugin-react`)
- **Tailwind CSS v4** via the official `@tailwindcss/vite` plugin
- **Colors (`src/index.css` `@theme`):** `#FFFFFF`, `#F4F7FB` (`paper`), `#EBF1F8` (`well`), `#0B1F3A` (`navy`), `#14468A` (`brand`), `#235FA8` (`brand-mid`), `#E8F0FA` (`brand-wash`), `#D7E1ED` (`line`), `#B4C5DA` (`line-strong`), and brushed gold accents `#9A7820` (`gold`), `#7E6116` (`gold-text`), `#C8A84E` (`gold-dark`), `#FAF6EA` (`gold-wash`).
- **Typography pairing (Google Fonts + offline fallbacks):**
  - Display headings & wordmark: `Plus Jakarta Sans`, `Avenir Next`, `Avenir`, `Helvetica Neue`, `Arial`, `sans-serif`
  - Readable UI & body copy: `Inter`, `system-ui`, `-apple-system`, `Segoe UI`, `Helvetica Neue`, `Arial`, `sans-serif`
  - Technical part numbers & specs: `IBM Plex Mono`, `SF Mono`, `Cascadia Mono`, `Consolas`, `monospace`

## Photography & Image Credits
Real macro semiconductor photography is stored locally under `public/images/` and mapped via `src/data/media.js`. Images illustrate semiconductor device families and packaging concepts generally; they do **not** depict the specific sample part numbers in the catalog.

| Local file | Source | License |
| --- | --- | --- |
| `public/images/hero-die.jpg` | Unsplash (`photo-1686195165991-74af7c2918d5`) | Unsplash License |
| `public/images/wafer-macro.jpg` | Unsplash — Maxence Pira (`photo-1672307613484-3254a04651fd`) | Unsplash License |
| `public/images/package-bga.jpg` | Unsplash (`photo-1756083895945-a37995995b2a`) | Unsplash License |
| `public/images/cat-mcu.jpg` | Unsplash — Alexandre Debiève (`photo-1518770660439-4636190af475`) | Unsplash License |
| `public/images/cat-power.jpg` | Unsplash (`photo-1561972465-05c968dc2c91`) | Unsplash License |
| `public/images/cat-rf.jpg` | Unsplash (`photo-1587845323226-bad89242c735`) | Unsplash License |
| `public/images/cat-memory.jpg` | Unsplash — Jakub Pabis (`photo-1771189957022-63bb560121ab`) | Unsplash License |
| `public/images/cat-analog.jpg` | Wikimedia Commons — Jan Helebrant (*Electronics PCB circuit board 001*) | CC0 Public Domain |
| `public/images/cat-sensor.jpg` | Unsplash (`photo-1666037801539-f30fd661657a`) | Unsplash License |
| `public/images/memory-module.jpg` | Unsplash — Franck V. (`photo-1542978709-19c95dc3bc7e`) | Unsplash License |

## Project Structure
```text
index.html                              # Vite entry HTML
package.json                            # React, Vite & Tailwind CSS manifest
vite.config.js                          # Vite + React + @tailwindcss/vite plugins
src/
  main.jsx                              # React 18 createRoot entry point
  App.jsx                               # Multi-page route & filter state wiring
  index.css                             # Tailwind v4 @import, @theme tokens & motion rules
  hooks/
    useRouter.js                        # History API router hook (Back/Forward + direct URLs)
  data/
    products.js                         # 6 sample manufacturers, 6 families (with uses) & 16 SKUs
    media.js                            # Local photography mapping & license credits
  utils/
    pricing.js                          # Reference tier & local RFQ text formatting helpers
    catalog.js                          # Pure search, filter, count & sort helpers
  pages/
    HomePage.jsx                        # Hero, wafer overview, accordion, carousel & sequence
    ProductsPage.jsx                    # All 16 view-only products + search/filters
    ProductDetailPage.jsx               # Distributor-style part page + quote draft link
    ManufacturersPage.jsx               # Sample manufacturer line card page
    RequestQuotePage.jsx                # Dedicated validated local RFQ form page
  components/
    Icons.jsx                           # Minimal brand mark & UI icons
    Reveal.jsx                          # IntersectionObserver scroll reveal wrapper
    Header.jsx                          # Active-route nav & mobile menu
    Hero.jsx                            # Full-height navy hero with silicon die photo
    ApplicationsAccordion.jsx           # Numbered horizontal family accordion
    FeaturedCarousel.jsx                # Centered featured-parts carousel
    DeviceSequence.jsx                  # Scroll-led sticky visual sequence
    ProcessStrip.jsx                    # Photo-led 4-step workflow strip
    CatalogSection.jsx                  # Search, filters, sort & grid/table switch
    ProductCard.jsx                     # Read-only photo card linking to /products/:partId
    ProductTable.jsx                    # Read-only parametric table linking to /products/:partId
    ManufacturersSection.jsx            # Sample manufacturer profile cards
    RequestQuoteSection.jsx             # Validated RFQ form & local draft preview/export
    Footer.jsx                          # Deep navy multi-page footer & disclosure
```

## Running Locally & Deployment Note
```bash
npm install
npm run dev
```

Build and preview the production bundle:
```bash
npm run build
npm run preview
```

> **Static hosting note:** Vite's dev and preview servers automatically serve `index.html` for `/products`, `/manufacturers`, and `/request-quote`. When deploying `dist/` to a production static host, configure a standard SPA fallback rewrite to `index.html`.
