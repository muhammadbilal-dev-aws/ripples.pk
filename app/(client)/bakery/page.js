"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Cake,
  Clock3,
  Search,
  ShieldCheck,
  Truck,
} from "lucide-react";
import BakeryProductCard from "../../../components/client/BakeryProductCard";
import ProductCardSkeleton from "../../../components/client/ProductCardSkeleton";
import { useStoreSettings } from "../../../context/StoreSettingsContext";
import { useProducts } from "../../../context/ProductsContext";
import {
  BAKERY_CATEGORIES,
} from "../../../lib/bakery";

const categoryTitles = {
  all: "All Bakery Items",
  "cakes-pastries": "Royal Cakes & Fresh Pastries",
  "biscuits-khatai": "Traditional Nan Khatai & Butter Cookies",
  "rusks-breads": "Tea Rusks & Artisan Fresh Breads",
  "patties-snacks": "Crispy Puff Patties & Savory Snacks",
};

function inferBakeryCategory(product) {
  const searchText = `${product.name || ""} ${product.tagline || ""}`.toLowerCase();
  if (/khatai|biscuit|cookie/.test(searchText)) return "biscuits-khatai";
  if (/rusk|bread|bakarkhani/.test(searchText)) return "rusks-breads";
  if (/patt|puff|snack/.test(searchText)) return "patties-snacks";
  return "cakes-pastries";
}

function normalizeDatabaseProduct(product) {
  const unitLabel = product.unit || "item";
  const isPound =
    unitLabel.toLowerCase().startsWith("lb") ||
    unitLabel.toLowerCase().startsWith("pound");
  return {
    ...product,
    id: `db-${product.id}`,
    databaseProductId: product.id,
    category: inferBakeryCategory(product),
    categoryLabel: "Bakery",
    unit: unitLabel,
    unitLabel,
    selectedQty: isPound ? 2 : 1,
    minQty: isPound ? 2 : 1,
    badge: product.badge || "Freshly made",
  };
}

export default function BakeryPage() {
  const { bakeryProducts, loading, isLoaded } = useProducts();
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const { settings } = useStoreSettings();

  const products = useMemo(() => {
    return bakeryProducts.map(normalizeDatabaseProduct);
  }, [bakeryProducts]);

  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.tagline} ${product.badge}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-royal-ivory">
      {/* Banner Section */}
      <section className="relative w-full overflow-hidden border-b-4 border-royal-gold bg-gradient-to-r from-royal-crimson to-royal-darkRed">
        {settings?.bakeryHeroBgImage ? (
          <div className="relative w-full h-44 sm:h-64 md:h-80 lg:h-96">
            <img
              src={settings.bakeryHeroBgImage}
              alt="Bakery Banner"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="relative w-full h-32 sm:h-44 md:h-56 flex items-center justify-center bg-gradient-to-r from-royal-crimson via-royal-darkRed to-royal-crimson">
            <span className="font-serif text-xl sm:text-3xl font-bold text-royal-goldLight">
              Artisanal Bakery &amp; Confectionery
            </span>
          </div>
        )}
      </section>

      <section className="sticky top-20 z-30 border-b border-gray-100 bg-white py-4 shadow-sm md:top-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hide-scrollbar flex items-center gap-2 overflow-x-auto py-1 md:justify-center">
            {BAKERY_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              const label =
                category.id === "all"
                  ? `All Bakery Items (${products.length})`
                  : category.label;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category.id)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs tracking-wide transition ${
                    active
                      ? "border-royal-crimson bg-royal-crimson font-bold text-white shadow-md"
                      : "border-gray-200 bg-royal-ivory font-semibold text-gray-600 hover:bg-royal-cream hover:text-royal-crimson"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="bakery-catalog" className="bg-royal-ivory py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-bold text-royal-darkRed sm:text-3xl">
                {categoryTitles[activeCategory]}
              </h2>
              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Adjust weight or pack size and see the price update.
              </p>
            </div>
            <span className="flex items-center gap-2 rounded-xl border border-royal-gold/30 bg-white px-3.5 py-2 text-xs font-semibold text-royal-crimson">
              <Cake className="text-royal-gold" size={16} />
              Custom celebration cakes available
            </span>
          </div>

          <label className="mb-7 flex max-w-md items-center gap-3 rounded-xl border border-royal-gold/30 bg-white px-4 py-2.5 shadow-sm focus-within:border-royal-crimson">
            <Search className="text-gray-400" size={17} />
            <input
              type="search"
              value={search}
              onInput={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search cakes, Nan Khatai, rusks..."
              className="w-full bg-transparent text-xs text-gray-800 outline-none placeholder:text-gray-400"
            />
          </label>

          {loading && !isLoaded ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 xl:grid-cols-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : visibleProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 xl:grid-cols-4">
              {visibleProducts.map((product) => (
                <BakeryProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center">
              <h3 className="font-serif text-lg font-bold text-gray-700">
                No bakery items found in this section
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                Try another category or search term.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="relative border-y-4 border-royal-gold bg-gradient-to-r from-royal-crimson via-royal-ruby to-royal-darkRed py-14 text-white md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {[
            [Clock3, "Pure Butter Craft", "Slow-baked with dairy butter and Desi Ghee."],
            [ShieldCheck, "Crisp Seal Packaging", "Moisture-barrier packs help preserve freshness."],
            [Cake, "Fresh Dairy Cream", "Celebration cakes made with dairy cream."],
            [Truck, "Royal Tea Gift Boxes", "Assorted bakery hampers for family and guests."],
          ].map(([Icon, title, description]) => (
            <div key={title} className="flex items-start gap-4">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-royal-goldLight">
                <Icon size={20} />
              </span>
              <span>
                <span className="block font-serif text-base font-bold text-royal-goldLight">
                  {title}
                </span>
                <span className="mt-1 block text-xs font-light leading-relaxed text-gray-200">
                  {description}
                </span>
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}