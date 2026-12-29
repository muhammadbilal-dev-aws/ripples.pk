"use client";
import { useState, useEffect, useMemo } from "react";
import ProductForm from "@/components/admin/ProductForm";
import { Edit2, Lock, Search, Star, Trash2, GripVertical, ArrowUp, ArrowDown, Check, Loader2 } from "lucide-react";
import { useStoreSettings } from "../../../context/StoreSettingsContext";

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

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [zones, setZones] = useState([]);
  const [editData, setEditData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [draggedId, setDraggedId] = useState(null);
  const [isReordering, setIsReordering] = useState(false);
  const [reorderNotice, setReorderNotice] = useState("");
  const { settings, refreshSettings } = useStoreSettings();

  const fetchZones = async () => {
    try {
      const res = await fetch("/api/zones");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.zones)) setZones(data.zones);
      }
    } catch (_) {}
  };

  const fetchProducts = async () => {
    setError("");
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (!res.ok) {
        let msg = `Server error (${res.status})`;
        try {
          const errData = await res.json();
          msg = errData.error || msg;
        } catch (_) {}
        throw new Error(msg);
      }
      const data = await res.json();
      if (!Array.isArray(data)) {
        throw new Error("Unable to load products");
      }
      setProducts(data);
    } catch (fetchError) {
      setError(fetchError.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchZones();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product from the storefront?")) return;
    try {
      const response = await fetch(`/api/products/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Delete failed");
      await fetchProducts();
      await refreshSettings();
    } catch (deleteError) {
      setError(deleteError.message || "Unable to delete product.");
    }
  };

  const handleSetHero = async (id) => {
    setError("");
    try {
      const res = await fetch("/api/settings/hero-product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to set hero product");
      await refreshSettings();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUnselectHero = async () => {
    setError("");
    try {
      const res = await fetch("/api/settings/hero-product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: null }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to unselect hero product");
      await refreshSettings();
      await fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const categoryOrderMap = settings?.categoryOrderMap || {};

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const cats = (p.category || "")
        .toLowerCase()
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);
      const matchesCategory =
        categoryFilter === "all" || cats.includes(categoryFilter);
      const matchesSearch =
        !search ||
        `${p.name} ${p.tagline || ""} ${p.badge || ""}`
          .toLowerCase()
          .includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    const activeOrderIds = categoryOrderMap[categoryFilter];
    return sortProductsByOrder(list, activeOrderIds);
  }, [products, categoryFilter, search, categoryOrderMap]);

  const handleReorder = async (newOrderedList) => {
    const newIds = newOrderedList.map((p) => p.id);
    setIsReordering(true);
    setReorderNotice("Saving sequence...");
    setError("");

    try {
      const res = await fetch("/api/products/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: categoryFilter,
          orderedIds: newIds,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save sequence");

      setReorderNotice("Sequence updated successfully!");
      setTimeout(() => setReorderNotice(""), 2500);
      await refreshSettings();
      await fetchProducts();
    } catch (err) {
      setError(err.message || "Failed to update product sequence");
      setReorderNotice("");
    } finally {
      setIsReordering(false);
    }
  };

  const moveItem = (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= filteredProducts.length) return;
    const updated = [...filteredProducts];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);
    handleReorder(updated);
  };

  const handleDragStart = (e, id) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(id));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, targetId) => {
    e.preventDefault();
    if (!draggedId || draggedId === targetId) return;

    const dragIdx = filteredProducts.findIndex((p) => p.id === draggedId);
    const dropIdx = filteredProducts.findIndex((p) => p.id === targetId);

    if (dragIdx === -1 || dropIdx === -1) return;

    const updated = [...filteredProducts];
    const [moved] = updated.splice(dragIdx, 1);
    updated.splice(dropIdx, 0, moved);

    setDraggedId(null);
    handleReorder(updated);
  };

  return (
    <div>
      <ProductForm
        fetchProducts={fetchProducts}
        editData={editData}
        setEditData={setEditData}
      />

      {error && (
        <p role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700 border border-red-200">
          {error}
        </p>
      )}

      {/* Filter and Search Bar */}
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All Items" },
            { id: "scented-candles", label: "Scented Candles" },
            { id: "home-fragrance", label: "Home Fragrance" },
            { id: "diffusers-oils", label: "Diffusers & Oils" },
            { id: "personal-fragrance", label: "Personal Fragrance" },
            { id: "lifestyle-decor", label: "Lifestyle & Decor" },
            { id: "gifts-accessories", label: "Gifts & Accessories" },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                categoryFilter === cat.id
                  ? "bg-royal-crimson text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat.label} (
              {cat.id === "all"
                ? products.length
                : products.filter((p) =>
                    (p.category || "")
                      .toLowerCase()
                      .split(",")
                      .map((c) => c.trim())
                      .includes(cat.id)
                  ).length}
              )
            </button>
          ))}
        </div>

        <div className="relative max-w-xs w-full">
          <Search size={16} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs outline-none focus:border-royal-crimson transition-all"
          />
        </div>
      </div>

      {/* Sequence Reorder Helper Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs text-amber-950 shadow-sm">
        <div className="flex items-center gap-2">
          <GripVertical size={16} className="text-amber-700 shrink-0" />
          <span>
            <strong>Category Sequence:</strong> Drag rows via the <GripVertical size={13} className="inline text-gray-500" /> handle or use the <ArrowUp size={12} className="inline text-gray-700" /> / <ArrowDown size={12} className="inline text-gray-700" /> buttons to set sequence for <strong>{categoryFilter === "all" ? "All Items" : categoryFilter.toUpperCase()}</strong>.
          </span>
        </div>
        {reorderNotice && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-800">
            {isReordering ? <Loader2 size={13} className="animate-spin" /> : <Check size={13} />}
            {reorderNotice}
          </span>
        )}
      </div>

      {loading && <p className="mb-4 text-sm text-gray-500">Loading products...</p>}

      <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-royal-crimson text-white">
            <tr>
              <th className="p-4 text-sm font-bold uppercase tracking-wider w-24 text-center">
                Order
              </th>
              <th className="p-5 text-sm font-bold uppercase tracking-wider">
                Product
              </th>
              <th className="p-5 text-sm font-bold uppercase tracking-wider">
                Category
              </th>
              <th className="p-5 text-sm font-bold uppercase tracking-wider">
                Price
              </th>
              <th className="p-5 text-sm font-bold uppercase tracking-wider">
                Combo / Status
              </th>
              <th className="p-5 text-sm font-bold uppercase tracking-wider text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredProducts.map((p, idx) => {
              const isCurrentHero = settings.heroProductId != null && Number(settings.heroProductId) === Number(p.id);
              const hasOtherHero = settings.heroProductId != null && !isCurrentHero;

              return (
                <tr
                  key={p.id}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, p.id)}
                  className={`hover:bg-gray-50 transition-colors ${
                    draggedId === p.id ? "opacity-30 bg-amber-50" : ""
                  }`}
                >
                  <td className="p-4 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-1.5">
                      <div
                        draggable
                        onDragStart={(e) => handleDragStart(e, p.id)}
                        className="cursor-grab active:cursor-grabbing p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-royal-crimson transition"
                        title="Click and drag to change sequence"
                      >
                        <GripVertical size={16} />
                      </div>
                      <span className="inline-flex items-center justify-center min-w-[26px] h-6 rounded-md bg-gray-100 text-[11px] font-bold text-gray-700 border border-gray-200">
                        #{idx + 1}
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <button
                          type="button"
                          disabled={idx === 0 || isReordering}
                          onClick={() => moveItem(idx, -1)}
                          className="p-1 rounded text-gray-400 hover:text-royal-crimson hover:bg-gray-100 disabled:opacity-20 disabled:hover:bg-transparent"
                          title="Move up"
                        >
                          <ArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          disabled={idx === filteredProducts.length - 1 || isReordering}
                          onClick={() => moveItem(idx, 1)}
                          className="p-1 rounded text-gray-400 hover:text-royal-crimson hover:bg-gray-100 disabled:opacity-20 disabled:hover:bg-transparent"
                          title="Move down"
                        >
                          <ArrowDown size={12} />
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="p-5 flex items-center gap-4">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-12 w-12 rounded-xl object-cover border border-gray-200"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-royal-darkRed">{p.name}</span>
                        {isCurrentHero && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                            <Star size={10} className="fill-amber-600" /> Hero Active
                          </span>
                        )}
                      </div>
                      {p.tagline && (
                        <p className="text-xs text-gray-400 font-normal line-clamp-1">
                          {p.tagline}
                        </p>
                      )}
                      {p.unit === "Pound" && p.cakeSizes && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-purple-50 px-2 py-0.5 text-[10px] font-bold text-purple-700 border border-purple-200 mt-1">
                          🎂 Sizes: {p.cakeSizes} Pound
                        </span>
                      )}
                      {p.unit === "Packet" && p.packetSizes && (
                        <div className="mt-1 flex flex-wrap items-center gap-1">
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-200">
                            📦 Sizes: {p.packetSizes}
                          </span>
                          {(() => {
                            let prices = p.packetPrices;
                            if (typeof prices === "string") {
                              try { prices = JSON.parse(prices); } catch (_) { prices = null; }
                            }
                            if (prices && typeof prices === "object" && Object.keys(prices).length > 0) {
                              return (
                                <span className="inline-flex items-center gap-1 rounded-md bg-amber-100/70 px-2 py-0.5 text-[10px] font-semibold text-amber-900 border border-amber-300">
                                  {Object.entries(prices)
                                    .map(([sz, pr]) => `${sz}: Rs. ${pr}`)
                                    .join(" | ")}
                                </span>
                              );
                            }
                            return null;
                          })()}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-5 text-sm">
                    <div className="flex flex-wrap gap-1">
                      {(p.category || "").split(",").map((c) => c.trim()).filter(Boolean).map((catKey) => {
                        const labels = {
                          barfi: "Barfi",
                          sweets: "Sweets",
                          bakery: "Bakery",
                          "cakes-pastries": "Cake & Pastry",
                          fastfood: "Fast Food",
                        };
                        return (
                          <span
                            key={catKey}
                            className="rounded-lg bg-royal-crimson/10 px-2 py-0.5 text-xs font-bold text-royal-crimson border border-royal-crimson/20"
                          >
                            {labels[catKey] || catKey}
                          </span>
                        );
                      })}
                    </div>
                  </td>
                  <td className="p-5 font-bold">
                    <div className="text-gray-900">
                      Rs. {p.originalBasePrice ?? p.basePrice}{" "}
                      <span className="text-[10px] text-gray-400">/{p.unit}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1.5 font-normal">
                      {(zones.length > 0
                        ? zones
                        : [
                            { id: 1, code: "ZONE_1", name: "North Zone" },
                            { id: 2, code: "ZONE_2", name: "South Zone" },
                          ]
                      ).map((z, idx) => {
                        const price =
                          p.zonePriceMap?.[z.id] ??
                          p.zonePriceMap?.[z.code] ??
                          (z.code === "ZONE_1" || z.id === 1
                            ? p.zone1Price
                            : z.code === "ZONE_2" || z.id === 2
                            ? p.zone2Price
                            : p.basePrice);

                        const badgeColors = [
                          "text-emerald-800 bg-emerald-50 border-emerald-200",
                          "text-blue-800 bg-blue-50 border-blue-200",
                          "text-purple-800 bg-purple-50 border-purple-200",
                          "text-amber-800 bg-amber-50 border-amber-200",
                          "text-rose-800 bg-rose-50 border-rose-200",
                          "text-indigo-800 bg-indigo-50 border-indigo-200",
                        ];
                        const bc = badgeColors[idx % badgeColors.length];

                        return (
                          <span
                            key={z.id}
                            className={`inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border ${bc}`}
                            title={z.name}
                          >
                            <span className="font-bold">{z.code}:</span> Rs. {price ?? p.basePrice}
                          </span>
                        );
                      })}
                    </div>
                  </td>
                  <td className="p-5 text-xs">
                    {p.comboPrice != null ? (
                      <span className="block font-semibold text-royal-crimson">
                        +Rs. {p.comboPrice} {p.comboLabel || "combo"}
                      </span>
                    ) : (
                      <span className="block text-gray-400">No combo offer</span>
                    )}
                    <span
                      className={`mt-1 inline-block rounded-full px-2 py-1 text-[10px] font-bold ${
                        p.isAvailable
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {p.isAvailable ? "Available" : "Hidden"}
                    </span>
                  </td>
                  <td className="p-5 text-right space-x-2 whitespace-nowrap">
                    {/* Hero section toggle */}
                    {isCurrentHero ? (
                      <button
                        type="button"
                        onClick={handleUnselectHero}
                        title="Remove from Homepage Hero section"
                        className="p-2 text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors inline-flex items-center"
                      >
                        <Star size={18} className="fill-amber-500" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={hasOtherHero}
                        onClick={() => handleSetHero(p.id)}
                        title={
                          hasOtherHero
                            ? "Hero slot is currently occupied. Unselect current hero product first."
                            : "Set as Homepage Hero section featured product"
                        }
                        className={`p-2 rounded-lg transition-colors inline-flex items-center ${
                          hasOtherHero
                            ? "text-gray-300 bg-gray-50 cursor-not-allowed opacity-50"
                            : "text-gray-400 bg-gray-100 hover:text-amber-600 hover:bg-amber-50"
                        }`}
                      >
                        {hasOtherHero ? <Lock size={18} /> : <Star size={18} />}
                      </button>
                    )}

                    <button
                      onClick={() => setEditData(p)}
                      className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                      title="Edit Product"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
