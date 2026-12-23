"use client";
import { useState } from "react";
// Path fix kiya gaya hai: @/context/CartContext ki jagah niche wala likhein
import { useCart } from "../../context/CartContext";
import { Plus, Minus, ShoppingCart } from "lucide-react";

export default function ProductCard({ product }) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart({
      ...product,
      qty: qty,
    });
    setQty(1); // Reset local qty
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-gray-100 transition-all group">
      <div className="relative h-48 overflow-hidden">
        {/* Agar product image nahi hai to placeholder dikhayein */}
        <img
          src={
            product.image ||
            "https://placehold.co/400x300/800E17/D4AF37?text=Bakery"
          }
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-5">
        <h3 className="font-serif text-lg font-bold text-royal-darkRed truncate">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mt-1 line-clamp-1">
          {product.tagline}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-royal-crimson">
            Rs. {product.basePrice}
          </span>
          <span className="text-[10px] text-gray-400 uppercase ml-1">
            per {product.unit || "kg"}
          </span>
        </div>

        <div className="mt-4 flex gap-2">
          {/* Qty Stepper */}
          <div className="flex items-center bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="p-1 hover:bg-white rounded-lg transition-colors"
            >
              <Minus size={14} />
            </button>
            <span className="px-3 text-xs font-bold">{qty}</span>
            <button
              onClick={() => setQty(qty + 1)}
              className="p-1 hover:bg-white rounded-lg transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            onClick={handleAdd}
            className="flex-1 bg-royal-crimson text-white text-xs font-bold py-2 rounded-xl flex items-center justify-center gap-2 hover:bg-royal-darkRed transition-colors"
          >
            <ShoppingCart size={16} /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
