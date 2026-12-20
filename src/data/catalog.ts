export type CategoryGroup =
  | "Fiber Doors"
  | "Fiber Sheets"
  | "Fiber Bath Tubs"
  | "Fiber Door Frame (Fiber Chaukhat)"
  | "Flower Pots (Bulk Only)"
  | "Alstone Products (WPC)";

export type VisualKind = "door" | "sheet" | "tub" | "frame" | "pot" | "wpc";

export interface CategoryLeaf {
  id: string;
  name: string;
  hindiName: string;
  shortLabel: string;
  slug: string;
  folder: string;
  group: CategoryGroup;
  kind: VisualKind;
  subtitle: string;
  bulkOnly?: boolean;
  moqNote?: string;
  stockNote?: string;
  slotCount: number; // 25-30 images per category/leaf
}

export const CATALOG_LEAVES: CategoryLeaf[] = [
  {
    id: "door-normal",
    name: "Normal Fiber Door",
    hindiName: "सादा फाइबर दरवाज़ा",
    shortLabel: "Normal Door",
    slug: "fiber-doors-normal",
    folder: "fiber-doors/normal",
    group: "Fiber Doors",
    kind: "door",
    subtitle: "Waterproof & termite-free everyday room/bathroom door",
    slotCount: 28,
  },
  {
    id: "door-laminated",
    name: "Laminated Fiber Door",
    hindiName: "लैमिनेटेड फाइबर दरवाज़ा",
    shortLabel: "Laminated Door",
    slug: "fiber-doors-laminated",
    folder: "fiber-doors/laminated",
    group: "Fiber Doors",
    kind: "door",
    subtitle: "Wood-finish & designer surface doors for main/bed rooms",
    slotCount: 30,
  },
  {
    id: "door-jali",
    name: "Fiber Jali Door",
    hindiName: "जाली वाला फाइबर दरवाज़ा",
    shortLabel: "Jali Door",
    slug: "fiber-doors-jali",
    folder: "fiber-doors/jali",
    group: "Fiber Doors",
    kind: "door",
    subtitle: "Airflow & mosquito-mesh fiber doors",
    slotCount: 25,
  },
  {
    id: "fiber-sheets",
    name: "Fiber Sheets",
    hindiName: "फाइबर शीट",
    shortLabel: "Fiber Sheets",
    slug: "fiber-sheets",
    folder: "fiber-sheets",
    group: "Fiber Sheets",
    kind: "sheet",
    subtitle: "Shed, balcony, courtyard & roofing sheets",
    slotCount: 28,
  },
  {
    id: "fiber-bath-tubs",
    name: "Fiber Bath Tubs",
    hindiName: "फाइबर बाथ टब",
    shortLabel: "Bath Tubs",
    slug: "fiber-bath-tubs",
    folder: "fiber-bath-tubs",
    group: "Fiber Bath Tubs",
    kind: "tub",
    subtitle: "Durable molded tubs for homes, hotels & projects",
    slotCount: 25,
  },
  {
    id: "fiber-chaukhat",
    name: "Fiber Door Frame (Fiber Chaukhat)",
    hindiName: "फाइबर चौखट (दरवाज़े का फ्रेम)",
    shortLabel: "Chaukhat / Frame",
    slug: "fiber-chaukhat",
    folder: "fiber-chaukhat",
    group: "Fiber Door Frame (Fiber Chaukhat)",
    kind: "frame",
    subtitle: "Rot-proof frames that hold screws firmly without swelling",
    slotCount: 26,
  },
  {
    id: "flower-pots-bulk",
    name: "Flower Pots (Bulk Order Only)",
    hindiName: "गमले (सिर्फ थोक / Bulk ऑर्डर)",
    shortLabel: "Bulk Pots",
    slug: "flower-pots-bulk",
    folder: "flower-pots-bulk",
    group: "Flower Pots (Bulk Only)",
    kind: "pot",
    subtitle: "Wholesale lots for nurseries, builders, parks & dealers",
    bulkOnly: true,
    moqNote: "Wholesale / Bulk MOQ required — no retail single-piece checkout",
    slotCount: 30,
  },
  {
    id: "alstone-doors",
    name: "Alstone WPC — Doors & Shutters",
    hindiName: "अल्स्टोन WPC दरवाज़े",
    shortLabel: "WPC Doors",
    slug: "alstone-doors",
    folder: "alstone-wpc/doors-shutters",
    group: "Alstone Products (WPC)",
    kind: "wpc",
    subtitle: "Heavy-duty WPC shutters & door options",
    stockNote: "Verify current authorized distributor SKUs",
    slotCount: 28,
  },
  {
    id: "alstone-frames",
    name: "Alstone WPC — Frames & Windows",
    hindiName: "अल्स्टोन WPC चौखट व खिड़की",
    shortLabel: "WPC Frames",
    slug: "alstone-frames",
    folder: "alstone-wpc/frames-windows",
    group: "Alstone Products (WPC)",
    kind: "wpc",
    subtitle: "Weather-resistant frames & window sections",
    stockNote: "Verify current authorized distributor SKUs",
    slotCount: 25,
  },
  {
    id: "alstone-boards",
    name: "Alstone WPC — Boards & Sheets",
    hindiName: "अल्स्टोन WPC बोर्ड व शीट",
    shortLabel: "WPC Boards",
    slug: "alstone-boards",
    folder: "alstone-wpc/boards-sheets",
    group: "Alstone Products (WPC)",
    kind: "wpc",
    subtitle: "Interior partitions, cabinets & paneling boards",
    stockNote: "Verify current authorized distributor SKUs",
    slotCount: 26,
  },
  {
    id: "alstone-louvers",
    name: "Alstone WPC — Louvers & Cladding",
    hindiName: "अल्स्टोन WPC लूवर्स व क्लैडिंग",
    shortLabel: "WPC Louvers",
    slug: "alstone-louvers",
    folder: "alstone-wpc/louvers-cladding",
    group: "Alstone Products (WPC)",
    kind: "wpc",
    subtitle: "Wall panels & elevation slats",
    stockNote: "Verify current authorized distributor SKUs",
    slotCount: 30,
  },
  {
    id: "alstone-series",
    name: "Alstone WPC — Architectural Series",
    hindiName: "अल्स्टोन डिज़ाइनर सीरीज़",
    shortLabel: "Designer Series",
    slug: "alstone-series",
    folder: "alstone-wpc/architectural-series",
    group: "Alstone Products (WPC)",
    kind: "wpc",
    subtitle: "StoneArc, 3D Panel, Anometa, Interio, Classic, Fuel Pro (subject to catalogue)",
    stockNote: "StoneArc, 3D Panel, Anometa, Interio, Classic, Fuel Pro (subject to catalogue)",
    slotCount: 25,
  },
];

export interface ProductSlot {
  sku: string;
  designNumber: string;
  title: string;
  imagePath: string;
  fallbackSvg: string;
}

export function buildSlotsForLeaf(leaf: CategoryLeaf): ProductSlot[] {
  return Array.from({ length: leaf.slotCount }, (_, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const label = encodeURIComponent(`${leaf.name} #${num}`);
    return {
      sku: `${leaf.slug.toUpperCase().replace(/-/g, "_")}_${num}`,
      designNumber: `Design ${num}`,
      title: `${leaf.shortLabel} — Design ${num}`,
      imagePath: `/images/catalog/${leaf.folder}/${num}.webp`,
      fallbackSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='420'><rect width='100%25' height='100%25' fill='%231e293b'/><text x='50%25' y='46%25' fill='%23f8fafc' font-size='22' font-family='sans-serif' text-anchor='middle'>${label}</text><text x='50%25' y='58%25' fill='%2394a3b8' font-size='15' font-family='sans-serif' text-anchor='middle'>Drop ${num}.webp in folder</text></svg>`,
    };
  });
}