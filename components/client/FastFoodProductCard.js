"use client";

import { useState } from "react";
import { Check, Flame, Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function FastFoodProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [combo, setCombo] = useState(Boolean(product.includedCombo));
  const { addToCart } = useCart();
  const unitPrice = product.basePrice + (combo ? product.comboPrice : 0);
  const totalPrice = unitPrice * quantity;

  function addFoodToCart() {
    const comboSuffix = combo && !product.includedCombo ? " (+ Combo)" : "";
    addToCart({
      id: `${product.id}${comboSuffix ? "-combo" : ""}`,
      productId: product.databaseProductId || null,
      comboSelected: combo && !product.includedCombo,
      name: `${product.name}${comboSuffix}`,
      tagline: product.tagline,
      basePrice: unitPrice,
      qty: quantity,
      unit: "portion",
      image: product.image,
      isSweet: false,
      isMixBox: false,
    });
  }

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:border-royal-gold hover:shadow-card-hover">
      <div>
        <div className="relative h-52 overflow-hidden bg-royal-cream">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-3 right-3 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold text-royal-charcoal shadow-sm backdrop-blur-sm">
            Base Rs. {product.basePrice.toLocaleString()}
          </span>
        </div>

        <div className="p-5">
          <div className="mb-1 flex items-center justify-between">
            <div className="flex items-center gap-0.5 text-rose-500" aria-label={`${product.spice} spice level`}>
              {Array.from({ length: product.spice }, (_, index) => (
                <Flame key={index} aria-hidden="true" size={12} />
              ))}
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              {product.categoryLabel}
            </span>
          </div>
          <h3 className="font-serif text-lg font-bold leading-snug text-royal-darkRed transition-colors group-hover:text-royal-crimson">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-500">
            {product.tagline}
          </p>

          {product.includedCombo ? (
            <div className="mt-3.5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-2 text-[11px] font-medium text-emerald-800">
              <span className="inline-flex items-center gap-1">
                <Check size={13} /> Fries &amp; 1.5L drink included
              </span>
              <span className="font-bold">Included</span>
            </div>
          ) : (
            <label className="mt-3.5 flex cursor-pointer items-center justify-between rounded-xl border border-royal-gold/30 bg-royal-cream/60 p-2 transition hover:bg-royal-cream">
              <span className="text-[11px] font-medium text-royal-charcoal">
                <span className="inline-flex items-center gap-1.5">
                  <ShoppingCart className="text-amber-500" size={13} />
                  {product.comboLabel}
                </span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-royal-crimson">
                  +Rs. {product.comboPrice}
                </span>
                <input
                  type="checkbox"
                  checked={combo}
                  onChange={(event) => setCombo(event.target.checked)}
                  aria-label={`Add combo to ${product.name}`}
                  className="h-4 w-4 rounded text-royal-crimson focus:ring-royal-crimson"
                />
              </span>
            </label>
          )}
        </div>
      </div>

      <div className="border-t border-gray-100 px-5 pb-5 pt-2">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-500">Portions</span>
          <div className="flex items-center rounded-xl border border-royal-gold/40 bg-royal-cream/60 p-1">
            <button
              type="button"
              aria-label={`Decrease ${product.name} portions`}
              disabled={quantity <= 1}
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-royal-darkRed shadow-sm transition hover:bg-royal-crimson hover:text-white disabled:opacity-40"
            >
              <Minus size={13} />
            </button>
            <span className="min-w-12 px-3 text-center text-xs font-bold text-royal-darkRed">
              {quantity}
            </span>
            <button
              type="button"
              aria-label={`Increase ${product.name} portions`}
              disabled={quantity >= 50}
              onClick={() => setQuantity((current) => Math.min(50, current + 1))}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-royal-darkRed shadow-sm transition hover:bg-royal-crimson hover:text-white disabled:opacity-40"
            >
              <Plus size={13} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
          <div>
            <span className="block text-[10px] font-bold uppercase text-gray-400">
              Total price
            </span>
            <span className="font-serif text-lg font-bold text-royal-crimson">
              Rs. {totalPrice.toLocaleString()}
            </span>
          </div>
          <button
            type="button"
            onClick={addFoodToCart}
            aria-label={`Add ${product.name} to cart`}
            className="flex items-center gap-1.5 rounded-xl border border-royal-gold/30 bg-royal-crimson px-4 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-royal-darkRed hover:shadow-lg"
          >
            <span>Add to Cart</span>
            <ShoppingCart className="text-royal-goldBright" size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}