"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import {
  Search,
  X,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  Check,
  Loader2,
  Tag,
  Cake,
  UtensilsCrossed,
  Flame,
  Award,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useDeliveryLocation } from "../../context/DeliveryLocationContext";
import { useProducts } from "../../context/ProductsContext";
import { SWEETS_CATALOG } from "../../lib/sweets";
import { BAKERY_CATALOG } from "../../lib/bakery";
import { FAST_FOOD_CATALOG } from "../../lib/fastfood";

const CATEGORY_TABS = [
  { id: "all", label: "All Items" },
  { id: "sweets", label: "Barfi & Sweets" },
  { id: "cakes", label: "Cakes & Pastries" },
  { id: "bakery", label: "Bakery & Biscuits" },
  { id: "fastfood", label: "Fast Food" },
];

const POPULAR_SEARCH_TERMS = [
  "Khoya Barfi",
  "Nan Khatai",
  "Chocolate Cake",
  "Zinger",
  "Gulab Jamun",
  "Pista Malai",
  "Tea Rusks",
  "Broast",
];

function resolveProductCategoryGroup(product) {
  const cat = (product.category || "").toLowerCase();
  const cats = cat.split(",").map((c) => c.trim());
  const text = `${product.name || ""} ${product.tagline || ""} ${product.categoryLabel || ""}`.toLowerCase();

  if (cats.includes("barfi") && !cats.includes("sweets")) {
    return "barfi";
  }
  if (cats.includes("sweets") || cats.includes("barfi") || /barfi|mithai|laddu|jamun|halwa|khoya|cham cham|rasgulla|patisa|kalakand/i.test(text)) {
    return "sweets";
  }
  if (cats.includes("cakes-pastries") || cat === "cake" || cat === "pastry" || /cake|pastry|fudge|velvet|mousse|cheesecake/i.test(text)) {
    return "cakes";
  }
  if (cats.includes("fastfood") || cat === "burgers" || cat === "fried-chicken" || cat === "rolls-shawarma" || cat === "deals" || /burger|broast|shawarma|fries|pizza|zinger|wings/i.test(text)) {
    return "fastfood";
  }
  return "bakery";
}

function resolveProductPageUrl(group) {
  switch (group) {
    case "barfi":
      return "/barfi";
    case "sweets":
      return "/sweets";
    case "cakes":
      return "/cakes-pastries";
    case "fastfood":
      return "/fastfood";
    case "bakery":
    default:
      return "/bakery";
  }
}

export default function ProductSearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [addedIds, setAddedIds] = useState({});

  const { addToCart } = useCart();
  const { selectedCity } = useDeliveryLocation();
  const { products: contextProducts, loading: contextLoading } = useProducts();
  const inputRef = useRef(null);

  const loading = contextLoading && (!contextProducts || contextProducts.length === 0);

  // Combine DB products with default catalogs for comprehensive search
  const allProducts = useMemo(() => {
    const list = [];
    const seenNames = new Set();
    const sourceProducts = contextProducts && contextProducts.length > 0 ? contextProducts : [];

    // 1. Database products (have dynamic zone pricing)
    sourceProducts.forEach((p) => {
      const nameKey = (p.name || "").trim().toLowerCase();
      if (!seenNames.has(nameKey)) {
        seenNames.add(nameKey);
        const group = resolveProductCategoryGroup(p);
        list.push({
          id: p.id,
          databaseProductId: p.id,
          name: p.name,
          category: p.category || group,
          group,
          tagline: p.tagline || p.description || "",
          price: p.price ?? p.basePrice ?? 0,
          unit: p.unit || "item",
          badge: p.badge || "",
          image: p.image || "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=700&q=80",
          pageUrl: resolveProductPageUrl(group),
        });
      }
    });

    // 2. Fallback to static catalog only if database is completely empty
    if (sourceProducts.length === 0) {
      SWEETS_CATALOG.forEach((s) => {
        const nameKey = (s.name || "").trim().toLowerCase();
        if (!seenNames.has(nameKey)) {
          seenNames.add(nameKey);
          list.push({
            id: s.id,
            name: s.name,
            category: s.category || "sweets",
            group: "sweets",
            tagline: s.tagline || "",
            price: s.basePrice || 0,
            unit: s.unit || "kg",
            badge: s.badge || "Signature",
            image: s.image,
            pageUrl: s.category === "barfi" ? "/barfi" : "/sweets",
            isSweet: true,
          });
        }
      });

      BAKERY_CATALOG.forEach((b) => {
        const nameKey = (b.name || "").trim().toLowerCase();
        if (!seenNames.has(nameKey)) {
          seenNames.add(nameKey);
          const group = resolveProductCategoryGroup(b);
          list.push({
            id: b.id,
            name: b.name,
            category: b.category || group,
            group,
            tagline: b.tagline || "",
            price: b.basePrice || 0,
            unit: b.unit || "item",
            badge: b.badge || "Freshly Baked",
            image: b.image,
            pageUrl: resolveProductPageUrl(group),
          });
        }
      });

      FAST_FOOD_CATALOG.forEach((f) => {
        const nameKey = (f.name || "").trim().toLowerCase();
        if (!seenNames.has(nameKey)) {
          seenNames.add(nameKey);
          list.push({
            id: f.id,
            name: f.name,
            category: "fastfood",
            group: "fastfood",
            tagline: f.tagline || "",
            price: f.basePrice || 0,
            unit: "meal",
            badge: f.badge || "Best Seller",
            image: f.image,
            pageUrl: "/fastfood",
          });
        }
      });
    }

    return list;
  }, [contextProducts]);

  // Filter products by tab and query string
  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    return allProducts.filter((product) => {
      // Category tab match
      const matchesTab = activeTab === "all" || product.group === activeTab;
      if (!matchesTab) return false;

      // Search query match
      if (!q) return true;
      const haystack = `${product.name} ${product.tagline} ${product.category} ${product.badge} ${product.group}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [allProducts, query, activeTab]);

  // Auto-focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery("");
      setActiveTab("all");
    }
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();

    const unitStr = String(product.unit || "").toLowerCase();
    const isCake = unitStr.startsWith("pound") || unitStr.startsWith("lb");
    const defaultPound = isCake ? 2 : undefined;
    const name = isCake ? `${product.name} (2 Pound)` : product.name;

    addToCart({
      id: isCake ? `cake-${product.id}-2` : product.id,
      name,
      price: product.price,
      basePrice: product.price,
      productId: product.databaseProductId || null,
      unit: product.unit || "item",
      qty: 1,
      image: product.image,
      category: product.category,
      badge: product.badge,
      isSweet: product.group === "sweets",
      kg: product.group === "sweets" ? 1 : undefined,
      isCake,
      pound: defaultPound,
    });

    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1800);
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-start justify-center bg-black/75 p-3 sm:p-5 pt-8 sm:pt-14 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-hidden rounded-3xl border border-royal-gold/40 bg-white shadow-2xl flex flex-col animate-in fade-in zoom-in-95"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-search-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex-shrink-0 border-b border-royal-gold/20 bg-gradient-to-r from-royal-darkRed to-royal-crimson px-5 py-3.5 sm:px-6 sm:py-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-royal-goldBright shadow-inner">
                <Search size={19} />
              </span>
              <div>
                <h3 id="product-search-title" className="font-serif text-base sm:text-lg font-bold tracking-wide">
                  Search All Products
                </h3>
                <p className="text-[11px] text-royal-cream/80">
                  Search fresh Barfi, Sweets, Cakes, Pastries, Bakery &amp; Fast Food
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="rounded-full p-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Search Bar Input */}
        <div className="flex-shrink-0 border-b border-gray-100 bg-gray-50/70 p-3 sm:p-4">
          <div className="relative">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product name, ingredient, or craving (e.g. Barfi, Chocolate Cake, Zinger, Khatai)..."
              className="w-full rounded-2xl border border-gray-200 bg-white py-2.5 pl-10 pr-9 text-xs sm:text-sm text-gray-900 placeholder-gray-400 shadow-sm focus:border-royal-crimson focus:outline-none focus:ring-2 focus:ring-royal-crimson/20"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:text-gray-600"
              >
                <X size={14} />
              </button>
            ) : loading ? (
              <Loader2 size={16} className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-royal-crimson" />
            ) : null}
          </div>

          {/* Category Tabs */}
          <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 text-xs hide-scrollbar">
            {CATEGORY_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-3 py-1 font-semibold transition flex-shrink-0 text-[11px] sm:text-xs ${
                    active
                      ? "bg-royal-crimson text-white shadow-sm"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-royal-gold hover:bg-royal-ivory/50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Quick Popular Searches Tags (when search is empty) */}
          {!query && (
            <div className="mt-2.5 flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                Trending:
              </span>
              {POPULAR_SEARCH_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-full bg-white border border-gray-200 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-medium text-gray-600 hover:border-royal-crimson hover:text-royal-crimson transition shadow-2xs"
                >
                  {term}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Results Body */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5">
          {/* Result Count Status */}
          <div className="mb-3 flex items-center justify-between text-xs text-gray-500">
            <span>
              {query ? (
                <>
                  Found <strong className="text-royal-darkRed">{filteredProducts.length}</strong> items matching &ldquo;{query}&rdquo;
                </>
              ) : (
                <>
                  Showing <strong>{filteredProducts.length}</strong> popular products across all categories
                </>
              )}
            </span>
            {selectedCity && (
              <span className="text-[10px] text-gray-400">
                Prices for <strong>{selectedCity}</strong>
              </span>
            )}
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredProducts.map((product) => {
                const isAdded = addedIds[product.id];
                return (
                  <div
                    key={`${product.group}-${product.id}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-2.5 sm:p-3 shadow-xs hover:border-royal-gold/60 hover:shadow-md transition"
                  >
                    <Link
                      href={product.pageUrl}
                      onClick={onClose}
                      className="flex items-center gap-3 flex-1 min-w-0"
                    >
                      <div className="relative h-14 w-14 sm:h-16 sm:w-16 flex-shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="rounded-md bg-royal-crimson/10 px-1.5 py-0.2 text-[9px] font-bold uppercase tracking-wider text-royal-crimson">
                            {product.group === "sweets" ? "Mithai" : product.group === "cakes" ? "Cake" : product.group === "fastfood" ? "Fast Food" : "Bakery"}
                          </span>
                        </div>

                        <h4 className="font-serif text-xs sm:text-sm font-bold text-royal-darkRed group-hover:text-royal-crimson transition truncate">
                          {product.name}
                        </h4>

                        {product.tagline && (
                          <p className="text-[10px] sm:text-[11px] text-gray-400 truncate mt-0.5">
                            {product.tagline}
                          </p>
                        )}

                        <div className="mt-1 flex items-baseline gap-1">
                          <span className="text-xs sm:text-sm font-bold text-royal-charcoal">
                            Rs. {product.price?.toLocaleString()}
                          </span>
                          {product.unit && (
                            <span className="text-[10px] text-gray-400">
                              / {product.unit}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>

                    {/* Quick Add to Cart button */}
                    <button
                      type="button"
                      onClick={(e) => handleAddToCart(product, e)}
                      className={`flex-shrink-0 flex items-center justify-center gap-1 rounded-xl px-2.5 py-2 text-xs font-semibold transition active:scale-95 shadow-xs ${
                        isAdded
                          ? "bg-emerald-600 text-white"
                          : "border border-royal-crimson/30 bg-royal-crimson text-white hover:bg-royal-darkRed"
                      }`}
                      title={`Add ${product.name} to cart`}
                    >
                      {isAdded ? (
                        <>
                          <Check size={13} className="text-white" />
                          <span className="hidden sm:inline text-[11px]">Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={13} />
                          <span className="text-[11px]">+ Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center text-gray-500">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-royal-ivory text-royal-gold mb-3">
                <Search size={24} />
              </div>
              <h4 className="font-serif text-sm sm:text-base font-bold text-royal-darkRed">
                No products found matching &ldquo;{query}&rdquo;
              </h4>
              <p className="mt-1 text-xs text-gray-400 max-w-sm mx-auto">
                Try searching for general keywords like &ldquo;Barfi&rdquo;, &ldquo;Cake&rdquo;, &ldquo;Zinger&rdquo;, &ldquo;Laddu&rdquo;, or &ldquo;Khatai&rdquo;.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 border-t border-gray-100 bg-gray-50/90 px-5 py-3 flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-1.5 text-[11px]">
            <Sparkles size={13} className="text-royal-gold" />
            <span>Click any item to view details or add directly to cart.</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

