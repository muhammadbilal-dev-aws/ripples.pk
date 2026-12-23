"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { FANCY_PACKING_RATES } from "../lib/sweets";

const CartContext = createContext();

function createCartKey(item, index = "new") {
  if (item.isMixBox) return `${item.id}:${index}`;
  if (item.packetSize) {
    return `${item.id}:packet:${item.packetSize}:${index}`;
  }
  if (item.isSweet) {
    return `${item.id}:sweet:${item.kg}:${item.packing || "Normal"}:${index}`;
  }
  if (item.isCake && item.pound) {
    return `${item.id}:cake:${item.pound}:${index}`;
  }
  return `${item.id}:${item.unit || "item"}:${index}`;
}

function getPackingExtra(packing, kg) {
  return packing === "Fancy" ? FANCY_PACKING_RATES[kg] || 350 : 0;
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [priceNotice, setPriceNotice] = useState(null);

  useEffect(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("eminabadi_cart") || "[]",
      );
      if (Array.isArray(savedCart)) {
        setCart(
          savedCart.map((item, index) => ({
            ...item,
            qty: Number(item.qty) || 1,
            cartKey: item.cartKey || createCartKey(item, index),
          })),
        );
      }
    } catch {
      localStorage.removeItem("eminabadi_cart");
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("eminabadi_cart", JSON.stringify(cart));
    }
  }, [cart, isHydrated]);

  // Recalculate cart prices when pricing zone changes
  useEffect(() => {
    const handleZoneChange = async (event) => {
      const { zone, name } = event.detail || {};
      if (!zone || cart.length === 0) return;

      try {
        const res = await fetch(`/api/products?zone=${zone}&_t=${Date.now()}`, { cache: "no-store" });
        if (!res.ok) return;
        const products = await res.json();
        const productMap = new Map(products.map((p) => [p.id, p]));

        let changesCount = 0;
        setCart((prev) =>
          prev.map((item) => {
            const pId = item.productId || item.id;
            const dbProduct = productMap.get(Number(pId));
            if (!dbProduct) return item;

            const comboExtra = item.comboSelected ? (dbProduct.comboPrice ?? 200) : 0;
            let itemPrice = dbProduct.basePrice;
            if (item.packetSize && dbProduct.packetPrices) {
              try {
                const pPrices = typeof dbProduct.packetPrices === "string" ? JSON.parse(dbProduct.packetPrices) : dbProduct.packetPrices;
                if (pPrices && pPrices[item.packetSize] && Number(pPrices[item.packetSize]) > 0) {
                  itemPrice = Number(pPrices[item.packetSize]);
                }
              } catch (_) {}
            }
            const newBasePrice = itemPrice + comboExtra;

            if (newBasePrice !== item.basePrice) {
              changesCount++;
            }

            return {
              ...item,
              basePrice: newBasePrice,
            };
          })
        );

        if (changesCount > 0) {
          setPriceNotice(`Cart prices updated for ${name || zone}.`);
        }
      } catch (err) {
        console.warn("[CartContext] Failed to recalculate prices for new zone:", err);
      }
    };

    window.addEventListener("eminabadi_zone_changed", handleZoneChange);
    return () => {
      window.removeEventListener("eminabadi_zone_changed", handleZoneChange);
    };
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const matchIndex = prev.findIndex((item) => {
        if (item.isMixBox || product.isMixBox) return false;
        return (
          item.id === product.id &&
          item.unit === product.unit &&
          Boolean(item.isSweet) === Boolean(product.isSweet) &&
          Boolean(item.isCake) === Boolean(product.isCake) &&
          (!product.isSweet ||
            (item.kg === product.kg &&
              (item.packing || "Normal") === (product.packing || "Normal"))) &&
          (!product.isCake || item.pound === product.pound) &&
          (!product.packetSize || item.packetSize === product.packetSize)
        );
      });

      if (matchIndex !== -1) {
        return prev.map((item, index) =>
          index === matchIndex
            ? { ...item, qty: item.qty + (Number(product.qty) || 1) }
            : item,
        );
      }

      const cartKey = createCartKey(product, Date.now());
      return [
        ...prev,
        {
          ...product,
          qty: Number(product.qty) || 1,
          cartKey,
          packingExtra: product.isSweet || product.isMixBox
            ? getPackingExtra(product.packing, product.kg)
            : product.packingExtra || 0,
        },
      ];
    });
  };

  const updateQty = (cartKey, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey || item.id === cartKey
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item,
      ),
    );
  };

  const updateKg = (cartKey, delta) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.cartKey !== cartKey || (!item.isSweet && !item.isMixBox)) {
          return item;
        }
        const kg = Math.max(1, item.kg + delta);
        return {
          ...item,
          kg,
          packingExtra: getPackingExtra(item.packing, kg),
        };
      }),
    );
  };

  const updatePacking = (cartKey, packing) => {
    setCart((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey
          ? {
              ...item,
              packing,
              packingExtra: getPackingExtra(packing, item.kg),
            }
          : item,
      ),
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) =>
      prev.filter((item) => item.cartKey !== cartKey && item.id !== cartKey),
    );
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        updateKg,
        updatePacking,
        removeFromCart,
        clearCart,
        priceNotice,
        dismissPriceNotice: () => setPriceNotice(null),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
