"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  Beef,
  Droplet,
  Flame,
  MessageCircle,
  Search,
  ShieldCheck,
  Truck,
} from "lucide-react";
import FastFoodComboBuilder from "../../../components/client/FastFoodComboBuilder";
import FastFoodProductCard from "../../../components/client/FastFoodProductCard";
import ProductCardSkeleton from "../../../components/client/ProductCardSkeleton";
import { useStoreSettings } from "../../../context/StoreSettingsContext";
import { useProducts } from "../../../context/ProductsContext";
import { FAST_FOOD_CATEGORIES } from "../../../lib/fastfood";
import { DEFAULT_FASTFOOD_CONFIG } from "../../../lib/store-settings-defaults";

const categoryTitles = {
  all: "All Fast Food Delicacies",
  burgers: "Gourmet Burgers & Royal Sandwiches",
  "fried-chicken": "Crispy Fried Chicken & Pressure Broast",
  "rolls-shawarma": "Paratha Rolls & Authentic Shawarmas",
  "fries-wings": "Loaded Fries & Fiery Hot Wings",
  deals: "Royal Family Feast & Pizza Deals",
};

function inferFastFoodCategory(product) {
  const searchText = `${product.name || ""} ${product.tagline || ""}`.toLowerCase();
  if (/broast|fried chicken|crispy chicken|chicken piece/.test(searchText)) return "fried-chicken";
  if (/roll|shawarma|wrap|paratha/.test(searchText)) return "rolls-shawarma";
  if (/fries|wings|nugget|loaded/.test(searchText)) return "fries-wings";
  if (/deal|feast|pizza|combo|family/.test(searchText)) return "deals";
  return "burgers";
}

export default function FastFoodPage() {
  const { fastfoodProducts, loading, isLoaded } = useProducts();
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const { settings } = useStoreSettings();

  const products = useMemo(
    () =>
      fastfoodProducts.map((product) => ({
        ...product,
        id: product.id ? (String(product.id).startsWith("db-") ? product.id : `db-${product.id}`) : product.id,
        databaseProductId: product.id,
        category: inferFastFoodCategory(product),
        categoryLabel: "Fast Food",
        comboPrice: product.comboPrice ?? 200,
        comboLabel: product.comboLabel || "+ Fries & drink combo",
        badge: product.badge || "Freshly made",
        spice: product.spice ?? 1,
      })),
    [fastfoodProducts]
  );

  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.tagline || ""} ${product.badge || ""}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const [fastfoodConfig, setFastfoodConfig] = useState(
    settings?.fastfoodConfig || DEFAULT_FASTFOOD_CONFIG
  );

  useEffect(() => {
    if (settings?.fastfoodConfig) {
      setFastfoodConfig(settings.fastfoodConfig);
    }
  }, [settings?.fastfoodConfig]);

  useEffect(() => {
    let isMounted = true;
    async function loadFreshConfig() {
      try {
        const res = await fetch("/api/settings/fastfood", { cache: "no-store" });
        if (res.ok) {
          const cfg = await res.json();
          if (isMounted && cfg && cfg.hero) {
            setFastfoodConfig(cfg);
          }
        }
      } catch (_) {}
    }
    loadFreshConfig();
    return () => {
      isMounted = false;
    };
  }, []);

  const hero = fastfoodConfig?.hero || DEFAULT_FASTFOOD_CONFIG.hero;

  return (
    <main className="min-h-screen bg-royal-ivory">
      {/* Banner Section */}
      <section className="relative w-full overflow-hidden border-b-4 border-royal-gold bg-gradient-to-r from-royal-crimson to-royal-darkRed">
        {(hero.bgImage || settings?.fastfoodHeroBgImage) ? (
          <div className="relative w-full h-44 sm:h-64 md:h-80 lg:h-96">
            <img
              src={settings?.fastfoodHeroBgImage || hero.bgImage}
              alt="Fast Food Banner"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="relative w-full h-32 sm:h-44 md:h-56 flex items-center justify-center bg-gradient-to-r from-royal-crimson via-royal-darkRed to-royal-crimson">
            <span className="font-serif text-xl sm:text-3xl font-bold text-royal-goldLight">
              Royal Fast Food &amp; Delights
            </span>
          </div>
        )}
      </section>

      <section className="sticky top-20 z-30 border-b border-gray-100 bg-white py-4 shadow-sm md:top-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hide-scrollbar flex items-center gap-2 overflow-x-auto py-1 md:justify-center">
            {FAST_FOOD_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              const label =
                category.id === "all"
                  ? `All Items (${products.length})`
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

      <section className="bg-royal-ivory py-14 md:py-20" id="fastfood-catalog">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-bold text-royal-darkRed sm:text-3xl">
                {categoryTitles[activeCategory]}
              </h2>
              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Select portions, add a meal combo, and see the total update.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-xl border border-royal-gold/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-royal-crimson">
                Dispatched in 20-35 mins
              </span>
              <span className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                Direct WhatsApp ordering
              </span>
            </div>
          </div>

          <label className="mb-7 flex max-w-md items-center gap-3 rounded-xl border border-royal-gold/30 bg-white px-4 py-2.5 shadow-sm focus-within:border-royal-crimson">
            <Search className="text-gray-400" size={17} />
            <input
              type="search"
              value={search}
              onInput={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search burgers, rolls, fries..."
              className="w-full bg-transparent text-xs text-gray-800 outline-none placeholder:text-gray-400"
            />
          </label>

          {loading && !isLoaded ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 xl:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : visibleProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 xl:grid-cols-4">
              {visibleProducts.map((product) => (
                <FastFoodProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-gray-500">
              No fast food matches that search.
            </p>
          )}
        </div>
      </section>

      <FastFoodComboBuilder customConfig={fastfoodConfig} />

      <a
        href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(`Hi ${settings.storeName}, I want to order via WhatsApp!`)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order fast food on WhatsApp"
        className="fixed bottom-5 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-emerald-600 text-xl text-white shadow-2xl transition hover:scale-105 hover:bg-emerald-700 md:bottom-8 md:right-5 md:h-auto md:w-auto md:gap-2 md:px-5 md:py-3"
      >
        <MessageCircle size={23} />
        <span className="hidden text-xs font-bold sm:inline">
          WhatsApp Order
        </span>
      </a>
    </main>
  );
}
