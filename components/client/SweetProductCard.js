"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function SweetProductCard({ product }) {
  const [weight, setWeight] = useState(1);
  const { addToCart } = useCart();
  const unit = product.unit || "kg";
  const unitLower = unit.toLowerCase();
  const isKg = unitLower === "kg";
  const isPacket = unitLower === "packet" || unitLower === "packets" || Boolean(product.packetSizes);

  const packetPrices = typeof product.packetPrices === "string"
    ? (() => {
        try {
          return JSON.parse(product.packetPrices);
        } catch (_) {
          return {};
        }
      })()
    : (product.packetPrices || {});

  const availablePacketSizes = (product.packetSizes || "Small, Medium, Large")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const [selectedPacketSize, setSelectedPacketSize] = useState(
    availablePacketSizes[0] || "Medium"
  );

  const activePacketPrice = isPacket && Number.isFinite(Number(packetPrices[selectedPacketSize])) && Number(packetPrices[selectedPacketSize]) > 0
    ? Number(packetPrices[selectedPacketSize])
    : product.basePrice;

  function addSweet() {
    addToCart({
      ...product,
      id: isPacket ? `packet-${product.id}-${selectedPacketSize}` : product.id,
      productId:
        product.databaseProductId ||
        (typeof product.id === "number" ? product.id : null),
      name: isPacket ? `${product.name} (${selectedPacketSize} Packet)` : product.name,
      basePrice: isPacket ? activePacketPrice : product.basePrice,
      qty: isPacket ? weight : 1,
      kg: isPacket ? 1 : weight,
      packetSize: isPacket ? selectedPacketSize : null,
      unit: unit,
      isSweet: true,
      isMixBox: false,
      packing: "Normal",
      packingExtra: 0,
    });
  }

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:border-royal-gold hover:shadow-card-hover">
      <div>
        <div className="relative h-52 overflow-hidden bg-royal-cream">
          <img
            src={product.image}
            alt={product.name}
            onError={(event) => {
              event.currentTarget.src =
                "https://placehold.co/400x300/800E17/D4AF37?text=Sweets";
            }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-3 right-3 rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-bold text-royal-charcoal shadow-sm backdrop-blur-sm">
            Rs. {(isPacket ? activePacketPrice : product.basePrice).toLocaleString()} / {isPacket ? "packet" : unit}
          </span>
        </div>

        <div className="p-5">
          <h3 className="font-serif text-lg font-bold text-royal-darkRed transition-colors group-hover:text-royal-crimson">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs text-gray-500">
            {product.tagline}
          </p>
        </div>
      </div>

      <div className="border-t border-gray-100 px-5 pb-5 pt-3">
        {isPacket && (
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">
                Select Packet Size
              </span>
              <span className="text-[11px] text-amber-900 font-bold">
                Rs. {activePacketPrice.toLocaleString()} / packet
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {availablePacketSizes.map((size) => {
                const isSelected = selectedPacketSize === size;
                const sizePrice = Number(packetPrices[size]);
                const hasPrice = Number.isFinite(sizePrice) && sizePrice > 0;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedPacketSize(size)}
                    className={`flex-1 min-w-[70px] py-1.5 px-2 rounded-xl text-xs font-bold transition text-center shadow-xs ${
                      isSelected
                        ? "bg-amber-800 text-white border-2 border-amber-800 shadow-sm"
                        : "bg-white text-royal-charcoal border border-gray-200 hover:border-amber-600 hover:bg-amber-50/40"
                    }`}
                  >
                    <div>{size}</div>
                    {hasPrice && (
                      <div className={`text-[10px] font-normal ${isSelected ? "text-amber-100" : "text-amber-900 font-semibold"}`}>
                        Rs. {sizePrice.toLocaleString()}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-gray-500">
            {isKg ? "Weight" : "Quantity"}
          </span>
          <div className="flex items-center rounded-xl border border-royal-gold/40 bg-royal-cream/60 p-1">
            <button
              type="button"
              aria-label={`Decrease ${product.name} ${isKg ? "weight" : "quantity"}`}
              disabled={weight <= 1}
              onClick={() => setWeight((current) => Math.max(1, current - 1))}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-royal-darkRed shadow-sm transition hover:bg-royal-crimson hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus size={13} />
            </button>
            <span className="min-w-14 px-3 text-center text-xs font-bold text-royal-darkRed">
              {weight} {unit}
            </span>
            <button
              type="button"
              aria-label={`Increase ${product.name} ${isKg ? "weight" : "quantity"}`}
              disabled={weight >= 50}
              onClick={() => setWeight((current) => Math.min(50, current + 1))}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-royal-darkRed shadow-sm transition hover:bg-royal-crimson hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={13} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <div>
            <span className="block text-[10px] font-bold uppercase text-gray-400">
              Total price
            </span>
            <span className="font-serif text-xl font-bold text-royal-crimson">
              Rs. {((isPacket ? activePacketPrice : product.basePrice) * weight).toLocaleString()}
            </span>
          </div>
          <button
            type="button"
            onClick={addSweet}
            aria-label={`Add ${product.name} to cart`}
            className="flex items-center gap-1.5 rounded-xl border border-royal-gold/30 bg-royal-crimson px-4 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-royal-darkRed hover:shadow-lg"
          >
            <span>Add</span>
            <ShoppingCart className="text-royal-goldBright" size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}