"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { useDeliveryLocation } from "./DeliveryLocationContext";
import { useStoreSettings } from "./StoreSettingsContext";
import { hasCategory } from "../lib/product-validation";

function sortProductsByOrder(list, orderIds) {
  if (!Array.isArray(orderIds) || orderIds.length === 0) return list;
  const orderIndexMap = new Map();
  orderIds.forEach((id, index) => {
    orderIndexMap.set(Number(id), index);
  });
  return [...list].sort((a, b) => {
    const idxA = orderIndexMap.has(Number(a.id)) ? orderIndexMap.get(Number(a.id)) : 999999;
    const idxB = orderIndexMap.has(Number(b.id)) ? orderIndexMap.get(Number(b.id)) : 999999;
    if (idxA !== idxB) return idxA - idxB;
    return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
  });
}

const ProductsContext = createContext({
  products: [],
  loading: true,
  isLoaded: false,
  barfiProducts: [],
  sweetsProducts: [],
  bakeryProducts: [],
  cakesProducts: [],
  fastfoodProducts: [],
  refreshProducts: async () => [],
});

export function ProductsProvider({ children }) {
  const { selectedZone } = useDeliveryLocation();
  const [products, setProducts] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loading, setLoading] = useState(true);

  const cacheKey = `eminabadi_products_v3_${selectedZone || "default"}`;

  // 1. Instant cache retrieval on mount or when zone changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setProducts(parsed);
            setIsLoaded(true);
            setLoading(false);
          }
        }
      } catch (_) {}
    }
  }, [cacheKey]);

  // 2. Fetch fresh products from server
  const refreshProducts = useCallback(async () => {
    try {
      const timestamp = Date.now();
      const url = selectedZone
        ? `/api/products?zone=${selectedZone}&_t=${timestamp}`
        : `/api/products?_t=${timestamp}`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      if (Array.isArray(data)) {
        setProducts(data);
        setIsLoaded(true);
        if (typeof window !== "undefined") {
          try {
            localStorage.setItem(cacheKey, JSON.stringify(data));
          } catch (_) {}
        }
        return data;
      }
    } catch (err) {
      console.warn("[ProductsContext] Fetch error:", err);
    } finally {
      setLoading(false);
      setIsLoaded(true);
    }
    return [];
  }, [selectedZone, cacheKey]);

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  const { settings } = useStoreSettings();
  const categoryOrderMap = settings?.categoryOrderMap || {};

  // Pre-filter and order category helpers for lightning-fast consumption across all pages
  const barfiProducts = useMemo(() => {
    const list = products.filter((p) => hasCategory(p.category, "barfi"));
    return sortProductsByOrder(list, categoryOrderMap.barfi);
  }, [products, categoryOrderMap.barfi]);

  const sweetsProducts = useMemo(() => {
    const list = products.filter((p) => hasCategory(p.category, "sweets"));
    return sortProductsByOrder(list, categoryOrderMap.sweets);
  }, [products, categoryOrderMap.sweets]);

  const bakeryProducts = useMemo(() => {
    const list = products.filter((p) => hasCategory(p.category, "bakery"));
    return sortProductsByOrder(list, categoryOrderMap.bakery);
  }, [products, categoryOrderMap.bakery]);

  const cakesProducts = useMemo(() => {
    const list = products.filter((p) => {
      if (hasCategory(p.category, "cakes-pastries")) return true;
      const cat = (p.category || "").toLowerCase();
      const text = `${p.name || ""} ${p.tagline || ""}`.toLowerCase();
      return (
        cat === "cake" ||
        cat === "pastry" ||
        (hasCategory(p.category, "bakery") &&
          /cake|pastry|fudge|velvet|mousse|cheesecake|slice/i.test(text))
      );
    });
    return sortProductsByOrder(list, categoryOrderMap["cakes-pastries"] || categoryOrderMap.cakes);
  }, [products, categoryOrderMap["cakes-pastries"], categoryOrderMap.cakes]);

  const fastfoodProducts = useMemo(() => {
    const list = products.filter((p) => hasCategory(p.category, "fastfood"));
    return sortProductsByOrder(list, categoryOrderMap.fastfood);
  }, [products, categoryOrderMap.fastfood]);

  const candlesProducts = useMemo(() => {
    const list = products.filter((p) => hasCategory(p.category, "scented-candles"));
    return sortProductsByOrder(list, categoryOrderMap["scented-candles"]);
  }, [products, categoryOrderMap["scented-candles"]]);

  const homeFragranceProducts = useMemo(() => {
    const list = products.filter((p) => hasCategory(p.category, "home-fragrance"));
    return sortProductsByOrder(list, categoryOrderMap["home-fragrance"]);
  }, [products, categoryOrderMap["home-fragrance"]]);

  const diffusersProducts = useMemo(() => {
    const list = products.filter((p) => hasCategory(p.category, "diffusers-oils"));
    return sortProductsByOrder(list, categoryOrderMap["diffusers-oils"]);
  }, [products, categoryOrderMap["diffusers-oils"]]);

  const personalFragranceProducts = useMemo(() => {
    const list = products.filter((p) => hasCategory(p.category, "personal-fragrance"));
    return sortProductsByOrder(list, categoryOrderMap["personal-fragrance"]);
  }, [products, categoryOrderMap["personal-fragrance"]]);

  const lifestyleDecorProducts = useMemo(() => {
    const list = products.filter((p) => hasCategory(p.category, "lifestyle-decor"));
    return sortProductsByOrder(list, categoryOrderMap["lifestyle-decor"]);
  }, [products, categoryOrderMap["lifestyle-decor"]]);

  const giftsProducts = useMemo(() => {
    const list = products.filter((p) => hasCategory(p.category, "gifts-accessories"));
    return sortProductsByOrder(list, categoryOrderMap["gifts-accessories"]);
  }, [products, categoryOrderMap["gifts-accessories"]]);

  const orderedAllProducts = useMemo(() => {
    if (Array.isArray(categoryOrderMap.all) && categoryOrderMap.all.length > 0) {
      return sortProductsByOrder(products, categoryOrderMap.all);
    }
    return products;
  }, [products, categoryOrderMap.all]);

  return (
    <ProductsContext.Provider
      value={{
        products: orderedAllProducts,
        loading,
        isLoaded,
        candlesProducts,
        homeFragranceProducts,
        diffusersProducts,
        personalFragranceProducts,
        lifestyleDecorProducts,
        giftsProducts,
        barfiProducts,
        sweetsProducts,
        bakeryProducts,
        cakesProducts,
        fastfoodProducts,
        refreshProducts,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductsContext);
}

