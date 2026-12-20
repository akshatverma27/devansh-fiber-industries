export interface CategoryLeaf {
  id: string;
  name: string;
  slug: string;
  folder: string;
  group:
    | "Fiber Doors"
    | "Fiber Sheets"
    | "Fiber Bath Tubs"
    | "Fiber Chaukhat"
    | "Flower Pots (Bulk Only)"
    | "Alstone Products (WPC)";
  bulkOnly?: boolean;
  moqNote?: string;
  stockNote?: string;
  slotCount: number; // 25-30 images per category/leaf
}

export const CATALOG_LEAVES: CategoryLeaf[] = [
  { id: "door-normal", name: "Normal Fiber Door", slug: "fiber-doors-normal", folder: "fiber-doors/normal", group: "Fiber Doors", slotCount: 28 },
  { id: "door-laminated", name: "Laminated Fiber Door", slug: "fiber-doors-laminated", folder: "fiber-doors/laminated", group: "Fiber Doors", slotCount: 30 },
  { id: "door-jali", name: "Fiber Jali Door", slug: "fiber-doors-jali", folder: "fiber-doors/jali", group: "Fiber Doors", slotCount: 25 },
  { id: "fiber-sheets", name: "Fiber Sheets", slug: "fiber-sheets", folder: "fiber-sheets", group: "Fiber Sheets", slotCount: 28 },
  { id: "fiber-bath-tubs", name: "Fiber Bath Tubs", slug: "fiber-bath-tubs", folder: "fiber-bath-tubs", group: "Fiber Bath Tubs", slotCount: 25 },
  { id: "fiber-chaukhat", name: "Fiber Chaukhat (Door Frames)", slug: "fiber-chaukhat", folder: "fiber-chaukhat", group: "Fiber Chaukhat", slotCount: 26 },
  {
    id: "flower-pots-bulk",
    name: "Flower Pots (Bulk Order Only)",
    slug: "flower-pots-bulk",
    folder: "flower-pots-bulk",
    group: "Flower Pots (Bulk Only)",
    bulkOnly: true,
    moqNote: "Wholesale / Bulk MOQ required — no retail single-piece checkout",
    slotCount: 30,
  },
  { id: "alstone-doors", name: "Alstone WPC — Doors & Shutters", slug: "alstone-doors", folder: "alstone-wpc/doors-shutters", group: "Alstone Products (WPC)", stockNote: "Verify current authorized distributor SKUs", slotCount: 28 },
  { id: "alstone-frames", name: "Alstone WPC — Frames & Windows", slug: "alstone-frames", folder: "alstone-wpc/frames-windows", group: "Alstone Products (WPC)", stockNote: "Verify current authorized distributor SKUs", slotCount: 25 },
  { id: "alstone-boards", name: "Alstone WPC — Boards & Sheets", slug: "alstone-boards", folder: "alstone-wpc/boards-sheets", group: "Alstone Products (WPC)", stockNote: "Verify current authorized distributor SKUs", slotCount: 26 },
  { id: "alstone-louvers", name: "Alstone WPC — Louvers & Cladding", slug: "alstone-louvers", folder: "alstone-wpc/louvers-cladding", group: "Alstone Products (WPC)", stockNote: "Verify current authorized distributor SKUs", slotCount: 30 },
  { id: "alstone-series", name: "Alstone WPC — Architectural Series", slug: "alstone-series", folder: "alstone-wpc/architectural-series", group: "Alstone Products (WPC)", stockNote: "StoneArc, 3D Panel, Anometa, Interio, Classic, Fuel Pro (subject to catalogue)", slotCount: 25 },
];

export interface ProductSlot {
  sku: string;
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
      title: `${leaf.name} — Design ${num}`,
      imagePath: `/images/catalog/${leaf.folder}/${num}.webp`,
      fallbackSvg: `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='420'><rect width='100%25' height='100%25' fill='%231e293b'/><text x='50%25' y='46%25' fill='%23f8fafc' font-size='22' font-family='sans-serif' text-anchor='middle'>${label}</text><text x='50%25' y='58%25' fill='%2394a3b8' font-size='15' font-family='sans-serif' text-anchor='middle'>Drop ${num}.webp in folder</text></svg>`,
    };
  });
}