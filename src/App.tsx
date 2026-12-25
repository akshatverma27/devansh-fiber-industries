import { useMemo, useState } from "react";
import {
  buildSlotsForLeaf,
  CATALOG_LEAVES,
  type CatalogSlot,
  type CategoryGroup,
  type CategoryLeaf,
  type VisualKind,
} from "./data/catalog";
import "./index.css";

const SHOP_LOGO = "/images/shop-logo.jpeg";
const ALSTONE_LOGO = "/images/alstone-logo.jpeg";
const SHOP_WHATSAPP = "919412040584";
const SHOP_PHONE = "+919997030555";
const COMMON_SUMMARY =
  "Fiber Doors , Fiber Door Frame (Chaukhat) , Fiber Sheet (Nalidar) , Bath Tubs , Flower Pot & Alstone(WPC)";

const SLOGANS = {
  welcome: "काम एक नंबर, भरोसा पीढ़ियों का।",
  aboveCategories: "ठेकेदार की पहली पसंद, घरवाले का पक्का भरोसा।",
  belowLoadMore: "सस्ता नहीं, टिकाऊ माल — यही असली बचत।",
} as const;

const GROUPS: ("All" | CategoryGroup)[] = [
  "All",
  "Fiber Doors",
  "Fiber Sheets",
  "Fiber Bath Tubs",
  "Fiber Door Frame (Fiber Chaukhat)",
  "Flower Pots (Bulk Only)",
  "Alstone Products (WPC)",
];

const GROUP_HINDI: Record<"All" | CategoryGroup, string> = {
  All: "सभी सामान",
  "Fiber Doors": "फाइबर दरवाज़े",
  "Fiber Sheets": "फाइबर शीट",
  "Fiber Bath Tubs": "बाथ टब",
  "Fiber Door Frame (Fiber Chaukhat)": "फाइबर चौखट",
  "Flower Pots (Bulk Only)": "थोक गमले",
  "Alstone Products (WPC)": "अल्स्टोन WPC",
};

function CategoryIcon({ kind }: { kind: VisualKind }) {
  switch (kind) {
    case "door":
      return (
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2">
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <circle cx="15.5" cy="12" r="1.2" fill="#b45309" />
        </svg>
      );
    case "frame":
      return (
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2.4">
          <path d="M4 21V4h16v17" />
          <path d="M8 21V8h8v13" strokeDasharray="3 2" />
        </svg>
      );
    case "sheet":
      return (
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2">
          <path d="M3 8c2-3 4-3 6 0s4 3 6 0 4-3 6 0" />
          <path d="M3 16c2-3 4-3 6 0s4 3 6 0 4-3 6 0" />
        </svg>
      );
    case "tub":
      return (
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2">
          <path d="M4 12h16v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-4Z" />
          <path d="M6 12V6a2 2 0 0 1 4 0" />
        </svg>
      );
    case "pot":
      return (
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2">
          <path d="M5 7h14l-2 12H7L5 7Z" />
          <path d="M4 4h16v3H4z" />
        </svg>
      );
    case "wpc":
      return (
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9 4v16M15 4v16" />
        </svg>
      );
  }
}

export default function App() {
  const [lang, setLang] = useState<"both" | "hi" | "en">("both");
  const [selectedGroup, setSelectedGroup] = useState<"All" | CategoryGroup>("All");
  const [activeLeafId, setActiveLeafId] = useState<string>(CATALOG_LEAVES[0].id);
  const [visibleCount, setVisibleCount] = useState<number>(12);
  const [imageStage, setImageStage] = useState<Record<string, number>>({});
  const [imageFailed, setImageFailed] = useState<Record<string, boolean>>({});
  const [lightboxItem, setLightboxItem] = useState<{
    leaf: CategoryLeaf;
    slot: CatalogSlot;
    src: string;
  } | null>(null);
  const [showWelcomeShop, setShowWelcomeShop] = useState<boolean>(true);
  const [showShopLightbox, setShowShopLightbox] = useState<boolean>(false);
  const [shopPhotoMissing, setShopPhotoMissing] = useState<boolean>(false);
  const [logoMissing, setLogoMissing] = useState<boolean>(false);
  const [alstoneLogoMissing, setAlstoneLogoMissing] = useState<boolean>(false);

  const alstoneAllLeaf = useMemo<CategoryLeaf>(() => {
    const alstoneLeaves = CATALOG_LEAVES.filter(
      (l) => l.group === "Alstone Products (WPC)"
    );
    const totalAlstoneSlots = alstoneLeaves.reduce(
      (sum, item) => sum + item.slotCount,
      0
    );
    const baseLeaf = alstoneLeaves[0] ?? CATALOG_LEAVES[0];
    return {
      ...baseLeaf,
      id: "alstone-all-products",
      group: "Alstone Products (WPC)",
      name: "All Alstone(WPC) Product",
      hindiName: "सभी अल्स्टोन (WPC) उत्पाद",
      shortLabel: "All Alstone(WPC) Product",
      subtitle: "Doors, frames, boards, louvers & designer WPC series",
      slotCount: totalAlstoneSlots || 5,
      stockNote: undefined,
    };
  }, []);

  const visibleLeaves = useMemo(() => {
    if (selectedGroup === "All") {
      return [
        ...CATALOG_LEAVES.filter((l) => l.group !== "Alstone Products (WPC)"),
        alstoneAllLeaf,
      ];
    }
    if (selectedGroup === "Alstone Products (WPC)") {
      return [alstoneAllLeaf];
    }
    return CATALOG_LEAVES.filter((l) => l.group === selectedGroup);
  }, [selectedGroup, alstoneAllLeaf]);

  const activeLeaf = useMemo(
    () =>
      visibleLeaves.find((l) => l.id === activeLeafId) ??
      visibleLeaves[0] ??
      CATALOG_LEAVES[0],
    [visibleLeaves, activeLeafId]
  );

  const slots = useMemo(() => buildSlotsForLeaf(activeLeaf), [activeLeaf]);
  const shownSlots = slots.slice(0, visibleCount);
  const isAlstoneSelected =
    selectedGroup === "Alstone Products (WPC)" ||
    activeLeaf.group === "Alstone Products (WPC)";

  const getSlotSrc = (slot: CatalogSlot) => {
    const candidates = [slot.imagePath, ...(slot.fallbackImagePaths ?? [])];
    const stage = imageStage[slot.sku] ?? 0;
    return candidates[Math.min(stage, candidates.length - 1)];
  };

  const handleSlotImageError = (slot: CatalogSlot) => {
    const candidates = [slot.imagePath, ...(slot.fallbackImagePaths ?? [])];
    const currentStage = imageStage[slot.sku] ?? 0;
    if (currentStage + 1 < candidates.length) {
      setImageStage((prev) => ({ ...prev, [slot.sku]: currentStage + 1 }));
    } else {
      setImageFailed((prev) => ({ ...prev, [slot.sku]: true }));
    }
  };

  const sendDirectWhatsAppQuote = (slot: CatalogSlot) => {
    const text = encodeURIComponent(
      `Namaste Verma ji, mujhe ${activeLeaf.name} ki catalog & rate chahiye. (${slot.designNumber})`
    );
    window.open(
      `https://wa.me/${SHOP_WHATSAPP}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const enterCatalog = () => {
    setShowWelcomeShop(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  if (showWelcomeShop && !shopPhotoMissing) {
    return (
      <div className="welcome-screen">
        <div className="welcome-card">
          <img
            src="/images/shop-front.webp"
            alt="Devansh Fiber Industries shop front — देवांश फाइबर इण्डस्ट्रीज़"
            onError={() => setShopPhotoMissing(true)}
          />
          <div className="welcome-overlay">
            <span className="welcome-badge">देवांश फाइबर इण्डस्ट्रीज़ (वर्मा)</span>
            <div className="welcome-brand-row">
              {!logoMissing && (
                <img
                  className="welcome-logo"
                  src={SHOP_LOGO}
                  alt="Devansh Fiber Industries Logo"
                  onError={() => setLogoMissing(true)}
                />
              )}
              <h1>Devansh Fiber Industries</h1>
            </div>
            <p>{COMMON_SUMMARY}</p>
            <p className="slogan-welcome">{SLOGANS.welcome}</p>
            <button type="button" className="enter-btn" onClick={enterCatalog}>
              {lang === "hi" ? "सामान व रेट देखें →" : "Enter Catalog / सामान देखें →"}
            </button>
          </div>
        </div>

        <div className="sticky-bar">
          <a className="btn-call" href={`tel:${SHOP_PHONE}`}>
            Call Shop / फ़ोन करें
          </a>
          <a
            className="btn-wa"
            href={`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(
              "Namaste Devansh Fiber Industries, mujhe catalog & rate chahiye."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Quote
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        {!shopPhotoMissing && (
          <div className="shop-banner">
            <img
              src="/images/shop-front.webp"
              alt="Devansh Fiber Industries shop front — देवांश फाइबर इण्डस्ट्रीज़"
              onClick={() => setShowShopLightbox(true)}
              onError={() => setShopPhotoMissing(true)}
            />
            <div className="shop-banner-caption">
              <div>
                <strong>देवांश फाइबर इण्डस्ट्रीज़ (वर्मा)</strong>
                <span>
                  {lang === "hi"
                    ? "दुकान पहचानें • दरवाज़े, चौखट, नालीदार शीट व WPC"
                    : `Recognize Our Shop • ${COMMON_SUMMARY}`}
                </span>
              </div>
              <button
                type="button"
                className="shop-view-btn"
                onClick={() => setShowShopLightbox(true)}
              >
                {lang === "hi" ? "बड़ा देखें" : "View Shop"}
              </button>
            </div>
          </div>
        )}

        <div className="brand-row">
          <div className="brand-id">
            {!logoMissing && (
              <img
                src={SHOP_LOGO}
                alt="Devansh Fiber Industries Logo"
                className="brand-logo"
                onError={() => setLogoMissing(true)}
              />
            )}
            <div>
              <h1 className="brand-title">Devansh Fiber Industries</h1>
              <p className="brand-sub">
                {lang !== "en" && "देवांश फाइबर इंडस्ट्रीज़ • "}
                {COMMON_SUMMARY}
              </p>
            </div>
          </div>

          <div className="lang-toggle" aria-label="Language">
            <button
              type="button"
              className={lang === "both" ? "active" : ""}
              onClick={() => setLang("both")}
            >
              हिंदी + EN
            </button>
            <button
              type="button"
              className={lang === "hi" ? "active" : ""}
              onClick={() => setLang("hi")}
            >
              हिंदी
            </button>
            <button
              type="button"
              className={lang === "en" ? "active" : ""}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>
        </div>

        <p className="slogan-strip">{SLOGANS.aboveCategories}</p>

        <div className="rail-label">
          {lang === "hi" ? "श्रेणी चुनें" : "1. Category / श्रेणी"}
        </div>
        <div className="scroll-rail">
          {GROUPS.map((group) => (
            <button
              type="button"
              key={group}
              className={`chip-btn ${selectedGroup === group ? "active" : ""}`}
              onClick={() => {
                setSelectedGroup(group);
                setVisibleCount(12);
                if (group === "Alstone Products (WPC)") {
                  setActiveLeafId(alstoneAllLeaf.id);
                  return;
                }
                const first =
                  group === "All"
                    ? CATALOG_LEAVES.find((l) => l.group !== "Alstone Products (WPC)")
                    : CATALOG_LEAVES.find((l) => l.group === group);
                if (first) setActiveLeafId(first.id);
              }}
            >
              {lang === "hi"
                ? GROUP_HINDI[group]
                : lang === "en"
                  ? group
                  : `${group} • ${GROUP_HINDI[group]}`}
            </button>
          ))}
        </div>

        <div className="rail-label">
          {lang === "hi" ? "डिज़ाइन प्रकार चुनें" : "2. Sub-Category / प्रकार"}
        </div>
        <div className="scroll-rail">
          {visibleLeaves.map((leaf) => (
            <button
              type="button"
              key={leaf.id}
              className={`chip-btn ${leaf.id === activeLeaf.id ? "active" : ""}`}
              onClick={() => {
                setActiveLeafId(leaf.id);
                setVisibleCount(12);
              }}
            >
              {lang === "hi" ? leaf.hindiName : leaf.shortLabel} ({leaf.slotCount})
            </button>
          ))}
        </div>
      </header>

      {activeLeaf.bulkOnly && (
        <div className="banner bulk">
          <strong>थोक / Bulk Order Only:</strong> {activeLeaf.moqNote}
        </div>
      )}

      {isAlstoneSelected && (
        <div className="brand-showcase-strip">
          {!alstoneLogoMissing && (
            <img
              src={ALSTONE_LOGO}
              alt="Alstone WPC & Silicone Logo"
              className="alstone-badge-logo"
              onError={() => setAlstoneLogoMissing(true)}
            />
          )}
          <div className="brand-showcase-copy">
            <strong>Alstone WPC &amp; Silicone</strong>
            <span>
              {lang === "hi"
                ? "दरवाज़े, चौखट, बोर्ड, लूवर्स व डिज़ाइनर WPC रेंज"
                : "Doors, frames, boards, louvers & designer WPC series"}
            </span>
          </div>
        </div>
      )}

      <div className="section-head">
        <h2>{lang === "hi" ? activeLeaf.hindiName : activeLeaf.name}</h2>
        <span>{activeLeaf.subtitle}</span>
      </div>

      <main className="grid">
        {shownSlots.map((slot) => {
          const isFallbackIcon = Boolean(imageFailed[slot.sku]);
          const currentSrc = getSlotSrc(slot);
          return (
            <article className="card" key={slot.sku}>
              <div className="card-visual">
                {!isFallbackIcon ? (
                  <>
                    <img
                      src={currentSrc}
                      alt={slot.title}
                      loading="lazy"
                      onClick={() =>
                        setLightboxItem({ leaf: activeLeaf, slot, src: currentSrc })
                      }
                      onError={() => handleSlotImageError(slot)}
                    />
                    <button
                      type="button"
                      className="card-view-btn"
                      onClick={() =>
                        setLightboxItem({ leaf: activeLeaf, slot, src: currentSrc })
                      }
                    >
                      {lang === "hi" ? "बड़ा देखें" : "View Big"}
                    </button>
                  </>
                ) : (
                  <div className="placeholder-art">
                    <CategoryIcon kind={activeLeaf.kind} />
                    <span className="placeholder-tag">{slot.designNumber}</span>
                  </div>
                )}
              </div>
              <div className="card-body">
                <h3 className="card-title">
                  {lang === "hi"
                    ? `${activeLeaf.hindiName} • ${slot.designNumber}`
                    : slot.title}
                </h3>
                {lang === "both" && (
                  <div className="card-hindi">{activeLeaf.hindiName}</div>
                )}
                <button
                  type="button"
                  className={`quote-btn ${activeLeaf.bulkOnly ? "bulk" : ""}`}
                  onClick={() => sendDirectWhatsAppQuote(slot)}
                >
                  {activeLeaf.bulkOnly
                    ? lang === "hi"
                      ? "थोक रेट पूछें"
                      : "Bulk Rate / थोक रेट"
                    : lang === "hi"
                      ? "रेट पूछें"
                      : "Get Rate / रेट पूछें"}
                </button>
              </div>
            </article>
          );
        })}
      </main>

      {visibleCount < slots.length && (
        <div className="load-more-wrap">
          <button
            type="button"
            className="load-more-btn"
            onClick={() =>
              setVisibleCount((c) => Math.min(c + 12, slots.length))
            }
          >
            {lang === "hi"
              ? `और डिज़ाइन देखें (${slots.length - visibleCount} बाकी)`
              : `Show More Designs (${slots.length - visibleCount} left)`}
          </button>
        </div>
      )}

      <p className="slogan-footer">{SLOGANS.belowLoadMore}</p>

      <div className="sticky-bar">
        <a className="btn-call" href={`tel:${SHOP_PHONE}`}>
          Call Shop / फ़ोन करें
        </a>
        <a
          className="btn-wa"
          href={`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(
            `Namaste Verma ji, mujhe ${activeLeaf.name} ki catalog & rate chahiye.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp Quote
        </a>
      </div>

      {showShopLightbox && (
        <div className="modal-backdrop" onClick={() => setShowShopLightbox(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginTop: 0, marginBottom: 10 }}>
              देवांश फाइबर इण्डस्ट्रीज़ (वर्मा)
            </h3>
            <img
              className="lightbox-img"
              src="/images/shop-front.webp"
              alt="Devansh Fiber Industries storefront"
            />
            <div className="modal-actions" style={{ marginTop: 12 }}>
              <button type="button" onClick={() => setShowShopLightbox(false)}>
                {lang === "hi" ? "बंद करें" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}

      {lightboxItem && (
        <div className="modal-backdrop" onClick={() => setLightboxItem(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginTop: 0, marginBottom: 4 }}>
              {lightboxItem.leaf.name}
            </h3>
            <p style={{ margin: "0 0 10px", color: "#52525b", fontWeight: 600 }}>
              {lightboxItem.slot.designNumber} • {lightboxItem.slot.sku}
            </p>
            <img
              className="lightbox-img"
              src={lightboxItem.src}
              alt={lightboxItem.slot.title}
            />
            <div className="modal-actions" style={{ marginTop: 12 }}>
              <button type="button" onClick={() => setLightboxItem(null)}>
                {lang === "hi" ? "बंद करें" : "Close"}
              </button>
              <button
                type="button"
                onClick={() => sendDirectWhatsAppQuote(lightboxItem.slot)}
                style={{
                  background: "#15803d",
                  color: "#fff",
                  border: 0,
                }}
              >
                WhatsApp Rate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}