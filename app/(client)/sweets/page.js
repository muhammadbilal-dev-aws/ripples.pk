"use client";
import { useState } from "react";
import { Gift, Search } from "lucide-react";
import MixBoxBuilder from "../../../components/client/MixBoxBuilder";
import SweetProductCard from "../../../components/client/SweetProductCard";
import ProductCardSkeleton from "../../../components/client/ProductCardSkeleton";
import { useStoreSettings } from "../../../context/StoreSettingsContext";
import { useProducts } from "../../../context/ProductsContext";

export default function SweetsPage() {
  const [search, setSearch] = useState("");
  const { sweetsProducts: products, loading, isLoaded } = useProducts();
  const { settings } = useStoreSettings();

  const filteredSweets = products.filter((sweet) =>
    `${sweet.name} ${sweet.tagline || ""} ${sweet.badge || ""}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  return (
    <main className="min-h-screen bg-royal-ivory">
      {/* Banner Section */}
      <section className="relative w-full overflow-hidden border-b-4 border-royal-gold bg-gradient-to-r from-royal-crimson to-royal-darkRed">
        {settings?.sweetsHeroBgImage ? (
          <div className="relative w-full h-44 sm:h-64 md:h-80 lg:h-96">
            <img
              src={settings.sweetsHeroBgImage}
              alt="Sweets Collection Banner"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="relative w-full h-32 sm:h-44 md:h-56 flex items-center justify-center bg-gradient-to-r from-royal-crimson via-royal-darkRed to-royal-crimson">
            <span className="font-serif text-xl sm:text-3xl font-bold text-royal-goldLight">
              Shahi Sweets Collection
            </span>
          </div>
        )}
      </section>

      <section className="border-b-2 border-royal-gold/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-5 md:mb-12 md:flex-row md:items-end">
            <div>
              <h2 className="font-serif text-3xl font-bold text-royal-darkRed sm:text-4xl">
                Our Fresh Traditional Menu
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-gray-500">
                Choose a weight for each sweet; prices update with your
                selection.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-royal-gold/30 bg-white px-4 py-2 text-xs font-medium text-gray-700 shadow-sm">
              <Gift className="text-royal-gold" size={17} />
              Normal, Fancy &amp; Tin packing available
            </div>
          </div>

          <label
            id="sweets-search"
            className="mb-8 flex max-w-xl items-center gap-3 rounded-2xl border border-royal-gold/40 bg-white px-4 py-3 shadow-sm focus-within:border-royal-crimson"
          >
            <Search className="text-gray-400" size={19} />
            <input
              type="search"
              value={search}
              onInput={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search sweets, ingredients, or badges"
              className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />
          </label>

          {loading && !isLoaded ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-8">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredSweets.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-8">
              {filteredSweets.map((product) => (
                <SweetProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-gray-500">
              No sweets match that search.
            </p>
          )}
        </div>
      </section>
      <MixBoxBuilder />
    </main>
  );
}
