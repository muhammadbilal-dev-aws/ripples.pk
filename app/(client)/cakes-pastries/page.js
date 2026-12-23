"use client";

import { useMemo, useState } from "react";
import { Cake, Gift, Search, Sparkles } from "lucide-react";
import BakeryProductCard from "../../../components/client/BakeryProductCard";
import ProductCardSkeleton from "../../../components/client/ProductCardSkeleton";
import CustomCakeBuilder from "../../../components/client/CustomCakeBuilder";
import { useStoreSettings } from "../../../context/StoreSettingsContext";
import { useProducts } from "../../../context/ProductsContext";

function normalizeCakeProduct(product) {
  const unitLabel = product.unit || "Pound";
  const isPound =
    unitLabel.toLowerCase().startsWith("lb") ||
    unitLabel.toLowerCase().startsWith("pound");
  return {
    ...product,
    id: product.id ? (String(product.id).startsWith("db-") ? product.id : `db-${product.id}`) : product.id,
    databaseProductId: product.id,
    category: "cakes-pastries",
    categoryLabel: isPound ? "Celebration Cake" : "Fresh Pastry",
    unit: unitLabel,
    unitLabel,
    selectedQty: isPound ? 2 : 1,
    minQty: isPound ? 2 : 1,
    badge: product.badge || (isPound ? "Freshly Baked" : "Daily Fresh"),
  };
}

export default function CakesPastriesPage() {
  const [search, setSearch] = useState("");
  const { cakesProducts, loading, isLoaded } = useProducts();
  const { settings } = useStoreSettings();

  const products = useMemo(
    () => cakesProducts.map(normalizeCakeProduct),
    [cakesProducts]
  );

  const filteredCakes = products.filter((item) =>
    `${item.name} ${item.tagline || ""} ${item.badge || ""}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return (
    <main className="min-h-screen bg-royal-ivory">
      {/* Banner Section */}
      <section className="relative w-full overflow-hidden border-b-4 border-royal-gold bg-gradient-to-r from-royal-crimson to-royal-darkRed">
        {settings?.cakesHeroBgImage ? (
          <div className="relative w-full h-44 sm:h-64 md:h-80 lg:h-96">
            <img
              src={settings.cakesHeroBgImage}
              alt="Cakes &amp; Pastries Banner"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="relative w-full h-32 sm:h-44 md:h-56 flex items-center justify-center bg-gradient-to-r from-royal-crimson via-royal-darkRed to-royal-crimson">
            <span className="font-serif text-xl sm:text-3xl font-bold text-royal-goldLight">
              Celebration Cakes &amp; Fresh Pastries
            </span>
          </div>
        )}
      </section>

      {/* Menu & Product Grid */}
      <section className="border-b-2 border-royal-gold/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 md:mb-12 md:flex-row md:items-end">
            <div>
              <h2 className="font-serif text-3xl font-bold text-royal-darkRed sm:text-4xl">
                Celebration Cakes &amp; Fresh Pastries
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-gray-500">
                Choose cake weight (Pounds) or pastry quantity; freshly prepared with pure dairy cream and Belgian cocoa.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-royal-gold/30 bg-white px-4 py-2 text-xs font-medium text-gray-700 shadow-sm">
              <Cake className="text-royal-gold" size={17} />
              Custom birthday &amp; wedding messages available
            </div>
          </div>

          <label
            id="cakes-search"
            className="mb-8 flex max-w-xl items-center gap-3 rounded-2xl border border-royal-gold/40 bg-white px-4 py-3 shadow-sm focus-within:border-royal-crimson"
          >
            <Search className="text-gray-400" size={19} />
            <input
              type="search"
              value={search}
              onInput={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search celebration cakes, fresh pastries, or flavors..."
              className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />
          </label>

          {loading && !isLoaded ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-8">
              {[...Array(8)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredCakes.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-8">
              {filteredCakes.map((product) => (
                <BakeryProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-gray-500">
              No cakes or pastries match that search.
            </p>
          )}
        </div>
      </section>

      {/* Interactive Custom Cake Builder */}
      <CustomCakeBuilder />
    </main>
  );
}

