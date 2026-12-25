export type CategoryGroup =
  | "Fiber Doors"
  | "Fiber Sheets"
  | "Fiber Bath Tubs"
  | "Fiber Door Frame (Fiber Chaukhat)"
  | "Flower Pots (Bulk Only)"
  | "Alstone Products (WPC)";

export type VisualKind = "door" | "frame" | "sheet" | "tub" | "pot" | "wpc";

export interface CategoryLeaf {
  id: string;
  group: CategoryGroup;
  name: string;
  hindiName: string;
  shortLabel: string;
  subtitle: string;
  kind: VisualKind;
  folder: string;
  prefix: string;
  slotCount: number;
  bulkOnly?: boolean;
  moqNote?: string;
  stockNote?: string;
}

export interface CatalogSlot {
  sku: string;
  designNumber: string;
  title: string;
  imagePath: string;
  fallbackImagePaths?: string[];
}

export const CATALOG_LEAVES: CategoryLeaf[] = [
  {
    id: "fiber-normal-doors",
    group: "Fiber Doors",
    name: "Fiber Normal Doors",
    hindiName: "साधारण फाइबर दरवाज़े",
    shortLabel: "Normal Door",
    subtitle: "Waterproof & termite-free everyday doors",
    kind: "door",
    folder: "doors/normal",
    prefix: "DFI-ND",
    slotCount: 28,
  },
  {
    id: "fiber-laminated-doors",
    group: "Fiber Doors",
    name: "Fiber Laminated Doors",
    hindiName: "लैमिनेटेड फाइबर दरवाज़े",
    shortLabel: "Laminated Door",
    subtitle: "Wood-grain & decorative laminated finishes",
    kind: "door",
    folder: "fiber-doors/laminated",
    prefix: "DFI-LD",
    slotCount: 11,
  },
  {
    id: "fiber-jali-doors",
    group: "Fiber Doors",
    name: "Fiber Jali Doors",
    hindiName: "जाली वाले फाइबर दरवाज़े",
    shortLabel: "Jali Door",
    subtitle: "Ventilated mesh doors for main & balcony entry",
    kind: "door",
    folder: "fiber-doors/jali",
    prefix: "DFI-JD",
    slotCount: 4,
  },
  {
    id: "fiber-sheets-nalidar",
    group: "Fiber Sheets",
    name: "Fiber Sheets (Nalidar / Corrugated)",
    hindiName: "नालीदार फाइबर शीट",
    shortLabel: "Nalidar Sheet",
    subtitle: "Roofing, shed & daylight fiber sheets",
    kind: "sheet",
    folder: "fiber-sheets",
    prefix: "DFI-SH",
    slotCount: 8,
  },
  {
    id: "fiber-bath-tubs",
    group: "Fiber Bath Tubs",
    name: "Fiber Bath Tubs",
    hindiName: "फाइबर बाथ टब",
    shortLabel: "Bath Tubs",
    subtitle: "Molded fiberglass tubs for homes & hotels",
    kind: "tub",
    folder: "fiber-bath-tubs",
    prefix: "DFI-TB",
    slotCount: 5,
  },
  {
    id: "fiber-door-frames",
    group: "Fiber Door Frame (Fiber Chaukhat)",
    name: "Fiber Door Frames (Chaukhat)",
    hindiName: "फाइबर चौखट",
    shortLabel: "Fiber Chaukhat",
    subtitle: "Moisture-proof door frames for wet & dry areas",
    kind: "frame",
    folder: "fiber-chaukhat",
    prefix: "DFI-FR",
    slotCount: 4,
  },
  {
    id: "flower-pots-bulk",
    group: "Flower Pots (Bulk Only)",
    name: "Flower Pots (Bulk Only)",
    hindiName: "थोक गमले (केवल बल्क)",
    shortLabel: "Bulk Pots",
    subtitle: "Wholesale pots for nurseries, builders & landscapers",
    kind: "pot",
    folder: "flower-pots-bulk",
    prefix: "DFI-PT",
    slotCount: 3,
    bulkOnly: true,
    moqNote: "Minimum bulk order applies; contact for wholesale rates & dispatch.",
  },
  {
    id: "alstone-wpc-doors",
    group: "Alstone Products (WPC)",
    name: "Alstone WPC — Doors & Shutters",
    hindiName: "अल्स्टोन WPC दरवाज़े",
    shortLabel: "WPC Doors",
    subtitle: "Heavy-duty WPC shutters & door options",
    kind: "wpc",
    folder: "alstone-wpc",
    prefix: "DFI-AWD",
    slotCount: 5,
  },
  {
    id: "alstone-wpc-frames",
    group: "Alstone Products (WPC)",
    name: "Alstone WPC — Frames",
    hindiName: "अल्स्टोन WPC चौखट",
    shortLabel: "WPC Frames",
    subtitle: "Structural WPC chaukhat profiles",
    kind: "wpc",
    folder: "alstone-wpc",
    prefix: "DFI-AWF",
    slotCount: 0,
  },
  {
    id: "alstone-wpc-boards",
    group: "Alstone Products (WPC)",
    name: "Alstone WPC — Boards",
    hindiName: "अल्स्टोन WPC बोर्ड",
    shortLabel: "WPC Boards",
    subtitle: "Dense WPC boards for cabinets & partitions",
    kind: "wpc",
    folder: "alstone-wpc",
    prefix: "DFI-AWB",
    slotCount: 0,
  },
  {
    id: "alstone-wpc-louvers",
    group: "Alstone Products (WPC)",
    name: "Alstone WPC — Louvers",
    hindiName: "अल्स्टोन WPC लूवर्स",
    shortLabel: "WPC Louvers",
    subtitle: "Interior & exterior architectural louvers",
    kind: "wpc",
    folder: "alstone-wpc",
    prefix: "DFI-AWL",
    slotCount: 0,
  },
  {
    id: "alstone-wpc-designer",
    group: "Alstone Products (WPC)",
    name: "Alstone WPC — Designer Series",
    hindiName: "अल्स्टोन WPC डिज़ाइनर सीरीज़",
    shortLabel: "Designer Series",
    subtitle: "Featured Alstone WPC finishes",
    kind: "wpc",
    folder: "alstone-wpc",
    prefix: "DFI-AWX",
    slotCount: 0,
  },
];

export function buildSlotsForLeaf(leaf: CategoryLeaf): CatalogSlot[] {
  return Array.from({ length: leaf.slotCount }, (_, idx) => {
    const n = idx + 1;
    const num = String(n).padStart(2, "0");
    const designNumber = `Design ${num}`;
    const sku = `${leaf.prefix}-${num}`;

    if (leaf.folder === "alstone-wpc") {
      const base = `/images/catalog/alstone-wpc/design${n}alstone`;
      return {
        sku,
        designNumber,
        title: `${leaf.shortLabel} • ${designNumber}`,
        imagePath: `${base}.jpeg`,
        fallbackImagePaths: [`${base}.jpg`, `${base}.webp`, `${base}.png`],
      };
    }

    if (
      leaf.folder === "fiber-sheets" ||
      leaf.folder === "fiber-doors/jali" ||
      leaf.folder === "fiber-doors/laminated" ||
      leaf.folder === "fiber-chaukhat"
    ) {
      const base = `/images/catalog/${leaf.folder}/d${n}`;
      return {
        sku,
        designNumber,
        title: `${leaf.shortLabel} • ${designNumber}`,
        imagePath: `${base}.jpeg`,
        fallbackImagePaths: [`${base}.jpg`, `${base}.webp`, `${base}.png`],
      };
    }

    if (leaf.folder === "fiber-bath-tubs") {
      const filename = n <= 2 ? `design${n}bathtub` : `d${n}`;
      const base = `/images/catalog/fiber-bath-tubs/${filename}`;
      return {
        sku,
        designNumber,
        title: `${leaf.shortLabel} • ${designNumber}`,
        imagePath: `${base}.jpeg`,
        fallbackImagePaths: [`${base}.jpg`, `${base}.webp`, `${base}.png`],
      };
    }

    if (leaf.folder === "flower-pots-bulk") {
      const base = `/images/catalog/flower-pots-bulk/design${n}flower`;
      return {
        sku,
        designNumber,
        title: `${leaf.shortLabel} • ${designNumber}`,
        imagePath: `${base}.jpeg`,
        fallbackImagePaths: [`${base}.jpg`, `${base}.webp`, `${base}.png`],
      };
    }

    const base = `/images/catalog/${leaf.folder}/${num}`;
    return {
      sku,
      designNumber,
      title: `${leaf.shortLabel} • ${designNumber}`,
      imagePath: `${base}.webp`,
      fallbackImagePaths: [`${base}.jpeg`, `${base}.jpg`],
    };
  });
}