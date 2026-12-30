import { PRODUCTS, CATEGORIES, MANUFACTURERS } from "../data/products.js";
import { BROWSE_CATEGORIES, ALL_SUBCATEGORIES } from "../data/categories.js";
import { LINE_CARD_BRANDS } from "../data/manufacturerLogos.js";
import { CONTACT_CONFIG } from "../data/contact.js";

export const MISSING_DETAIL_MESSAGE =
  "This specific detail is not currently available in our database. Please contact the NAEMCON sales team for verified information.";

export const OUT_OF_SCOPE_MESSAGE =
  "I can only answer questions about semiconductor components in the NAEMCON catalog and NAEMCON's website and services. Please ask about a specific part number, category, manufacturer, or the RFQ Form.";

const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
const MANUFACTURER_MAP = Object.fromEntries(MANUFACTURERS.map((m) => [m.id, m]));

/** Pre-defined quick questions shown inside the assistant drawer */
export function getQuickQuestions(activeProduct) {
  if (activeProduct) {
    return [
      { id: "specs", label: "Full specs", query: `Full specifications for ${activeProduct.partNumber}` },
      { id: "pkg", label: "Package & grade", query: `Package and grade for ${activeProduct.partNumber}` },
      { id: "power", label: "Voltage & current", query: `Operating voltage and current for ${activeProduct.partNumber}` },
      { id: "temp", label: "Temp & uses", query: `Operating temperature and applications for ${activeProduct.partNumber}` },
      { id: "stock", label: "Stock & pricing", query: `Stock availability and pricing for ${activeProduct.partNumber}` },
    ];
  }
  return [
    { id: "parts", label: "Available parts", query: "List all part numbers in the catalog" },
    { id: "rfq", label: "How to RFQ", query: "How do I submit an RFQ?" },
    { id: "cats", label: "Categories", query: "What categories and sub-categories do you offer?" },
    { id: "brands", label: "Line card brands", query: "Which manufacturers are in your line card?" },
    { id: "contact", label: "Contact & location", query: "What is your location and contact info?" },
  ];
}

function normalize(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Find an exact or unambiguous part referenced inside the user's message */
function findMentionedProduct(rawQuery) {
  const lower = rawQuery.toLowerCase();
  const compact = lower.replace(/[^a-z0-9]/g, "");

  // 1. Exact full part number or id match
  for (const p of PRODUCTS) {
    const pnCompact = p.partNumber.toLowerCase().replace(/[^a-z0-9]/g, "");
    const idCompact = p.id.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (compact.includes(pnCompact) || compact.includes(idCompact)) {
      return p;
    }
  }

  // 2. Short model code match (e.g. "n900", "m420", "g650", "s1200", "rf28", "op400", "lp5x", "ad32", "imu6", "tof8")
  const tokens = lower.split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
  for (const p of PRODUCTS) {
    const shortCode = p.id.replace(/^ax-/i, "").toLowerCase();
    if (tokens.includes(shortCode)) return p;
  }

  // 3. Distinctive product name match
  for (const p of PRODUCTS) {
    const nameNorm = normalize(p.name);
    if (nameNorm && normalize(rawQuery).includes(nameNorm)) return p;
  }

  return null;
}

/** Detect if a query references a part-number-like string NOT in our catalog */
function looksLikeUnknownPartNumber(rawQuery) {
  const match = rawQuery.match(/\b([A-Za-z]{2,5}[-_ ]?\d{2,5}[A-Za-z0-9-]*)\b/);
  if (!match) return "";
  const candidate = match[1].toUpperCase();
  const ignore = new Set(["ISO9001", "ISO13485", "IEC60825", "AES256", "SHA384", "TO247", "QFN44", "QFN24", "BGA512", "BGA315", "BGA64", "BGA48", "LGA96", "LGA14", "LQFP144", "WLCSP48", "TSSOP28", "LFCSP32", "WSON8", "OLGA16", "COB16", "AX900"]);
  if (ignore.has(candidate.replace(/[-_ ]/g, ""))) return "";
  if (/\d/.test(candidate) && /[A-Z]/.test(candidate) && candidate.length >= 4) {
    // Make sure it's not a common unit/phrase like "5G", "24V", "100mA", "2026"
    if (/^\d+(V|MV|A|MA|UA|NA|W|MW|HZ|KHZ|MHZ|GHZ|KB|MB|GB|BIT|BITS|NM|MM|NS|US|MS|C|DB|KG|PCS|UNITS)$/i.test(candidate)) {
      return "";
    }
    if (/^(5G|4G|3D|I2C|I3C|SPI|PAM4|DDR5|LPDDR5X|PCIe|FR2|24H)$/i.test(candidate)) {
      return "";
    }
    return candidate;
  }
  return "";
}

/** Pick spec entries whose key matches any regex */
function pickSpecs(product, regex) {
  return Object.entries(product.specs || {}).filter(([k]) => regex.test(k));
}

function formatSpecBullets(entries) {
  return entries.map(([k, v]) => `${k}: ${v}`);
}

function buildMissingDetailResponse(title = "Detail Not Available", product = null) {
  return {
    title,
    text: MISSING_DETAIL_MESSAGE,
    bullets: [],
    note: product
      ? `Checked catalog record for ${product.partNumber}.`
      : "Verified against the NAEMCON local catalog database.",
    action: { label: "Open RFQ Form", href: product ? `/request-quote?part=${encodeURIComponent(product.id)}` : "/request-quote" },
  };
}

/** Detect unrelated general-knowledge queries outside semiconductors & NAEMCON */
function isInDomain(queryLower, hasPart) {
  if (hasPart) return true;
  const domainKeywords = [
    "naemcon", "neamcon", "semiconductor", "part", "component", "chip", "ic", "ics",
    "mcu", "soc", "gan", "sic", "mosfet", "igbt", "diode", "zener", "transistor",
    "triac", "scr", "diac", "rectifier", "opto", "reed", "switch", "sensor", "mems",
    "imu", "tof", "lidar", "memory", "dram", "lpddr", "mram", "sram", "eprom", "nor",
    "flash", "adc", "dac", "analog", "rf", "mmwave", "beamformer", "lna", "optical",
    "pmic", "regulator", "voltage", "current", "power", "watt", "tdp", "rds", "temp",
    "temperature", "package", "mount", "smd", "pin", "pinout", "clock", "freq",
    "frequency", "bandwidth", "resolution", "grade", "automotive", "industrial",
    "aerospace", "commercial", "rohs", "aec", "spec", "specs", "specification",
    "datasheet", "summary", "application", "use", "used", "lifecycle", "eol", "nrnd",
    "active", "obsolete", "stock", "availability", "inventory", "lead time", "leadtime",
    "price", "pricing", "cost", "quote", "rfq", "order", "ordering", "buy", "purchase",
    "moq", "shipping", "delivery", "warranty", "quality", "qc", "certified",
    "certification", "iso", "counterfeit", "sourcing", "source", "brand", "manufacturer",
    "line card", "linecard", "category", "categories", "sub-category", "subcategory",
    "catalog", "list", "all", "contact", "email", "phone", "address", "location",
    "nagpur", "map", "office", "hours", "about", "experience", "company", "tool",
    "calculator", "help", "hi", "hello", "hey", "namaste",
    // Also line card brand names
    "toshiba", "texas", "nxp", "avago", "dallas", "rockwell", "winbond", "fairchild",
    "fujitsu", "helvetia", "nordkapp", "kestrel", "valencia", "meridian", "solis",
  ];
  return domainKeywords.some((kw) => queryLower.includes(kw));
}

export function answerDatasheetQuestion(rawQuery, activeProduct = null) {
  const query = String(rawQuery || "").trim();
  const q = query.toLowerCase();

  if (!query) {
    return {
      title: "Datasheet AI Assistant",
      text: "Ask about a specific part number (e.g., AX-N900-BGA512), categories, manufacturers, or how to submit an RFQ Form.",
      bullets: [],
    };
  }

  // Greetings
  if (/^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b[!. ]*$/i.test(query)) {
    return {
      title: "NAEMCON Datasheet AI Assistant",
      text: activeProduct
        ? `Ready to help with verified catalog specifications for ${activeProduct.partNumber} (${activeProduct.name}). Choose a quick question below or ask about voltage, package, temperature, applications, or RFQ.`
        : "Ready to help with verified part specifications, catalog categories, manufacturers, and NAEMCON RFQ inquiries. Ask about any listed part number or select a quick prompt below.",
      bullets: [],
    };
  }

  // 1. Identify target product (explicitly mentioned wins over active page context)
  const mentionedProduct = findMentionedProduct(query);
  const unknownPart = !mentionedProduct ? looksLikeUnknownPartNumber(query) : "";
  const targetProduct = mentionedProduct || activeProduct || null;

  // Check if user asks about an explicit brand from Line Card
  const mentionedBrand = LINE_CARD_BRANDS.find((b) =>
    q.includes(b.name.toLowerCase()) || q.includes(b.id.split("-")[0])
  );
  if (mentionedBrand && !mentionedProduct) {
    return {
      title: `${mentionedBrand.name} — Line Card`,
      text: `${mentionedBrand.name} is listed in NAEMCON's Line Card.`,
      bullets: [
        `Origin / Founded: ${mentionedBrand.origin}`,
        `Component Focus: ${(mentionedBrand.tags || []).join(", ")}`,
        "Individual stocked part numbers & live pricing: Not listed in the local database.",
      ],
      note: "Submit your required part numbers and quantities via the RFQ Form for verified sourcing.",
      action: { label: "Open RFQ Form", href: "/request-quote" },
    };
  }

  // If user clearly typed an unknown part number not in our DB
  if (unknownPart) {
    return {
      title: `Part Number: ${unknownPart}`,
      text: MISSING_DETAIL_MESSAGE,
      bullets: [],
      note: `${unknownPart} was not found among the ${PRODUCTS.length} listed catalog parts.`,
      action: { label: "Open RFQ Form", href: "/request-quote" },
    };
  }

  // 2. Scope restriction guard
  if (!isInDomain(q, Boolean(mentionedProduct))) {
    return {
      title: "Out of Scope",
      text: OUT_OF_SCOPE_MESSAGE,
      bullets: [],
    };
  }

  // 3. Company / Website Policies NOT present in DB (zero hallucination!)
  const isAskingShipping = /\b(ship|shipping|freight|courier|dispatch|international delivery|customs|delivery time|tracking)\b/.test(q);
  const isAskingQualityOrCerts = /\b(quality control|qc process|inspection|counterfeit|traceability|date code|rohs certificate|iso cert|warranty|return policy|refund|rma|moq|minimum order|payment|credit terms)\b/.test(q);
  const isAskingLifecycle = /\b(lifecycle|life cycle|eol|end of life|nrnd|obsolete|discontinued|last time buy|ltb|production status)\b/.test(q);
  const isAskingPinout = /\b(pin ?count|pinout|pin diagram|pin assignment|footprint drawing|cad|step file|schematic symbol|gerber)\b/.test(q);
  const isAskingPdf = /\b(pdf|download datasheet|full datasheet|external datasheet)\b/.test(q);

  if (isAskingLifecycle) {
    return buildMissingDetailResponse(
      targetProduct ? `Lifecycle Status — ${targetProduct.partNumber}` : "Lifecycle Status",
      targetProduct
    );
  }

  if (isAskingShipping || isAskingQualityOrCerts) {
    return buildMissingDetailResponse("Company Policy / Verification");
  }

  if (isAskingPdf && targetProduct) {
    return {
      title: `Datasheet — ${targetProduct.partNumber}`,
      text: MISSING_DETAIL_MESSAGE,
      bullets: [
        `Recorded Note: ${targetProduct.datasheetNote}`,
        "No external manufacturer PDF datasheet is attached in the catalog.",
      ],
      note: "You can export a clean summary sheet using Print / PDF Summary on the product detail page.",
      action: { label: `View ${targetProduct.partNumber}`, href: `/products/${encodeURIComponent(targetProduct.id)}` },
    };
  }

  if (isAskingPinout && targetProduct) {
    return {
      title: `Pin Count / Pinout — ${targetProduct.partNumber}`,
      text: MISSING_DETAIL_MESSAGE,
      bullets: [
        `Package (recorded): ${targetProduct.package} (${targetProduct.mount})`,
      ],
      note: "Dedicated pinout diagrams and verified pin-count tables are not stored in the database.",
      action: { label: "Open RFQ Form", href: `/request-quote?part=${encodeURIComponent(targetProduct.id)}` },
    };
  }

  // 4. Part-specific technical Q&A
  const wantsAllParts = /\b(list|all parts|what parts|which parts|part numbers|available parts)\b/.test(q) && !mentionedProduct;
  if (wantsAllParts) {
    return {
      title: `Catalog Parts (${PRODUCTS.length})`,
      text: "Here are the part numbers currently listed in the local NAEMCON catalog:",
      bullets: PRODUCTS.map((p) => `${p.partNumber} — ${p.name} (${p.package})`),
      action: { label: "Browse Products", href: "/products" },
    };
  }

  if (targetProduct && !/\b(how.*(rfq|order|quote)|where.*(office|located)|categories|sub-?categor|line ?card|about naemcon|experience)\b/.test(q)) {
    const mfr = MANUFACTURER_MAP[targetProduct.manufacturerId];
    const cat = CATEGORY_MAP[targetProduct.category];

    // Stock / pricing / lead time
    if (/\b(stock|availab|inventory|in stock|price|pricing|cost|quote|tier|lead ?time|how much)\b/.test(q)) {
      const tiers = (targetProduct.pricingTiers || []).map(
        (t) => `${t.minQty}+ units: $${t.unitPrice.toFixed(2)} USD (indicative ref.)`
      );
      return {
        title: `Availability & Pricing — ${targetProduct.partNumber}`,
        text: "Live inventory and firm quoted pricing are not available in this database. Please contact the NAEMCON sales team via the RFQ Form for verified stock and pricing.",
        bullets: [
          `Sample Status (ref.): ${targetProduct.sampleStatus}`,
          `Lead Time Note (ref.): ${targetProduct.leadTime}`,
          ...tiers,
        ],
        note: "Values shown above are reference catalog entries only — not live stock or binding quotes.",
        action: { label: "Open RFQ Form", href: `/request-quote?part=${encodeURIComponent(targetProduct.id)}` },
      };
    }

    // Package & grade
    if (/\b(package|pkg|mount|grade|qualif|footprint|size|dimension)\b/.test(q)) {
      const pkgSpecs = pickSpecs(targetProduct, /package|mount|compliance|qualification/i);
      return {
        title: `Package & Grade — ${targetProduct.partNumber}`,
        text: `${targetProduct.name} package and classification details:`,
        bullets: [
          `Part Number: ${targetProduct.partNumber}`,
          `Package: ${targetProduct.package}`,
          `Mount: ${targetProduct.mount}`,
          `Grade: ${targetProduct.grade}`,
          ...formatSpecBullets(pkgSpecs.filter(([k]) => !/^package$/i.test(k))),
        ],
        action: { label: `View ${targetProduct.partNumber}`, href: `/products/${encodeURIComponent(targetProduct.id)}` },
      };
    }

    // Operating voltage & current
    if (/\b(volt|voltage|vdd|vds|vref|supply|current|amp|power|tdp|watt|eff|rds|energy)\b/.test(q)) {
      const powerSpecs = pickSpecs(
        targetProduct,
        /volt|vdd|vds|current|power|tdp|eff|rds|charge|energy|gain|output span/i
      );
      if (powerSpecs.length === 0) {
        return buildMissingDetailResponse(`Voltage / Current — ${targetProduct.partNumber}`, targetProduct);
      }
      return {
        title: `Electrical / Power — ${targetProduct.partNumber}`,
        text: `Recorded electrical parameters for ${targetProduct.name}:`,
        bullets: formatSpecBullets(powerSpecs),
        note: targetProduct.datasheetNote,
        action: { label: "Open RFQ Form", href: `/request-quote?part=${encodeURIComponent(targetProduct.id)}` },
      };
    }

    // Temperature & applications
    if (/\b(temp|temperature|thermal|range|deg|celsius|application|applications|use|used|where.*used|industry)\b/.test(q)) {
      const tempSpecs = pickSpecs(targetProduct, /temp|thermal/i);
      const bullets = [
        ...formatSpecBullets(tempSpecs),
        cat?.uses ? `Typical Family Uses: ${cat.uses}` : null,
      ].filter(Boolean);
      return {
        title: `Temperature & Applications — ${targetProduct.partNumber}`,
        text: targetProduct.summary,
        bullets,
        action: { label: `View ${targetProduct.partNumber}`, href: `/products/${encodeURIComponent(targetProduct.id)}` },
      };
    }

    // Manufacturer info for this part
    if (/\b(manufacturer|maker|vendor|who makes|brand|region|process)\b/.test(q)) {
      if (!mfr) return buildMissingDetailResponse(`Manufacturer — ${targetProduct.partNumber}`, targetProduct);
      return {
        title: `Manufacturer — ${targetProduct.partNumber}`,
        text: `${mfr.name} (reference profile listed for ${targetProduct.partNumber}):`,
        bullets: [
          `Region: ${mfr.region}`,
          `Process Focus: ${mfr.processFocus}`,
          `Primary Focus: ${mfr.focus}`,
          `Reference Notes: ${mfr.certifications}`,
        ],
      };
    }

    // Explicit spec-keyword lookup (clock, freq, resolution, memory, bandwidth, interface, etc.)
    if (/\b(clock|freq|frequency|band|resolution|dynamic range|noise|gain|speed|rate|flash|sram|density|endurance|retention|channels|interface|i\/o|fov|range|array|architecture|core|node|topology|modulation|settling|inl|gyro|accel|odr|bias)\b/.test(q)) {
      const kwMatches = pickSpecs(
        targetProduct,
        new RegExp(
          q
            .split(/\s+/)
            .filter((w) => w.length >= 3)
            .join("|"),
          "i"
        )
      );
      if (kwMatches.length === 0) {
        return buildMissingDetailResponse(`Specification — ${targetProduct.partNumber}`, targetProduct);
      }
      return {
        title: `Matched Specs — ${targetProduct.partNumber}`,
        text: `Matching database specifications for ${targetProduct.name}:`,
        bullets: formatSpecBullets(kwMatches),
        note: targetProduct.datasheetNote,
      };
    }

    // Default part summary & full specs
    return {
      title: `${targetProduct.partNumber} — ${targetProduct.name}`,
      text: targetProduct.summary,
      bullets: [
        `Manufacturer: ${mfr?.name || targetProduct.manufacturerId}`,
        `Category: ${cat?.name || targetProduct.category}`,
        `Grade: ${targetProduct.grade} · Mount: ${targetProduct.mount}`,
        ...formatSpecBullets(Object.entries(targetProduct.specs || {})),
      ],
      note: targetProduct.datasheetNote,
      action: { label: "Open RFQ Form", href: `/request-quote?part=${encodeURIComponent(targetProduct.id)}` },
    };
  }

  // 5. Website & Company Info
  if (/\b(rfq|quote|order|ordering|buy|purchase|enquir|inquir|how to)\b/.test(q)) {
    return {
      title: "How to Submit an RFQ",
      text: "NAEMCON operates as a quote-based B2B component catalog (no online cart or checkout). Submit inquiries via the RFQ Form:",
      bullets: [
        "1. Open the RFQ Form from the navbar or any product tile.",
        "2. Enter the 5 required fields: Full Name, Company Name, Work Email, Phone Number, and Description (part numbers, quantities, target delivery, or notes).",
        "3. When opened from a product page, the part name, part number, and manufacturer pre-fill automatically.",
        "4. You can also send general inquiries via the Contact Us page.",
      ],
      action: { label: "Open RFQ Form", href: "/request-quote" },
    };
  }

  if (/\b(categor|sub-?categor|family|families|product lines)\b/.test(q)) {
    return {
      title: "Categories & Sub-Categories",
      text: `NAEMCON organizes ${BROWSE_CATEGORIES.length} browse categories and ${ALL_SUBCATEGORIES.length} electronic component sub-categories in the Products menu:`,
      bullets: [
        `Catalog Families (${CATEGORIES.length}): ${CATEGORIES.map((c) => c.name).join(", ")}`,
        `Discretes: ${ALL_SUBCATEGORIES.filter((s) => s.parentId === "discretes").map((s) => s.name).join(", ")}`,
        `Semiconductors: ${ALL_SUBCATEGORIES.filter((s) => s.parentId === "semiconductors").map((s) => s.name).join(", ")}`,
        `Power: ${ALL_SUBCATEGORIES.filter((s) => s.parentId === "power").map((s) => s.name).join(", ")}`,
        "Optoelectronics: Opto Devices · Electromechanical: Reed Switch",
      ],
      action: { label: "Browse Products", href: "/products" },
    };
  }

  if (/\b(manufacturer|brand|line ?card|supplier)\b/.test(q)) {
    return {
      title: "Line Card Manufacturers",
      text: `NAEMCON displays ${LINE_CARD_BRANDS.length} manufacturers in its Line Card:`,
      bullets: LINE_CARD_BRANDS.map((b) => `${b.name} (${b.origin}) — ${(b.tags || []).join(", ")}`),
      action: { label: "View Manufacturers", href: "/manufacturers" },
    };
  }

  if (/\b(contact|email|phone|address|location|nagpur|map|office|hours|whatsapp)\b/.test(q)) {
    const bullets = [
      `Company: ${CONTACT_CONFIG.companyName}`,
      `Location: ${CONTACT_CONFIG.address}`,
      CONTACT_CONFIG.email ? `Email: ${CONTACT_CONFIG.email}` : "Email: Not currently published — use the Contact Us form.",
      CONTACT_CONFIG.phone ? `Phone: ${CONTACT_CONFIG.phone}` : "Phone: Not currently published — request via Contact Us or RFQ Form.",
      CONTACT_CONFIG.businessHours ? `Business Hours: ${CONTACT_CONFIG.businessHours}` : "Business Hours: Not currently available in our database.",
    ];
    return {
      title: "Contact & Office Location",
      text: "Official contact details currently configured on the NAEMCON website:",
      bullets,
      action: { label: "Open Contact Us", href: "/contact" },
    };
  }

  if (/\b(about|company|who are|experience|naemcon|neamcon)\b/.test(q)) {
    return {
      title: "About NAEMCON Semiconductors",
      text: "NAEMCON Semiconductors is a B2B semiconductor and electronic component catalog platform highlighting 25+ years of experience.",
      bullets: [
        "Core focus: structured component discovery, technical specification access, and quote-based inquiry workflows.",
        `Local catalog coverage: ${PRODUCTS.length} listed reference parts across ${CATEGORIES.length} device families.`,
        `Interactive tools: GaN/SiC Loss Estimator, ADC Resolution, RC & Divider, and Volume Cost Simulator (/tools).`,
        "Reference architectures: interactive subsystem block diagrams (/applications).",
      ],
      action: { label: "About Us", href: "/about" },
    };
  }

  if (/\b(tool|calculator|adc|rc filter|loss|bode|block diagram|application)\b/.test(q)) {
    return {
      title: "Engineering Tools & Applications",
      text: "Client-side engineering utilities available on the website:",
      bullets: [
        "Engineering Tools (/tools): GaN/SiC Loss Estimator, ADC Resolution & ENOB, RC Filter & Divider, Volume Cost Simulator.",
        "Applications (/applications): interactive reference architecture block diagrams linked to catalog parts.",
      ],
      action: { label: "Open Tools", href: "/tools" },
    };
  }

  return buildMissingDetailResponse("Information Not Available");
}
