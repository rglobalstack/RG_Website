// Product catalogue content. Product images can be replaced from the admin
// panel (/control-centre); until then each product shows its built-in
// illustration (see components/Art.tsx).

export type ArtKey =
  | "u2" | "edsff" | "sata" | "m2"
  | "trunk" | "patch" | "breakout" | "armored";

export type CategorySlug = "enterprise-ssd" | "fiber-cables";

export interface Product {
  slug: string;
  category: CategorySlug;
  name: string;
  short: string;
  description: string[];
  art: ArtKey;
  tags: string[];
  keyFacts: { label: string; value: string }[];
  highlights: string[];
  specs: [string, string][];
  applications: string[];
  reports: string[];
  keywords: string[];
}

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  headline: string;
  intro: string;
  art: ArtKey;
  bullets: string[];
  keywords: string[];
}

export const CATEGORIES: Category[] = [
  {
    slug: "enterprise-ssd",
    name: "Enterprise SSDs",
    shortName: "Enterprise SSDs",
    headline: "Enterprise NVMe, SATA and SAS SSDs, tested drive by drive",
    intro:
      "Data-centre grade solid state drives for servers, storage arrays and AI clusters. New and tested pre-owned stock, with a health and erase report for every serial number we ship.",
    art: "u2",
    bullets: ["NVMe U.2 / U.3, PCIe Gen4 and Gen5", "EDSFF E1.S and E3.S", "SATA and SAS 2.5\" drives", "M.2 22110 boot drives"],
    keywords: ["enterprise SSD supplier", "NVMe U.2 SSD", "data center SSD", "refurbished enterprise SSD", "SSD exporter India"],
  },
  {
    slug: "fiber-cables",
    name: "Pre-terminated fiber cables",
    shortName: "Fiber cables",
    headline: "Pre-terminated fiber assemblies built to your lengths",
    intro:
      "MPO/MTP trunks, LC patch cords, breakout harnesses and armoured trunks, terminated and tested before they leave Chennai. Every assembly ships with its insertion loss and end-face inspection results.",
    art: "trunk",
    bullets: ["MPO/MTP trunk cables, 8 to 24 fibres", "LC and SC duplex patch cords", "MPO to LC breakout harnesses", "Armoured indoor and outdoor trunks"],
    keywords: ["pre-terminated fiber cable", "MPO MTP trunk cable", "fiber patch cord supplier", "custom fiber assemblies", "fiber cable manufacturer India"],
  },
];

const SSD_REPORTS = [
  "SMART and health log per serial: power-on hours, percentage life used, media and integrity errors",
  "Full-surface read and write verification result",
  "Firmware version record (updated to the latest stable release on request)",
  "Data sanitisation certificate for pre-owned drives (NIST SP 800-88 purge method)",
  "Photo record of labels and serial numbers before packing",
];

const FIBER_REPORTS = [
  "Insertion loss and return loss per fibre, per connector",
  "End-face inspection result for every ferrule (IEC 61300-3-35 criteria)",
  "Polarity verification against the ordered method (A, B or C)",
  "Length, labelling and pull-eye check",
];

export const PRODUCTS: Product[] = [
  {
    slug: "nvme-u2-u3-ssd",
    category: "enterprise-ssd",
    name: "NVMe U.2 / U.3 enterprise SSDs",
    short: "PCIe Gen4 and Gen5 2.5\" NVMe drives from 1.92 TB to 30.72 TB for servers and all-flash storage.",
    description: [
      "U.2 and U.3 NVMe drives are the workhorse of modern servers and all-flash arrays. We source read-intensive and mixed-use models in the capacities buyers ask for most, and grade every unit before it is quoted.",
      "Tell us the platform, interface generation and endurance you need. We confirm the exact model, condition grade and firmware in the quote, so there are no surprises on arrival.",
    ],
    art: "u2",
    tags: ["PCIe Gen4", "PCIe Gen5", "Hot-swap"],
    keyFacts: [
      { label: "Capacity", value: "1.92 – 30.72 TB" },
      { label: "Interface", value: "NVMe PCIe 4.0 / 5.0" },
      { label: "Form factor", value: "2.5\" U.2 / U.3" },
    ],
    highlights: [
      "Read-intensive (1 DWPD) and mixed-use (3 DWPD) options",
      "Condition stated per unit: new, or pre-owned with remaining life shown",
      "Matched batches available for RAID and storage pools",
      "Typical models from Samsung, Micron, Kioxia and Solidigm, subject to stock",
    ],
    specs: [
      ["Form factor", "2.5\" 15 mm / 7 mm, U.2 (SFF-8639) or U.3"],
      ["Interface", "NVMe 1.4 / 2.0 over PCIe 4.0 x4 or PCIe 5.0 x4"],
      ["Capacities", "1.92, 3.84, 7.68, 15.36, 30.72 TB"],
      ["Endurance classes", "Read-intensive ~1 DWPD, mixed-use ~3 DWPD"],
      ["Sequential read", "Up to ~7,000 MB/s (Gen4), ~14,000 MB/s (Gen5), model dependent"],
      ["Power loss protection", "Yes, on all enterprise models we supply"],
      ["Condition", "New, or tested pre-owned with health percentage reported"],
      ["Packaging", "Anti-static bag, foam tray, export carton"],
    ],
    applications: ["Virtualisation and database servers", "All-flash storage arrays", "AI training data caches", "Hyperconverged infrastructure"],
    reports: SSD_REPORTS,
    keywords: ["NVMe U.2 SSD", "U.3 SSD", "enterprise NVMe drive", "15.36TB NVMe", "7.68TB U.2"],
  },
  {
    slug: "edsff-e1s-e3s-ssd",
    category: "enterprise-ssd",
    name: "EDSFF E1.S and E3.S SSDs",
    short: "Ruler and short-form NVMe drives for dense hyperscale and AI servers.",
    description: [
      "EDSFF drives pack more flash and better airflow into 1U and 2U servers. They are common in current-generation AI and hyperscale platforms, and harder to find in volume.",
      "We source E1.S (5.9 mm to 25 mm) and E3.S drives to match your chassis, and confirm the enclosure thickness before quoting.",
    ],
    art: "edsff",
    tags: ["E1.S", "E3.S", "PCIe Gen5"],
    keyFacts: [
      { label: "Capacity", value: "1.92 – 15.36 TB" },
      { label: "Interface", value: "NVMe PCIe 4.0 / 5.0" },
      { label: "Form factor", value: "E1.S / E3.S" },
    ],
    highlights: [
      "E1.S in 9.5 mm, 15 mm and 25 mm enclosures",
      "E3.S 1T for Gen5 platforms",
      "Platform compatibility checked against your server model",
      "Bulk lots for cluster build-outs",
    ],
    specs: [
      ["Form factor", "EDSFF E1.S (SFF-TA-1006), E3.S (SFF-TA-1008)"],
      ["Interface", "NVMe over PCIe 4.0 x4 or PCIe 5.0 x4"],
      ["Capacities", "1.92 to 15.36 TB depending on form factor"],
      ["Endurance classes", "Read-intensive and mixed-use"],
      ["Power loss protection", "Yes"],
      ["Condition", "New, or tested pre-owned with health percentage reported"],
    ],
    applications: ["AI and GPU servers", "Hyperscale storage nodes", "High-density 1U compute", "Software-defined storage"],
    reports: SSD_REPORTS,
    keywords: ["E1.S SSD", "E3.S SSD", "EDSFF drive", "ruler SSD"],
  },
  {
    slug: "sata-sas-enterprise-ssd",
    category: "enterprise-ssd",
    name: "SATA and SAS enterprise SSDs",
    short: "2.5\" 6 Gb/s SATA and 12 / 24 Gb/s SAS drives for existing server fleets and storage refreshes.",
    description: [
      "Many production servers and storage shelves still run on SATA and SAS. These drives keep that estate running at a sensible cost, with the same test report as our NVMe stock.",
      "We can supply drives with tray caddies for common server brands when you tell us the model.",
    ],
    art: "sata",
    tags: ["SATA 6Gb/s", "SAS 12Gb/s", "SAS 24Gb/s"],
    keyFacts: [
      { label: "Capacity", value: "480 GB – 7.68 TB" },
      { label: "Interface", value: "SATA III / SAS-3 / SAS-4" },
      { label: "Form factor", value: "2.5\" 7 mm / 15 mm" },
    ],
    highlights: [
      "Ideal for fleet top-ups and RAID rebuilds",
      "Caddies for common server brands on request",
      "Endurance and health shown per serial",
      "Small and bulk quantities",
    ],
    specs: [
      ["Form factor", "2.5\" SFF"],
      ["Interface", "SATA 6 Gb/s, SAS 12 Gb/s, SAS 24 Gb/s"],
      ["Capacities", "480 GB, 960 GB, 1.92, 3.84, 7.68 TB"],
      ["Endurance classes", "Read-intensive and mixed-use"],
      ["Condition", "New, or tested pre-owned with health percentage reported"],
      ["Accessories", "Server caddies on request"],
    ],
    applications: ["Server fleet maintenance", "SAN and NAS shelves", "Boot and log volumes", "Edge servers"],
    reports: SSD_REPORTS,
    keywords: ["enterprise SATA SSD", "SAS SSD", "12Gb SAS SSD", "server SSD"],
  },
  {
    slug: "m2-nvme-boot-ssd",
    category: "enterprise-ssd",
    name: "M.2 NVMe enterprise boot drives",
    short: "M.2 2280 and 22110 drives with power loss protection for boot and caching.",
    description: [
      "Enterprise M.2 drives are used as boot devices, BOSS card modules and cache tiers. Unlike consumer M.2 drives, they carry power loss protection and higher endurance.",
    ],
    art: "m2",
    tags: ["M.2 22110", "PLP", "Boot"],
    keyFacts: [
      { label: "Capacity", value: "240 GB – 3.84 TB" },
      { label: "Interface", value: "NVMe PCIe 3.0 / 4.0" },
      { label: "Form factor", value: "M.2 2280 / 22110" },
    ],
    highlights: [
      "Power loss protection on every model we supply",
      "Suited to boot mirror cards and hypervisor installs",
      "Health report per serial",
    ],
    specs: [
      ["Form factor", "M.2 2280 or 22110, M key"],
      ["Interface", "NVMe over PCIe 3.0 x4 or 4.0 x4"],
      ["Capacities", "240 GB to 3.84 TB"],
      ["Power loss protection", "Yes"],
      ["Condition", "New, or tested pre-owned with health percentage reported"],
    ],
    applications: ["Server boot mirrors", "Hypervisor installs", "Write cache", "Edge appliances"],
    reports: SSD_REPORTS,
    keywords: ["M.2 22110 SSD", "enterprise M.2 NVMe", "boot SSD"],
  },
  {
    slug: "mpo-mtp-trunk-cables",
    category: "fiber-cables",
    name: "MPO/MTP trunk cables",
    short: "8, 12, 16 and 24 fibre MPO trunks in OS2, OM4 and OM5, made to your length.",
    description: [
      "MPO trunks carry the backbone links between racks, rows and meet-me rooms, and they are the standard cabling for 400G and 800G AI fabrics. We build them to the exact length, polarity and gender you specify.",
      "Low-loss connectors are available for longer channels and links with several mated pairs.",
    ],
    art: "trunk",
    tags: ["OS2", "OM4", "OM5", "Low loss"],
    keyFacts: [
      { label: "Fibre count", value: "8 – 24 (up to 144 multi-MPO)" },
      { label: "Fibre type", value: "OS2 / OM3 / OM4 / OM5" },
      { label: "Length", value: "Custom, to the metre" },
    ],
    highlights: [
      "Polarity method A, B or C, male or female ends",
      "Standard or low-loss (elite) MPO connectors",
      "LSZH or plenum (OFNP) jackets",
      "Labelled both ends with your rack and port IDs",
    ],
    specs: [
      ["Connector", "MPO / MTP-compatible, 8F, 12F, 16F, 24F"],
      ["Fibre type", "Singlemode OS2 (G.657.A1) or multimode OM3, OM4, OM5"],
      ["Insertion loss", "Standard ≤ 0.75 dB, low loss ≤ 0.35 dB per mated pair"],
      ["Return loss", "Singlemode APC ≥ 60 dB; multimode ≥ 20 dB"],
      ["Polarity", "Type A, B or C"],
      ["Jacket", "LSZH, OFNR or OFNP"],
      ["Length", "Any length from 0.5 m, tolerance stated in quote"],
      ["Labelling", "Custom labels both ends"],
    ],
    applications: ["400G / 800G AI fabrics", "Spine and leaf backbone", "Data hall row-to-row links", "Structured cabling"],
    reports: FIBER_REPORTS,
    keywords: ["MPO trunk cable", "MTP trunk", "12 fiber MPO", "OM4 MPO cable", "OS2 MPO"],
  },
  {
    slug: "lc-duplex-patch-cords",
    category: "fiber-cables",
    name: "LC and SC duplex patch cords",
    short: "Singlemode and multimode duplex patch cords, including uniboot and push-pull tab versions.",
    description: [
      "Patch cords connect switches, servers and patch panels. We terminate them in any length and colour, with uniboot and push-pull tab options that make dense panels easier to work on.",
    ],
    art: "patch",
    tags: ["LC/UPC", "LC/APC", "Uniboot"],
    keyFacts: [
      { label: "Connectors", value: "LC, SC, CS, SN" },
      { label: "Fibre type", value: "OS2 / OM3 / OM4 / OM5" },
      { label: "Length", value: "0.5 m upward" },
    ],
    highlights: [
      "UPC and APC polish",
      "Uniboot and push-pull tab options for high-density panels",
      "Colour coding by fibre type or by your scheme",
      "Bend-insensitive fibre as standard",
    ],
    specs: [
      ["Connectors", "LC, SC, CS, SN; UPC or APC"],
      ["Fibre type", "OS2 (G.657.A1), OM3, OM4, OM5"],
      ["Insertion loss", "≤ 0.25 dB typical per connector"],
      ["Return loss", "UPC ≥ 50 dB, APC ≥ 60 dB (singlemode)"],
      ["Cable", "2.0 mm or 1.6 mm duplex, LSZH"],
      ["Length", "Any length from 0.5 m"],
    ],
    applications: ["Switch to server links", "Patch panel cross-connects", "Transceiver loopback and testing", "Meet-me rooms"],
    reports: FIBER_REPORTS,
    keywords: ["LC patch cord", "LC LC duplex fiber", "uniboot patch cord", "OS2 patch cable"],
  },
  {
    slug: "mpo-lc-breakout-harness",
    category: "fiber-cables",
    name: "MPO to LC breakout harnesses",
    short: "Fan-out harnesses that split 8, 12 or 24 fibre MPO links into LC duplex ports.",
    description: [
      "Breakout harnesses connect high-speed MPO ports on switches to individual LC ports on servers or older switches, for example 400G to 4×100G. We set the leg length, stagger and labels to suit the rack.",
    ],
    art: "breakout",
    tags: ["8F", "12F", "24F", "Breakout"],
    keyFacts: [
      { label: "Split", value: "MPO-8/12/24 to 4–12× LC" },
      { label: "Fibre type", value: "OS2 / OM4 / OM5" },
      { label: "Legs", value: "Custom length and stagger" },
    ],
    highlights: [
      "Common for 400G-to-4×100G and 800G-to-2×400G links",
      "Leg length and stagger set to your panel",
      "Each leg labelled and polarity verified",
    ],
    specs: [
      ["Ends", "MPO (male/female) to LC duplex legs"],
      ["Fibre type", "OS2, OM4, OM5"],
      ["Insertion loss", "MPO ≤ 0.35 dB low loss; LC ≤ 0.25 dB"],
      ["Breakout length", "Standard 0.3 m, custom on request"],
      ["Jacket", "LSZH or OFNP"],
    ],
    applications: ["400G and 800G breakouts", "Switch to server fan-out", "Migrating MPO cores to LC edges"],
    reports: FIBER_REPORTS,
    keywords: ["MPO to LC breakout", "fan-out cable", "MPO harness", "400G breakout cable"],
  },
  {
    slug: "armored-preterminated-trunks",
    category: "fiber-cables",
    name: "Armoured pre-terminated trunks",
    short: "Steel or rodent-protected trunks for building-to-building and harsh indoor routes.",
    description: [
      "Armoured trunks protect long runs through risers, ducts and outdoor routes. They arrive pre-terminated and tested, so installers can pull and plug without field splicing.",
    ],
    art: "armored",
    tags: ["Armoured", "Indoor/outdoor", "Pulling eye"],
    keyFacts: [
      { label: "Fibre count", value: "12 – 144" },
      { label: "Fibre type", value: "OS2 / OM4" },
      { label: "Protection", value: "Steel tape / wire" },
    ],
    highlights: [
      "Factory-fitted pulling eye protects connectors during install",
      "Indoor/outdoor rated jackets",
      "MPO or LC breakout ends",
    ],
    specs: [
      ["Construction", "Corrugated steel tape or interlocking armour"],
      ["Fibre count", "12 to 144"],
      ["Ends", "MPO or LC, staggered breakouts"],
      ["Jacket", "LSZH indoor, PE outdoor, or dual-rated"],
      ["Accessories", "Pulling eye and protective sleeve"],
    ],
    applications: ["Campus and building links", "Riser and duct routes", "Data centre perimeter runs"],
    reports: FIBER_REPORTS,
    keywords: ["armored fiber trunk", "pre-terminated armored cable", "outdoor fiber trunk"],
  },
];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
export function getProduct(category: string, slug: string) {
  return PRODUCTS.find((p) => p.category === category && p.slug === slug);
}
export function productsIn(category: CategorySlug) {
  return PRODUCTS.filter((p) => p.category === category);
}
export function productPath(p: Pick<Product, "category" | "slug">) {
  return `/products/${p.category}/${p.slug}`;
}

/* -------- Transit assurance -------- */
export const TRANSIT = [
  { region: "Middle East", days: "10–12", countries: "UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait" },
  { region: "Asia", days: "10–12", countries: "Singapore, Malaysia, Japan, South Korea, Hong Kong, Taiwan, Indonesia" },
  { region: "Europe", days: "12–14", countries: "United Kingdom, Germany, Netherlands, France, Ireland, Spain, Italy, Nordics" },
  { region: "North America", days: "12–15", countries: "United States, Canada, Mexico" },
  { region: "Australia & New Zealand", days: "12–15", countries: "Australia, New Zealand" },
];

/* -------- FAQ (also emitted as FAQPage structured data) -------- */
export const FAQ = [
  {
    q: "What test reports come with an order?",
    a: "SSD orders include a SMART and health log for every serial number, a full read and write verification result, the firmware version and, for pre-owned drives, a data sanitisation certificate. Fiber assemblies include insertion loss, return loss, end-face inspection and polarity results for every connector.",
  },
  {
    q: "How long does delivery take?",
    a: "We commit a transit window of 10 to 15 days door to door, depending on the destination country. The window for your country is stated on the quote, and you get tracking and export documents as soon as the shipment leaves.",
  },
  {
    q: "Do you sell new or used SSDs?",
    a: "Both. Each quote states whether a unit is new or tested pre-owned, and pre-owned drives show their remaining life percentage on the health report before you pay.",
  },
  {
    q: "Can you make fiber cables to custom lengths?",
    a: "Yes. Every pre-terminated assembly is built to the length, connector, polarity, jacket and labels you specify, from a single patch cord to a full data hall bill of materials.",
  },
  {
    q: "Which countries do you ship to?",
    a: "We ship to buyers across Asia, the Middle East, Europe, North America, Australia and New Zealand. Tell us the destination and incoterm you prefer and we will quote accordingly.",
  },
  {
    q: "How do I get a price?",
    a: "Send the request through our Get a quote page with the models or specifications and quantities. We reply with pricing, condition, transit window and payment terms, usually within one business day.",
  },
];

export const COUNTRIES = [
  "United States", "Canada", "Mexico", "United Kingdom", "Ireland", "Germany", "Netherlands", "Belgium", "France", "Spain",
  "Portugal", "Italy", "Switzerland", "Austria", "Poland", "Czechia", "Sweden", "Norway", "Denmark", "Finland",
  "United Arab Emirates", "Saudi Arabia", "Qatar", "Oman", "Bahrain", "Kuwait", "Israel", "Turkey",
  "Singapore", "Malaysia", "Indonesia", "Thailand", "Vietnam", "Philippines", "Japan", "South Korea", "Hong Kong", "Taiwan",
  "India", "Sri Lanka", "Bangladesh", "Australia", "New Zealand", "South Africa", "Kenya", "Nigeria", "Egypt",
  "Brazil", "Chile", "Colombia", "Argentina", "Other",
];
