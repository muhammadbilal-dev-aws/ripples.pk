"use client";

import { useState, useMemo, useEffect } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";

function parseAvailablePounds(cakeSizes) {
  if (!cakeSizes || typeof cakeSizes !== "string") return [1, 2, 3, 5];
  const parsed = cakeSizes
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => parseFloat(s))
    .filter((n) => Number.isFinite(n) && n > 0);
  return parsed.length > 0 ? parsed : [1, 2, 3, 5];
}

function parseAvailablePacketSizes(packetSizes) {
  if (!packetSizes || typeof packetSizes !== "string") return ["Small", "Medium", "Large"];
  const parsed = packetSizes
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return parsed.length > 0 ? parsed : ["Small", "Medium", "Large"];
}

export default function BakeryProductCard({ product }) {
  const displayUnit = product.unitLabel || product.unit || "item";
  const unitStr = String(displayUnit).trim().toLowerCase();
  const isCake =
    unitStr === "pound" ||
    unitStr === "pounds" ||
    unitStr === "lb" ||
    unitStr === "lbs" ||
    product.categoryLabel === "Celebration Cake";
  const isPacket =
    unitStr === "packet" ||
    unitStr === "packets" ||
    Boolean(product.packetSizes);

  const availablePounds = useMemo(
    () => parseAvailablePounds(product.cakeSizes),
    [product.cakeSizes]
  );

  const availablePacketSizes = useMemo(
    () => parseAvailablePacketSizes(product.packetSizes),
    [product.packetSizes]
  );

  const packetPrices = useMemo(() => {
    if (!product.packetPrices) return {};
    if (typeof product.packetPrices === "string") {
      try {
        return JSON.parse(product.packetPrices);
      } catch (_) {
        return {};
      }
    }
    return product.packetPrices || {};
  }, [product.packetPrices]);

  const [selectedPound, setSelectedPound] = useState(() => {
    if (availablePounds.includes(2)) return 2;
    return availablePounds[0] || 1;
  });

  const [selectedPacketSize, setSelectedPacketSize] = useState(() => {
    return availablePacketSizes[0] || "Medium";
  });

  const activePacketPrice = useMemo(() => {
    if (!isPacket) return product.basePrice;
    const sizePrice = Number(packetPrices[selectedPacketSize]);
    if (Number.isFinite(sizePrice) && sizePrice > 0) {
      return sizePrice;
    }
    return product.basePrice;
  }, [isPacket, packetPrices, selectedPacketSize, product.basePrice]);

  const [quantity, setQuantity] = useState(1);
  const minimum = product.minQty || 1;
  const { addToCart } = useCart();

  useEffect(() => {
    if (isCake && !availablePounds.includes(selectedPound)) {
      setSelectedPound(availablePounds.includes(2) ? 2 : availablePounds[0] || 1);
    }
  }, [availablePounds, isCake, selectedPound]);

  useEffect(() => {
    if (isPacket && !availablePacketSizes.includes(selectedPacketSize)) {
      setSelectedPacketSize(availablePacketSizes[0] || "Medium");
    }
  }, [availablePacketSizes, isPacket, selectedPacketSize]);

  const totalPrice = isCake
    ? product.basePrice * selectedPound * quantity
    : isPacket
    ? activePacketPrice * quantity
    : product.basePrice * quantity;

  function addBakeryToCart() {
    if (isCake) {
      const poundLabel =
        selectedPound === 0.5 ? "Half (0.5) Pound" : `${selectedPound} Pound`;
      addToCart({
        id: `cake-${product.id}-${selectedPound}`,
        productId:
          product.databaseProductId ||
          (typeof product.id === "number" ? product.id : null),
        name: `${product.name} (${poundLabel})`,
        tagline: product.tagline,
        basePrice: product.basePrice,
        pound: selectedPound,
        isCake: true,
        qty: quantity,
        unit: "Pound",
        image: product.image,
        isSweet: false,
        isMixBox: false,
      });
    } else if (isPacket) {
      addToCart({
        id: `packet-${product.id}-${selectedPacketSize}`,
        productId:
          product.databaseProductId ||
          (typeof product.id === "number" ? product.id : null),
        name: `${product.name} (${selectedPacketSize} Packet)`,
        tagline: product.tagline,
        basePrice: activePacketPrice,
        packetSize: selectedPacketSize,
        isPacket: true,
        qty: quantity,
        unit: "Packet",
        image: product.image,
        isSweet: false,
        isMixBox: false,
      });
    } else {
      addToCart({
        id: product.id,
        productId: product.databaseProductId || null,
        name: `${product.name} (${displayUnit})`,
        tagline: product.tagline,
        basePrice: product.basePrice,
        qty: quantity,
        unit: displayUnit,
        image: product.image,
        isSweet: false,
        isMixBox: false,
      });
    }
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
                "https://placehold.co/400x300/800E17/D4AF37?text=Bakery";
            }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-3 right-3 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold text-royal-charcoal shadow-sm backdrop-blur-sm">
            Rs. {(isPacket ? activePacketPrice : product.basePrice).toLocaleString()} / {isPacket ? "packet" : displayUnit}
          </span>
        </div>

        <div className="p-5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
            {product.categoryLabel}
          </span>
          <h3 className="mt-1 font-serif text-lg font-bold leading-snug text-royal-darkRed transition-colors group-hover:text-royal-crimson">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-500">
            {product.tagline}
          </p>
        </div>
      </div>

      <div className="border-t border-gray-100 px-5 pb-5 pt-3">
        {isCake ? (
          <div className="space-y-3 mb-3">
            {/* 1. Pound Selector */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">
                  1. Select Pound
                </span>
                <span className="text-[10px] text-royal-crimson font-bold">
                  Rs. {(product.basePrice * selectedPound).toLocaleString()} / cake
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {availablePounds.map((p) => {
                  const isSelected = selectedPound === p;
                  const label = p === 0.5 ? "Half (0.5) Lb" : `${p} Pound`;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setSelectedPound(p)}
                      className={`flex-1 min-w-[70px] py-1.5 px-2 rounded-xl text-xs font-bold transition text-center shadow-xs ${
                        isSelected
                          ? "bg-royal-crimson text-white border-2 border-royal-crimson shadow-sm scale-100"
                          : "bg-white text-royal-charcoal border border-gray-200 hover:border-royal-gold hover:bg-royal-cream/40"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Quantity Stepper */}
            <div className="flex items-center justify-between gap-2 pt-1 border-t border-gray-100">
              <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">
                2. Quantity
              </span>
              <div className="flex items-center rounded-xl border border-royal-gold/40 bg-royal-cream/60 p-1">
                <button
                  type="button"
                  aria-label={`Decrease ${product.name} quantity`}
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-royal-darkRed shadow-sm transition hover:bg-royal-crimson hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus size={13} />
                </button>
                <span className="min-w-16 px-2.5 text-center text-xs font-bold text-royal-darkRed">
                  {quantity} {quantity === 1 ? "Cake" : "Cakes"}
                </span>
                <button
                  type="button"
                  aria-label={`Increase ${product.name} quantity`}
                  disabled={quantity >= 20}
                  onClick={() => setQuantity((current) => Math.min(20, current + 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-royal-darkRed shadow-sm transition hover:bg-royal-crimson hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>
          </div>
        ) : isPacket ? (
          <div className="space-y-3 mb-3">
            {/* 1. Packet Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">
                  1. Select Packet Size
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

            {/* 2. Quantity Stepper */}
            <div className="flex items-center justify-between gap-2 pt-1 border-t border-gray-100">
              <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">
                2. Quantity
              </span>
              <div className="flex items-center rounded-xl border border-royal-gold/40 bg-royal-cream/60 p-1">
                <button
                  type="button"
                  aria-label={`Decrease ${product.name} quantity`}
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-royal-darkRed shadow-sm transition hover:bg-royal-crimson hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus size={13} />
                </button>
                <span className="min-w-16 px-2.5 text-center text-xs font-bold text-royal-darkRed">
                  {quantity} {quantity === 1 ? "Packet" : "Packets"}
                </span>
                <button
                  type="button"
                  aria-label={`Increase ${product.name} quantity`}
                  disabled={quantity >= 50}
                  onClick={() => setQuantity((current) => Math.min(50, current + 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-royal-darkRed shadow-sm transition hover:bg-royal-crimson hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-gray-500">
              Select {displayUnit}
            </span>
            <div className="flex items-center rounded-xl border border-royal-gold/40 bg-royal-cream/60 p-1">
              <button
                type="button"
                aria-label={`Decrease ${product.name} quantity`}
                disabled={quantity <= minimum}
                onClick={() =>
                  setQuantity((current) => Math.max(minimum, current - 1))
                }
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-royal-darkRed shadow-sm transition hover:bg-royal-crimson hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus size={13} />
              </button>
              <span className="min-w-16 px-2.5 text-center text-xs font-bold text-royal-darkRed">
                {quantity} {displayUnit}
              </span>
              <button
                type="button"
                aria-label={`Increase ${product.name} quantity`}
                disabled={quantity >= 30}
                onClick={() => setQuantity((current) => Math.min(30, current + 1))}
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-royal-darkRed shadow-sm transition hover:bg-royal-crimson hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus size={13} />
              </button>
            </div>
          </div>
        )}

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
            onClick={addBakeryToCart}
            aria-label={`Add ${product.name} to cart`}
            className="flex items-center gap-1.5 rounded-xl border border-royal-gold/30 bg-royal-crimson px-4 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-royal-darkRed hover:shadow-lg active:scale-95"
          >
            <span>Add to Cart</span>
            <ShoppingCart className="text-royal-goldBright" size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}