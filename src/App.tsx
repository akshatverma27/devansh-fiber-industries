import { useMemo, useState } from "react";
import { buildSlotsForLeaf, CATALOG_LEAVES, type CategoryLeaf } from "./data/catalog";

const GROUPS = [
  "All",
  "Fiber Doors",
  "Fiber Sheets",
  "Fiber Bath Tubs",
  "Fiber Chaukhat",
  "Flower Pots (Bulk Only)",
  "Alstone Products (WPC)",
] as const;

export default function App() {
  const [selectedGroup, setSelectedGroup] = useState<(typeof GROUPS)[number]>("All");
  const [activeLeafId, setActiveLeafId] = useState<string>(CATALOG_LEAVES[0].id);
  const [visibleCount, setVisibleCount] = useState<number>(12);
  const [quoteItem, setQuoteItem] = useState<{ leaf: CategoryLeaf; sku: string; title: string } | null>(null);
  const [qty, setQty] = useState<string>("50");
  const [cityPin, setCityPin] = useState<string>("");

  const visibleLeaves = useMemo(
    () => (selectedGroup === "All" ? CATALOG_LEAVES : CATALOG_LEAVES.filter((l) => l.group === selectedGroup)),
    [selectedGroup]
  );

  const activeLeaf = useMemo(
    () => visibleLeaves.find((l) => l.id === activeLeafId) ?? visibleLeaves[0] ?? CATALOG_LEAVES[0],
    [visibleLeaves, activeLeafId]
  );

  const slots = useMemo(() => buildSlotsForLeaf(activeLeaf), [activeLeaf]);
  const shownSlots = slots.slice(0, visibleCount);

  const openQuote = (sku: string, title: string) => {
    setQty(activeLeaf.bulkOnly ? "100" : "10");
    setQuoteItem({ leaf: activeLeaf, sku, title });
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 1240, margin: "0 auto", padding: 20 }}>
      <header style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
        <div>
          <h1 style={{ margin: 0 }}>Devansh Fiber Industries</h1>
          <p style={{ margin: "4px 0 0", color: "#555" }}>
            Local frontend preview — {activeLeaf.slotCount} image slots ready in <code>public/images/catalog/{activeLeaf.folder}/</code>
          </p>
        </div>
      </header>

      {/* Top Category Segregation */}
      <nav style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
        {GROUPS.map((group) => (
          <button
            key={group}
            onClick={() => {
              setSelectedGroup(group);
              setVisibleCount(12);
              const first = group === "All" ? CATALOG_LEAVES[0] : CATALOG_LEAVES.find((l) => l.group === group);
              if (first) setActiveLeafId(first.id);
            }}
            style={{
              padding: "8px 12px",
              cursor: "pointer",
              fontWeight: selectedGroup === group ? 700 : 400,
            }}
          >
            {group}
          </button>
        ))}
      </nav>

      {/* Sub-category / Leaf Selector */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
        {visibleLeaves.map((leaf) => (
          <button
            key={leaf.id}
            onClick={() => {
              setActiveLeafId(leaf.id);
              setVisibleCount(12);
            }}
            style={{
              padding: "6px 10px",
              cursor: "pointer",
              border: leaf.id === activeLeaf.id ? "2px solid #111" : "1px solid #ccc",
            }}
          >
            {leaf.name} ({leaf.slotCount})
          </button>
        ))}
      </div>

      {/* Bulk-only / Catalogue Notices */}
      {activeLeaf.bulkOnly && (
        <div style={{ padding: 12, background: "#fef3c7", border: "1px solid #f59e0b", marginBottom: 16 }}>
          <strong>Bulk / Wholesale Orders Only:</strong> {activeLeaf.moqNote}
        </div>
      )}
      {activeLeaf.stockNote && (
        <div style={{ padding: 12, background: "#eff6ff", border: "1px solid #93c5fd", marginBottom: 16 }}>
          <strong>Catalogue Note:</strong> {activeLeaf.stockNote}
        </div>
      )}

      {/* 25-30 Image Slot Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
        {shownSlots.map((slot) => (
          <article key={slot.sku} style={{ border: "1px solid #ddd", borderRadius: 8, overflow: "hidden" }}>
            <img
              src={slot.imagePath}
              alt={slot.title}
              loading="lazy"
              onError={(e) => {
                const img = e.currentTarget;
                if (img.dataset.fallbackApplied) return;
                img.dataset.fallbackApplied = "1";
                img.src = slot.fallbackSvg;
              }}
              style={{ width: "100%", height: 170, objectFit: "cover", display: "block" }}
            />
            <div style={{ padding: 10 }}>
              <div style={{ fontSize: 12, color: "#666" }}>{slot.sku}</div>
              <div style={{ fontWeight: 600, margin: "4px 0 8px" }}>{slot.title}</div>
              <button onClick={() => openQuote(slot.sku, slot.title)} style={{ width: "100%", padding: 8, cursor: "pointer" }}>
                {activeLeaf.bulkOnly ? "Request Bulk Quote" : "Request Quote"}
              </button>
            </div>
          </article>
        ))}
      </div>

      {visibleCount < slots.length && (
        <div style={{ marginTop: 18, textAlign: "center" }}>
          <button onClick={() => setVisibleCount((c) => Math.min(c + 12, slots.length))} style={{ padding: "10px 18px", cursor: "pointer" }}>
            Load More ({slots.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* Quote / Bulk Inquiry Modal */}
      {quoteItem && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            display: "grid",
            placeItems: "center",
            padding: 16,
          }}
        >
          <div style={{ background: "#fff", color: "#111", padding: 20, borderRadius: 8, width: "100%", maxWidth: 420 }}>
            <h3 style={{ marginTop: 0 }}>{quoteItem.leaf.bulkOnly ? "Bulk Order Inquiry" : "Quote Request"}</h3>
            <p style={{ margin: "0 0 12px", fontSize: 14 }}>
              <strong>{quoteItem.title}</strong> ({quoteItem.sku})
            </p>
            <label style={{ display: "block", fontSize: 13, marginBottom: 8 }}>
              {quoteItem.leaf.bulkOnly ? "Bulk Quantity (MOQ)" : "Estimated Quantity"}
              <input value={qty} onChange={(e) => setQty(e.target.value)} style={{ width: "100%", padding: 8, marginTop: 4 }} />
            </label>
            <label style={{ display: "block", fontSize: 13, marginBottom: 12 }}>
              Delivery City / PIN
              <input value={cityPin} onChange={(e) => setCityPin(e.target.value)} placeholder="e.g. Agra 282001" style={{ width: "100%", padding: 8, marginTop: 4 }} />
            </label>
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button onClick={() => setQuoteItem(null)} style={{ padding: "8px 12px" }}>Close</button>
              <button
                onClick={() => {
                  alert(`Saved inquiry draft: ${quoteItem.sku} | Qty: ${qty} | Location: ${cityPin || "N/A"}`);
                  setQuoteItem(null);
                }}
                style={{ padding: "8px 12px", fontWeight: 700 }}
              >
                Confirm Draft
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}