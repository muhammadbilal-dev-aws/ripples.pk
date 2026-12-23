"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, Award, Crown, ShoppingBag } from "lucide-react";
import SweetProductCard from "../../../components/client/SweetProductCard";
import ProductCardSkeleton from "../../../components/client/ProductCardSkeleton";
import { useCart } from "../../../context/CartContext";
import { useStoreSettings } from "../../../context/StoreSettingsContext";
import { useProducts } from "../../../context/ProductsContext";

const barfiImage =
  "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=900&q=85";

const flagshipBarfi = {
  id: "barfi-flagship",
  name: "Eminabadi Special Khoya Barfi",
  tagline:
    "The original legendary recipe with soft khoya, cardamom, and pistachios.",
  basePrice: 1400,
  category: "barfi",
  unit: "kg",
  image: barfiImage,
  badge: "Classic Recipe",
};

const barfiVariants = [
  flagshipBarfi,
  {
    id: "barfi-pista-malai",
    name: "Pista Malai Khoya Barfi",
    tagline:
      "Layered khoya with roasted pistachios, almonds, and delicate silver wark.",
    basePrice: 1600,
    category: "barfi",
    unit: "kg",
    image: barfiImage,
    badge: "Nutty Crunch",
  },
  {
    id: "barfi-shadi-box",
    name: "Royal Shadi Barfi Box",
    tagline:
      "A special wedding batch, ready for gold-embossed gift packaging.",
    basePrice: 1800,
    category: "barfi",
    unit: "kg",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=85",
    badge: "Shadi Special",
  },
];

const craftSteps = [
  {
    number: "01",
    title: "Pure Buffalo Milk",
    description:
      "Sourced fresh each morning from local dairy farms, with no synthetic additives.",
  },
  {
    number: "02",
    title: "Slow-Fire Simmering",
    description:
      "Reduced gently in wide copper pans until it becomes rich, velvety khoya.",
  },
  {
    number: "03",
    title: "Desi Ghee & Spices",
    description:
      "Blended with aromatic green cardamom and authentic Punjabi Desi Ghee.",
  },
  {
    number: "04",
    title: "Pistachio Finish",
    description:
      "Cut into royal squares and finished with roasted pistachios.",
  },
];

export default function BarfiPage() {
  const { barfiProducts: products, loading, isLoaded } = useProducts();
  const { addToCart } = useCart();
  const { settings } = useStoreSettings();

  function addFlagshipToCart() {
    const itemToAdd = products[0] || flagshipBarfi;
    addToCart({
      id: String(itemToAdd.id),
      name: itemToAdd.name,
      basePrice: Number(itemToAdd.basePrice),
      image: itemToAdd.image,
      qty: 1,
      kg: 1,
      unit: itemToAdd.unit || "kg",
      isSweet: true,
      isMixBox: false,
      packing: "Normal",
      packingExtra: 0,
    });
  }

  return (
    <main className="min-h-screen bg-royal-ivory">
      {/* Banner Section */}
      <section className="relative w-full overflow-hidden border-b-4 border-royal-gold bg-gradient-to-r from-royal-crimson to-royal-darkRed">
        {settings?.barfiHeroBgImage ? (
          <div className="relative w-full h-44 sm:h-64 md:h-80 lg:h-96">
            <img
              src={settings.barfiHeroBgImage}
              alt="Eminabadi Barfi Banner"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="relative w-full h-32 sm:h-44 md:h-56 flex items-center justify-center bg-gradient-to-r from-royal-crimson via-royal-darkRed to-royal-crimson">
            <span className="font-serif text-xl sm:text-3xl font-bold text-royal-goldLight">
              The Eminabadi Barfi
            </span>
          </div>
        )}
      </section>

      {/* Signature Barfi Varieties (Products) */}
      <section className="bg-royal-ivory py-16 md:py-20" id="varieties">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-royal-crimson">
                Handcrafted in Eminabad
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-royal-darkRed sm:text-4xl">
                Signature Barfi Varieties
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-xl border border-royal-gold/30 bg-white px-3.5 py-2 text-xs font-semibold text-royal-crimson">
              <Award className="text-royal-gold" size={16} />
              Available in gift packing
            </span>
          </div>

          {loading && !isLoaded ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-3xl border border-royal-gold/30 bg-white p-12 text-center shadow-sm">
              <p className="font-serif text-lg font-bold text-royal-darkRed">
                No products found in this category.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Add products from Admin and select the &ldquo;Barfi&rdquo; category to display them here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <SweetProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Our Secret to the Royal Taste (Moved after products) */}
      <section className="border-t border-royal-gold/20 bg-white py-16" id="craftsmanship">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="rounded-full bg-royal-crimson/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-royal-crimson">
              {settings?.barfiSecretBadge || "Artisanal Process"}
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-royal-darkRed sm:text-4xl">
              {settings?.barfiSecretTitle || "Our Secret to the Royal Taste"}
            </h2>
            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="h-0.5 w-12 bg-royal-gold" />
              <Crown className="text-royal-gold" size={17} />
              <span className="h-0.5 w-12 bg-royal-gold" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {craftSteps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-gray-200 bg-royal-ivory p-6 text-center shadow-sm"
              >
                <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-royal-crimson font-serif text-xl font-bold text-royal-goldBright">
                  {step.number}
                </span>
                <h3 className="mb-2 font-serif text-lg font-bold text-royal-darkRed">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-gray-500">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}