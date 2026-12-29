"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import BoutiqueProductCard from "./BoutiqueProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";
import { useProducts } from "../../context/ProductsContext";
import { useStoreSettings } from "../../context/StoreSettingsContext";
import { SWEETS_CATALOG } from "../../lib/sweets";
import { BAKERY_CATALOG } from "../../lib/bakery";

const ALL_CATEGORIES = [
  { id: "all", label: "All Pieces" },
  { id: "scented-candles", label: "Scented Candles" },
  { id: "home-fragrance", label: "Home Fragrance" },
  { id: "diffusers-oils", label: "Diffusers & Oils" },
  { id: "personal-fragrance", label: "Personal Fragrance" },
  { id: "lifestyle-decor", label: "Lifestyle & Decor" },
  { id: "gifts-accessories", label: "Gifts & Accessories" },
];

export default function CollectionPage({
  eyebrow,
  title,
  subtitle,
  bannerKey,
  defaultBannerImage,
  categoryFilterIds = [],
  categoryLabel = "Signature Collection",
  showCategoryFilters = false,
}) {
  const { products, loading } = useProducts();
  const { settings } = useStoreSettings();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const bannerImage = settings?.[bannerKey] || defaultBannerImage;

  const baseCatalog = useMemo(() => {
    if (products && products.length > 0) return products;
    return [...SWEETS_CATALOG, ...BAKERY_CATALOG];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = [...baseCatalog];

    // Page-level category filter (when not Shop All)
    if (categoryFilterIds.length > 0) {
      const matched = list.filter((item) => {
        const cats = String(item.category || "")
          .toLowerCase()
          .split(",")
          .map((c) => c.trim());
        return categoryFilterIds.some((id) => cats.includes(id));
      });
      // Fallback to sample catalog if no DB products are tagged with this category yet
      if (matched.length > 0) {
        list = matched;
      }
    } else if (selectedCategory !== "all") {
      const matched = list.filter((item) =>
        String(item.category || "")
          .toLowerCase()
          .split(",")
          .map((c) => c.trim())
          .includes(selectedCategory)
      );
      list = matched;
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (item) =>
          (item.name || "").toLowerCase().includes(q) ||
          (item.tagline || "").toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortBy === "price-asc") {
      list.sort((a, b) => Number(a.basePrice || 0) - Number(b.basePrice || 0));
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => Number(b.basePrice || 0) - Number(a.basePrice || 0));
    }

    return list;
  }, [baseCatalog, categoryFilterIds, selectedCategory, searchQuery, sortBy]);

  return (
    <main className="min-h-screen bg-ripple-ivory text-ripple-espresso">
      {/* Editorial Hero Banner */}
      <section className="relative h-[42vh] min-h-[300px] max-h-[460px] w-full overflow-hidden bg-ripple-espresso">
        <img
          src={bannerImage}
          alt={title}
          className="h-full w-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/85 via-[#1A1614]/45 to-[#1A1614]/25" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
          <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-ripple-bronzeLight">
            {eyebrow}
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl lg:text-[52px] font-normal leading-[1.15] text-white">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-[15px] font-normal leading-[1.7] text-ripple-cream/90">
            {subtitle}
          </p>
        </div>
      </section>

      {/* Filter & Controls Bar */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-ripple-beige pb-6 mb-8">
          {showCategoryFilters && (
            <div className="hide-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 pb-1">
              {ALL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                    selectedCategory === cat.id
                      ? "bg-ripple-espresso text-white"
                      : "border border-ripple-beige bg-white text-ripple-charcoal hover:border-ripple-bronze"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search
                size={15}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-ripple-taupe"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scents, notes, or vessels..."
                className="w-full rounded-full border border-ripple-beige bg-white pl-10 pr-4 py-2.5 text-xs sm:text-sm text-ripple-espresso placeholder:text-ripple-taupe focus:border-ripple-bronze focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <span className="text-xs text-ripple-taupe">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "piece" : "pieces"}
              </span>

              <div className="flex items-center gap-2">
                <SlidersHorizontal size={14} className="text-ripple-bronze" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  className="rounded-full border border-ripple-beige bg-white px-4 py-2 text-xs font-medium text-ripple-espresso focus:border-ripple-bronze focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {loading && filteredProducts.length === 0 ? (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {filteredProducts.map((product, idx) => (
              <BoutiqueProductCard
                key={`${product.id}-${idx}`}
                product={product}
                categoryLabel={categoryLabel}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-ripple-beige bg-white p-12 text-center">
            <p className="font-serif text-2xl text-ripple-espresso">
              No pieces matched your selection
            </p>
            <p className="mt-2 text-sm text-ripple-taupe">
              Try clearing your search or exploring all collections.
            </p>
            <Link
              href="/shop"
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ripple-espresso px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-white hover:bg-ripple-bronze transition-colors"
            >
              View All Pieces <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
