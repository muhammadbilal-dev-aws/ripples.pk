"use client";
import { useState, useEffect, useRef } from "react";
import { Upload, X, Check, ChevronDown, Layers } from "lucide-react";
import { compressImage } from "../../lib/image-compressor";

const CATEGORY_OPTIONS = [
  { id: "scented-candles", label: "Scented Candles", page: "Scented Candles Collection" },
  { id: "home-fragrance", label: "Home Fragrance", page: "Room Mists & Home Fragrance" },
  { id: "diffusers-oils", label: "Diffusers & Essential Oils", page: "Diffusers & Aromatherapy" },
  { id: "personal-fragrance", label: "Personal Fragrance", page: "Personal Care & Mists" },
  { id: "lifestyle-decor", label: "Lifestyle & Home Decor", page: "Vessels, Trays & Decor" },
  { id: "gifts-accessories", label: "Gifts & Accessories", page: "Gift Sets & Accessories" },
];

const UNIT_OPTIONS = [
  { value: "Piece", label: "Piece (Single Item)" },
  { value: "Jar", label: "Jar (Candle)" },
  { value: "Bottle", label: "Bottle (Diffuser / Mist / Oil)" },
  { value: "Set", label: "Set (Gift Set / Coffret)" },
  { value: "Box", label: "Box" },
  { value: "ml", label: "ml" },
  { value: "Packet", label: "Packet (Size Variants)" },
  { value: "Pcs", label: "Pcs (Pieces)" },
];

const emptyProduct = {
  name: "",
  category: "scented-candles",
  categories: ["scented-candles"],
  basePrice: "",
  zonePrices: {},
  zone1Price: "",
  zone2Price: "",
  unit: "Piece",
  cakeSizes: "",
  packetSizes: "",
  packetPrices: { Small: "", Medium: "", Large: "" },
  tagline: "",
  badge: "",
  image: "",
  comboPrice: "",
  comboLabel: "",
  isAvailable: true,
  sortOrder: 0,
};

export default function ProductForm({ fetchProducts, editData, setEditData }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(emptyProduct);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const categoryDropdownRef = useRef(null);
  const [zones, setZones] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    async function loadZones() {
      try {
        const res = await fetch("/api/zones");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.zones)) setZones(data.zones);
        }
      } catch (_) {}
    }
    loadZones();
  }, []);

  // Close category dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        categoryDropdownRef.current &&
        !categoryDropdownRef.current.contains(event.target)
      ) {
        setIsCategoryOpen(false);
      }
    }
    if (isCategoryOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCategoryOpen]);

  useEffect(() => {
    if (editData) {
      const initialZonePrices = {};
      if (Array.isArray(editData.zonePrices) && editData.zonePrices.length > 0) {
        for (const zp of editData.zonePrices) {
          if (zp.isActive !== false && zp.zoneId && zp.sellingPrice != null) {
            initialZonePrices[zp.zoneId] = zp.sellingPrice;
          }
        }
      } else if (editData.zonePriceMap && typeof editData.zonePriceMap === "object") {
        for (const [k, v] of Object.entries(editData.zonePriceMap)) {
          const numId = parseInt(k, 10);
          if (Number.isInteger(numId) && v != null) {
            initialZonePrices[numId] = v;
          }
        }
      }

      const rawCat = editData.category || "sweets";
      const initialCategories = rawCat
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);

      let initialPacketPrices = { Small: "", Medium: "", Large: "" };
      if (editData.packetPrices) {
        if (typeof editData.packetPrices === "object") {
          initialPacketPrices = { ...initialPacketPrices, ...editData.packetPrices };
        } else if (typeof editData.packetPrices === "string") {
          try {
            const parsed = JSON.parse(editData.packetPrices);
            if (parsed && typeof parsed === "object") {
              initialPacketPrices = { ...initialPacketPrices, ...parsed };
            }
          } catch (_) {}
        }
      }

      setFormData({
        ...emptyProduct,
        ...editData,
        cakeSizes: editData.cakeSizes || (editData.unit === "Pound" ? "1, 2, 3, 5" : ""),
        packetSizes: editData.packetSizes || (editData.unit === "Packet" ? "Small, Medium, Large" : ""),
        packetPrices: initialPacketPrices,
        categories:
          initialCategories.length > 0 ? initialCategories : ["sweets"],
        category: initialCategories.join(",") || "sweets",
        basePrice: String(editData.originalBasePrice ?? editData.basePrice ?? ""),
        zonePrices: initialZonePrices,
        zone1Price:
          editData.zone1Price != null ? String(editData.zone1Price) : "",
        zone2Price:
          editData.zone2Price != null ? String(editData.zone2Price) : "",
        comboPrice: editData.comboPrice ?? "",
        sortOrder: editData.sortOrder ?? 0,
      });
    } else {
      setFormData(emptyProduct);
    }
  }, [editData]);

  const currentCategories = (formData.category || "sweets")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);

  const handleToggleCategory = (catId) => {
    let next;
    if (currentCategories.includes(catId)) {
      if (currentCategories.length === 1) return; // Keep at least one selected
      next = currentCategories.filter((c) => c !== catId);
    } else {
      next = [...currentCategories, catId];
    }
    setFormData((prev) => ({
      ...prev,
      category: next.join(","),
      categories: next,
    }));
  };

  const handleImageUpload = async (e) => {
    const rawFile = e.target.files[0];
    if (!rawFile) return;

    setLoading(true);
    setError("");
    setNotice("Compressing image...");

    try {
      // 1. Client-side high-quality compression (zero server load, crisp Retina quality)
      const file = await compressImage(rawFile, {
        maxWidth: 1200,
        maxHeight: 1200,
        quality: 0.85,
      });

      const originalKb = (rawFile.size / 1024).toFixed(0);
      const compressedKb = (file.size / 1024).toFixed(0);

      let uploadedUrl = null;

      // 2. Try Cloudinary if configured
      try {
        const signatureResponse = await fetch("/api/uploads/signature", {
          method: "POST",
        });

        if (signatureResponse.ok) {
          const signatureData = await signatureResponse.json();
          const data = new FormData();
          data.append("file", file);
          data.append("api_key", signatureData.apiKey);
          data.append("timestamp", String(signatureData.timestamp));
          data.append("folder", signatureData.folder);
          data.append("signature", signatureData.signature);

          const res = await fetch(
            `https://api.cloudinary.com/v1_1/${signatureData.cloudName}/image/upload`,
            { method: "POST", body: data },
          );
          const fileData = await res.json();
          if (res.ok && (fileData.secure_url || fileData.url)) {
            uploadedUrl = fileData.secure_url || fileData.url;
          }
        }
      } catch (cloudErr) {
        // Cloudinary check failed, continue to local upload
      }

      // 3. If Cloudinary is not configured or failed, upload directly to local server storage
      if (!uploadedUrl) {
        const localData = new FormData();
        localData.append("file", file);
        if (formData.name) {
          localData.append("productName", formData.name);
        }

        const localRes = await fetch("/api/uploads", {
          method: "POST",
          body: localData,
        });
        const localResult = await localRes.json();
        if (!localRes.ok || !localResult.url) {
          throw new Error(
            localResult.error || "Image upload failed. You can paste an image URL directly."
          );
        }
        uploadedUrl = localResult.url;
      }

      // Ensure full absolute URL (e.g. https://eminabadi.com/uploads/barfi.webp)
      if (uploadedUrl && uploadedUrl.startsWith("/") && typeof window !== "undefined") {
        uploadedUrl = `${window.location.origin}${uploadedUrl}`;
      }

      setFormData((current) => ({ ...current, image: uploadedUrl }));
      setNotice(
        rawFile.size > file.size
          ? `Image compressed (${originalKb} KB → ${compressedKb} KB) & uploaded successfully.`
          : `Image uploaded successfully (${compressedKb} KB).`
      );
    } catch (uploadError) {
      setError(uploadError.message || "Image upload failed");
    } finally {
      setLoading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");

    const method = editData ? "PUT" : "POST";
    const url = editData ? `/api/products/${editData.id}` : "/api/products";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          basePrice: Number(formData.basePrice),
          cakeSizes: formData.unit === "Pound" ? formData.cakeSizes : null,
          packetSizes: formData.unit === "Packet" ? formData.packetSizes : null,
          packetPrices: formData.unit === "Packet" ? (formData.packetPrices || {}) : null,
          zonePrices: formData.zonePrices || {},
          comboPrice:
            formData.comboPrice === "" ? null : Number(formData.comboPrice),
          sortOrder: Number(formData.sortOrder),
        }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Unable to save product");

      await fetchProducts();
      setEditData(null);
      setFormData(emptyProduct);
      setNotice("Product saved successfully.");
    } catch (saveError) {
      setError(saveError.message || "Unable to save product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 sm:p-6 md:p-8 rounded-3xl shadow-xl border border-royal-gold/20 mb-10"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-serif text-2xl font-bold text-royal-darkRed">
          {editData ? "Edit Product" : "Add New Item"}
        </h2>
        {editData && (
          <button
            type="button"
            onClick={() => setEditData(null)}
            className="text-gray-400"
          >
            <X />
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="mb-5 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
          {notice}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <input
          type="text"
          placeholder="Product Name"
          className="admin-input"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />

        <div className="relative" ref={categoryDropdownRef}>
          <button
            type="button"
            onClick={() => setIsCategoryOpen((prev) => !prev)}
            className="admin-input flex items-center justify-between text-left cursor-pointer w-full bg-white hover:border-royal-crimson transition shadow-sm py-2.5"
            title="Click to select pages/categories"
          >
            <div className="flex flex-wrap gap-1.5 items-center truncate pr-2">
              {currentCategories.length > 0 ? (
                currentCategories.map((catId) => {
                  const opt = CATEGORY_OPTIONS.find((o) => o.id === catId);
                  return (
                    <span
                      key={catId}
                      className="inline-flex items-center gap-1 rounded-lg bg-royal-crimson/10 px-2 py-0.5 text-xs font-bold text-royal-crimson border border-royal-crimson/20"
                    >
                      {opt?.label || catId}
                    </span>
                  );
                })
              ) : (
                <span className="text-gray-400 text-sm">Select Page / Category...</span>
              )}
            </div>
            <div className="flex items-center gap-1 text-gray-400 flex-shrink-0">
              <span className="text-[10px] font-semibold text-gray-500">
                {currentCategories.length} {currentCategories.length === 1 ? "Page" : "Pages"}
              </span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${isCategoryOpen ? "rotate-180 text-royal-crimson" : ""}`}
              />
            </div>
          </button>

          {isCategoryOpen && (
            <div className="absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl border border-royal-gold/40 bg-white p-3 shadow-2xl animate-fadeIn space-y-1">
              <div className="text-[11px] font-bold text-gray-500 pb-2 border-b border-gray-100 flex justify-between items-center">
                <span>Select 1 or more pages for this product:</span>
                <button
                  type="button"
                  onClick={() => setIsCategoryOpen(false)}
                  className="rounded-lg bg-royal-crimson px-2.5 py-1 text-white text-[10px] font-bold shadow-sm hover:bg-royal-darkRed transition"
                >
                  Done
                </button>
              </div>

              <div className="pt-1 space-y-1 max-h-60 overflow-y-auto">
                {CATEGORY_OPTIONS.map((opt) => {
                  const isChecked = currentCategories.includes(opt.id);
                  return (
                    <div
                      key={opt.id}
                      onClick={() => handleToggleCategory(opt.id)}
                      className={`flex items-center justify-between p-2 rounded-xl cursor-pointer text-xs transition ${
                        isChecked
                          ? "bg-royal-ivory/80 font-bold text-royal-darkRed border border-royal-gold/40 shadow-sm"
                          : "text-gray-700 hover:bg-gray-50 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`h-4 w-4 rounded-md border flex items-center justify-center transition ${
                            isChecked
                              ? "bg-royal-crimson border-royal-crimson text-white shadow-sm"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {isChecked && <Check size={12} strokeWidth={3} />}
                        </div>
                        <span className="text-xs">{opt.label}</span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-normal">
                        {opt.page}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="text-[10px] text-gray-400 pt-1 border-t border-gray-100">
                Tip: Checking multiple categories makes this item appear on all selected pages.
              </p>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Base / Fallback Price"
            className="admin-input flex-1"
            value={formData.basePrice}
            onChange={(e) =>
              setFormData({ ...formData, basePrice: e.target.value })
            }
            required
          />
          <select
            className="admin-input w-36 bg-white font-medium cursor-pointer text-royal-charcoal text-xs sm:text-sm"
            value={formData.unit || "kg"}
            onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
            required
            title="Select product measurement unit"
          >
            {UNIT_OPTIONS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
            {formData.unit &&
              !UNIT_OPTIONS.some(
                (u) => u.value.toLowerCase() === String(formData.unit).toLowerCase()
              ) && <option value={formData.unit}>{formData.unit}</option>}
          </select>
        </div>

        {/* Dynamic Zone Pricing Section */}
        <div className="col-span-1 md:col-span-2 lg:col-span-3 border-t border-gray-100 pt-3">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
              Zone-Specific Pricing (Optional — Blank uses Base Price)
            </label>
            <span className="text-[10px] text-gray-400">
              {zones.length > 0 ? `${zones.length} active zones available` : "Loading zones..."}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {(zones.length > 0
              ? zones
              : [
                  { id: 1, code: "ZONE_1", name: "North Zone (Gujranwala - Islamabad)" },
                  { id: 2, code: "ZONE_2", name: "South Zone (Lahore - Multan)" },
                ]
            ).map((zone, idx) => {
              const colors = [
                { border: "border-emerald-200", bg: "bg-emerald-50/50", text: "text-emerald-900" },
                { border: "border-blue-200", bg: "bg-blue-50/50", text: "text-blue-900" },
                { border: "border-purple-200", bg: "bg-purple-50/50", text: "text-purple-900" },
                { border: "border-amber-200", bg: "bg-amber-50/50", text: "text-amber-900" },
                { border: "border-rose-200", bg: "bg-rose-50/50", text: "text-rose-900" },
                { border: "border-indigo-200", bg: "bg-indigo-50/50", text: "text-indigo-900" },
              ];
              const c = colors[idx % colors.length];
              const val = formData.zonePrices?.[zone.id] ?? "";

              return (
                <div key={zone.id} className={`rounded-2xl border ${c.border} ${c.bg} p-3`}>
                  <label
                    className={`block text-[11px] font-bold ${c.text} mb-1 truncate`}
                    title={zone.name}
                  >
                    {zone.code}: {zone.name}
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 1500 (blank = base price)"
                    className="admin-input bg-white w-full text-xs"
                    value={val !== "" && val != null ? String(val) : ""}
                    onChange={(e) => {
                      const newVal = e.target.value;
                      setFormData((prev) => ({
                        ...prev,
                        zonePrices: {
                          ...(prev.zonePrices || {}),
                          [zone.id]: newVal,
                        },
                      }));
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2">
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Combo add-on price (optional)"
            className="admin-input flex-1"
            value={formData.comboPrice}
            onChange={(e) =>
              setFormData({ ...formData, comboPrice: e.target.value })
            }
          />
          <input
            type="number"
            min="0"
            step="1"
            placeholder="Sort order"
            className="admin-input w-28"
            value={formData.sortOrder}
            onChange={(e) =>
              setFormData({ ...formData, sortOrder: e.target.value })
            }
          />
        </div>

        {/* Cake Available Pound Sizes (Shown when Unit is Pound or Cake & Pastry is selected) */}
        {(formData.unit === "Pound" ||
          currentCategories.includes("cakes-pastries")) && (
          <div className="col-span-1 md:col-span-2 lg:col-span-3 rounded-2xl border-2 border-dashed border-royal-gold/40 bg-royal-ivory/60 p-4 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-base">🎂</span>
                <label className="text-xs font-bold uppercase tracking-wider text-royal-darkRed">
                  Available Cake Sizes (Pounds)
                </label>
              </div>
              <span className="text-[11px] text-gray-500">
                Click sizes to toggle available options for this cake
              </span>
            </div>

            {/* Quick-select chips */}
            <div className="flex flex-wrap gap-2 mb-3">
              {["0.5", "1", "1.5", "2", "2.5", "3", "4", "5", "6", "8"].map((size) => {
                const currentList = (formData.cakeSizes || "")
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean);
                const isSelected = currentList.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      let updated;
                      if (isSelected) {
                        updated = currentList.filter((s) => s !== size);
                      } else {
                        updated = [...currentList, size].sort(
                          (a, b) => parseFloat(a) - parseFloat(b)
                        );
                      }
                      setFormData({
                        ...formData,
                        cakeSizes: updated.join(", "),
                      });
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs ${
                      isSelected
                        ? "bg-royal-crimson text-white border-2 border-royal-crimson"
                        : "bg-white text-gray-700 border border-gray-300 hover:border-royal-crimson"
                    }`}
                  >
                    <span>{size === "0.5" ? "Half (0.5)" : size} Pound</span>
                    {isSelected && <Check size={12} strokeWidth={3} />}
                  </button>
                );
              })}
            </div>

            {/* Custom input & helper */}
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="e.g. 0.5, 1, 2, 5 (comma separated sizes)"
                className="admin-input flex-1 bg-white text-xs font-semibold"
                value={formData.cakeSizes || ""}
                onChange={(e) =>
                  setFormData({ ...formData, cakeSizes: e.target.value })
                }
              />
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, cakeSizes: "1, 2, 3, 5" })
                }
                className="px-3 py-2 rounded-xl text-[11px] font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
              >
                Reset Standard (1, 2, 3, 5)
              </button>
            </div>
            <p className="text-[11px] text-gray-500 mt-2">
              Tip: For example, if only 2 Pound and 5 Pound are available, select <b>2</b> and <b>5</b>. Website visitors will only be able to select those sizes.
            </p>
          </div>
        )}

        {/* Packet Available Sizes & Pricing (Shown when Unit is Packet) */}
        {formData.unit === "Packet" && (
          <div className="col-span-1 md:col-span-2 lg:col-span-3 rounded-2xl border-2 border-dashed border-amber-400/50 bg-amber-50/50 p-4 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="text-base">📦</span>
                <label className="text-xs font-bold uppercase tracking-wider text-amber-900">
                  Packet Sizes & Individual Prices (Rs.)
                </label>
              </div>
              <span className="text-[11px] text-gray-500">
                Set active sizes and their individual selling prices (e.g. Small: 100, Medium: 170, Large: 240)
              </span>
            </div>

            {/* 3 Size Cards: Small, Medium, Large */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
              {[
                { key: "Small", label: "Small Packet", desc: "e.g. Half / Mini" },
                { key: "Medium", label: "Medium Packet", desc: "Standard / Regular" },
                { key: "Large", label: "Large Packet", desc: "Family / Jumbo" },
              ].map(({ key, label, desc }) => {
                const currentList = (formData.packetSizes || "")
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean);
                const isEnabled = currentList.includes(key);
                const currentPrice = formData.packetPrices?.[key] ?? "";

                return (
                  <div
                    key={key}
                    className={`rounded-xl border p-3 transition-all ${
                      isEnabled
                        ? "bg-white border-amber-400 shadow-xs"
                        : "bg-gray-100/70 border-gray-200 opacity-60"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isEnabled}
                          onChange={(e) => {
                            let updated;
                            if (e.target.checked) {
                              const order = ["Small", "Medium", "Large"];
                              updated = Array.from(new Set([...currentList, key])).sort(
                                (a, b) => order.indexOf(a) - order.indexOf(b)
                              );
                            } else {
                              updated = currentList.filter((s) => s !== key);
                            }
                            setFormData({
                              ...formData,
                              packetSizes: updated.join(", "),
                            });
                          }}
                          className="h-4 w-4 rounded border-gray-300 text-amber-700 focus:ring-amber-500"
                        />
                        <span className="text-xs font-bold text-amber-950">{label}</span>
                      </label>
                      <span className="text-[10px] text-gray-400">{desc}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-gray-500">Rs.</span>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        disabled={!isEnabled}
                        placeholder={formData.basePrice ? `Default (${formData.basePrice})` : "Price"}
                        value={currentPrice}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFormData((prev) => ({
                            ...prev,
                            packetPrices: {
                              ...(prev.packetPrices || {}),
                              [key]: val,
                            },
                          }));
                        }}
                        className={`admin-input text-xs font-bold w-full py-1.5 ${
                          !isEnabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Custom input & helper */}
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Available sizes list: e.g. Small, Medium, Large"
                className="admin-input flex-1 bg-white text-xs font-semibold"
                value={formData.packetSizes || ""}
                onChange={(e) =>
                  setFormData({ ...formData, packetSizes: e.target.value })
                }
              />
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, packetSizes: "Small, Medium, Large" })
                }
                className="px-3 py-2 rounded-xl text-[11px] font-bold bg-white border border-gray-200 hover:bg-gray-100 text-gray-700 transition"
              >
                Reset Standard (Small, Medium, Large)
              </button>
            </div>
            <p className="text-[11px] text-gray-500 mt-2">
              Tip: Website visitors will be able to select from these packet sizes on the product card, and the exact price will update automatically.
            </p>
          </div>
        )}

        <input
          type="text"
          placeholder="Combo label (e.g. + Fries & drink)"
          className="admin-input"
          value={formData.comboLabel}
          onChange={(e) =>
            setFormData({ ...formData, comboLabel: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Tagline (Short Desc)"
          className="admin-input md:col-span-2"
          value={formData.tagline}
          onChange={(e) =>
            setFormData({ ...formData, tagline: e.target.value })
          }
        />

        <div className="flex items-center gap-4 border p-2 rounded-xl bg-gray-50">
          {formData.image && (
            <img
              src={formData.image}
              className="h-12 w-12 rounded-lg object-cover"
            />
          )}
          <label className="cursor-pointer flex items-center gap-2 text-xs font-bold text-royal-crimson">
            <Upload size={16} /> {loading ? "Uploading..." : "Upload Image"}
            <input
              type="file"
              className="hidden"
              onChange={handleImageUpload}
            />
          </label>
        </div>

        <label className="flex items-center gap-3 rounded-xl border border-gray-200 p-3 text-sm font-medium text-gray-700">
          <input
            type="checkbox"
            checked={formData.isAvailable}
            onChange={(e) =>
              setFormData({ ...formData, isAvailable: e.target.checked })
            }
            className="h-4 w-4 accent-royal-crimson"
          />
          Available in storefront
        </label>

        <input
          type="text"
          placeholder="Image URL (e.g. https://... or /uploads/...)"
          className="admin-input"
          value={formData.image}
          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
        />

        <button
          type="submit"
          disabled={loading}
          className="lg:col-span-3 bg-royal-crimson text-white py-4 rounded-2xl font-bold hover:bg-royal-darkRed transition-all flex items-center justify-center gap-2"
        >
          <Check size={20} /> {editData ? "Update Product" : "Save Product"}
        </button>
      </div>
    </form>
  );
}
