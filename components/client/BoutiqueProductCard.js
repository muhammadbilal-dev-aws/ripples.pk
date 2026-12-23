"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function BoutiqueProductCard({ product, categoryLabel }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const price = Number(product.basePrice || 0);
  const unit = product.unit || "item";

  function handleAddToCart() {
    addToCart({
      ...product,
      id: String(product.id),
      productId:
        product.databaseProductId ||
        (typeof product.id === "number" ? product.id : null),
      name: product.name,
      basePrice: price,
      qty: 1,
      kg: 1,
      unit,
      image: product.image,
      tagline: product.tagline,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <article className="group flex flex-col bg-white border border-ripple-beige/80 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-500 hover:border-ripple-bronze/50 hover:shadow-card-hover">
      {/* Product Image */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-ripple-cream">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=800&q=80";
          }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Subtle Top Badge */}
        {(product.badge || categoryLabel) && (
          <span className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 rounded-full bg-ripple-ivory/92 backdrop-blur-sm px-2.5 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.14em] text-ripple-espresso border border-ripple-beige/80">
            {product.badge || categoryLabel}
          </span>
        )}

        {/* Quick Add Overlay Button (Desktop Hover) */}
        <div className="hidden lg:block absolute inset-x-3.5 bottom-3.5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={handleAddToCart}
            className={`flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] shadow-lg backdrop-blur-md transition-colors ${
              added
                ? "bg-ripple-sage text-white"
                : "bg-ripple-espresso/95 text-white hover:bg-ripple-bronze"
            }`}
          >
            {added ? (
              <>
                <Check size={14} />
                Added to Bag
              </>
            ) : (
              <>
                <ShoppingBag size={14} />
                Quick Add
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
        <div>
          {categoryLabel && (
            <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] text-ripple-bronze">
              {categoryLabel}
            </p>
          )}
          <h3 className="mt-0.5 sm:mt-1 font-serif text-base sm:text-[18px] font-normal leading-[1.3] tracking-normal text-ripple-espresso line-clamp-1 group-hover:text-ripple-bronze transition-colors">
            {product.name}
          </h3>
          {product.tagline && (
            <p className="mt-1 text-[12px] leading-[1.6] tracking-[0.025em] text-ripple-taupe line-clamp-1 sm:line-clamp-2 font-normal">
              {product.tagline}
            </p>
          )}
        </div>

        <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ripple-cream pt-2.5 sm:pt-3.5">
          <div className="leading-tight">
            <span className="text-xs sm:text-[14px] font-medium tracking-[0.025em] text-ripple-espresso">
              Rs. {price.toLocaleString()}
            </span>
            {unit && unit !== "item" && (
              <span className="ml-1 text-[10px] sm:text-[11px] text-ripple-taupe">
                / {unit}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`lg:hidden inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
              added
                ? "bg-ripple-sage text-white"
                : "border border-ripple-beige bg-ripple-cream text-ripple-espresso active:bg-ripple-espresso active:text-white"
            }`}
          >
            {added ? <Check size={11} /> : <ShoppingBag size={11} />}
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
