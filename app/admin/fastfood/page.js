"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Flame,
  HelpCircle,
  Image as ImageIcon,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Trash2,
  Upload,
  Utensils,
  UtensilsCrossed,
  X,
  Layers,
  CupSoda,
  Award,
} from "lucide-react";
import { DEFAULT_FASTFOOD_CONFIG } from "../../../lib/store-settings-defaults";
import { compressImage } from "../../../lib/image-compressor";

export default function ManageFastFoodPage() {
  const [config, setConfig] = useState(DEFAULT_FASTFOOD_CONFIG);
  const [dbProducts, setDbProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("deals"); // 'deals' | 'sides-drinks' | 'hero' | 'crafter'
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  // Deal modal or editing state
  const [editingDealIndex, setEditingDealIndex] = useState(null);
  const [dealModalOpen, setDealModalOpen] = useState(false);
  const [dealForm, setDealForm] = useState({
    id: "",
    name: "",
    description: "",
    basePrice: 650,
    badge: "",
    image: "",
  });
  const [uploadingDealImage, setUploadingDealImage] = useState(false);
  const [uploadingHeroBg, setUploadingHeroBg] = useState(false);

  // Side modal or inline adding
  const [newSide, setNewSide] = useState({ name: "", price: 120, detail: "" });
  const [newDrink, setNewDrink] = useState({ name: "", price: 100 });

  useEffect(() => {
    async function loadData() {
      try {
        const [configRes, productsRes] = await Promise.all([
          fetch("/api/settings/fastfood"),
          fetch("/api/products"),
        ]);

        if (configRes.ok) {
          const cfg = await configRes.json();
          if (cfg && cfg.hero) {
            setConfig(cfg);
          }
        }

        if (productsRes.ok) {
          const products = await productsRes.json();
          if (Array.isArray(products)) {
            setDbProducts(
              products.filter((p) =>
                (p.category || "")
                  .toLowerCase()
                  .split(",")
                  .map((c) => c.trim())
                  .includes("fastfood")
              )
            );
          }
        }
      } catch (err) {
        console.warn("Error loading fastfood config:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  async function saveConfiguration(customConfig) {
    setSaving(true);
    setNotice("");
    setError("");

    const dataToSave = customConfig || config;

    try {
      const res = await fetch("/api/settings/fastfood", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSave),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save configuration");

      setConfig(data.fastfoodConfig || dataToSave);
      setNotice(data.message || "Fast food page settings saved successfully!");

      if (typeof window !== "undefined") {
        try {
          localStorage.removeItem("eminabadi_store_settings");
        } catch (_) {}
      }
    } catch (err) {
      setError(err.message || "Failed to save settings");
    } finally {
      setSaving(false);
    }
  }

  // DEAL HANDLERS
  function openAddDealModal() {
    setDealForm({
      id: `deal-${Date.now()}`,
      name: "",
      description: "",
      basePrice: 650,
      badge: "Special Deal",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    });
    setEditingDealIndex(null);
    setDealModalOpen(true);
  }

  function openEditDealModal(index) {
    const target = config.comboCrafter.deals[index];
    setDealForm({ ...target });
    setEditingDealIndex(index);
    setDealModalOpen(true);
  }

  async function handleDealImageUpload(file) {
    if (!file) return;
    setUploadingDealImage(true);
    setError("");

    try {
      const compressed = await compressImage(file, {
        maxWidth: 1000,
        maxHeight: 1000,
        quality: 0.85,
      });

      const formData = new FormData();
      formData.append("file", compressed);
      formData.append("productName", dealForm.name || "combo-deal");

      const res = await fetch("/api/uploads", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Image upload failed");
      }

      let url = data.url;
      if (url.startsWith("/") && typeof window !== "undefined") {
        url = `${window.location.origin}${url}`;
      }

      setDealForm((prev) => ({ ...prev, image: url }));
    } catch (err) {
      setError(err.message || "Image upload failed");
    } finally {
      setUploadingDealImage(false);
    }
  }

  async function handleHeroBgUpload(file) {
    if (!file) return;
    setUploadingHeroBg(true);
    setError("");
    setNotice("Compressing and uploading Fast Food hero background...");

    try {
      const compressed = await compressImage(file, {
        maxWidth: 1920,
        maxHeight: 1080,
        quality: 0.85,
      });

      const formData = new FormData();
      formData.append("file", compressed);
      formData.append("productName", "fastfood-hero-bg");

      const res = await fetch("/api/uploads", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Image upload failed");
      }

      let url = data.url;
      if (url.startsWith("/") && typeof window !== "undefined") {
        url = `${window.location.origin}${url}`;
      }

      setConfig((prev) => ({
        ...prev,
        hero: { ...prev.hero, bgImage: url },
      }));
      setNotice("Hero background uploaded! Click 'Save All Changes' to persist.");
    } catch (err) {
      setError(err.message || "Background image upload failed");
    } finally {
      setUploadingHeroBg(false);
    }
  }

  function handleSaveDeal(e) {
    e.preventDefault();
    if (!dealForm.name.trim()) {
      setError("Deal name is required");
      return;
    }

    const currentDeals = [...config.comboCrafter.deals];
    const newDealObj = {
      ...dealForm,
      basePrice: Number(dealForm.basePrice) > 0 ? Number(dealForm.basePrice) : 500,
    };

    if (editingDealIndex !== null) {
      currentDeals[editingDealIndex] = newDealObj;
    } else {
      currentDeals.push(newDealObj);
    }

    const updatedConfig = {
      ...config,
      comboCrafter: {
        ...config.comboCrafter,
        deals: currentDeals,
      },
    };

    setConfig(updatedConfig);
    setDealModalOpen(false);
    setEditingDealIndex(null);
    setNotice("Deal updated in list! Click 'Save All Changes' to make it live.");
  }

  function handleDeleteDeal(index) {
    if (!confirm("Are you sure you want to delete this combo deal?")) return;
    const currentDeals = config.comboCrafter.deals.filter((_, i) => i !== index);
    setConfig({
      ...config,
      comboCrafter: {
        ...config.comboCrafter,
        deals: currentDeals,
      },
    });
    setNotice("Deal removed from list! Click 'Save All Changes' to make it live.");
  }

  function moveDeal(index, direction) {
    const list = [...config.comboCrafter.deals];
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= list.length) return;
    const temp = list[index];
    list[index] = list[targetIdx];
    list[targetIdx] = temp;
    setConfig({
      ...config,
      comboCrafter: {
        ...config.comboCrafter,
        deals: list,
      },
    });
  }

  // SIDES & DRINKS HANDLERS
  function handleAddSide(e) {
    e.preventDefault();
    if (!newSide.name.trim()) return;

    const sides = [
      ...config.comboCrafter.sides,
      {
        id: `side-${Date.now()}`,
        name: newSide.name.trim(),
        price: Number(newSide.price) || 0,
        detail: newSide.detail.trim(),
      },
    ];

    setConfig({
      ...config,
      comboCrafter: {
        ...config.comboCrafter,
        sides,
      },
    });

    setNewSide({ name: "", price: 120, detail: "" });
    setNotice("New side added! Click 'Save All Changes' to persist.");
  }

  function handleDeleteSide(index) {
    const sides = config.comboCrafter.sides.filter((_, i) => i !== index);
    setConfig({
      ...config,
      comboCrafter: {
        ...config.comboCrafter,
        sides,
      },
    });
  }

  function handleAddDrink(e) {
    e.preventDefault();
    if (!newDrink.name.trim()) return;

    const drinks = [
      ...config.comboCrafter.drinks,
      {
        id: `drink-${Date.now()}`,
        name: newDrink.name.trim(),
        price: Number(newDrink.price) || 0,
      },
    ];

    setConfig({
      ...config,
      comboCrafter: {
        ...config.comboCrafter,
        drinks,
      },
    });

    setNewDrink({ name: "", price: 100 });
    setNotice("New beverage added! Click 'Save All Changes' to persist.");
  }

  function handleDeleteDrink(index) {
    const drinks = config.comboCrafter.drinks.filter((_, i) => i !== index);
    setConfig({
      ...config,
      comboCrafter: {
        ...config.comboCrafter,
        drinks,
      },
    });
  }

  function resetToDefaults() {
    if (confirm("Reset Fast Food page and Combo Crafter back to initial defaults?")) {
      setConfig(DEFAULT_FASTFOOD_CONFIG);
      saveConfiguration(DEFAULT_FASTFOOD_CONFIG);
    }
  }

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="animate-spin text-royal-crimson" size={32} />
      </div>
    );
  }

  return (
    <div className="max-w-6xl space-y-8 pb-16">
      {/* Top Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-royal-crimson/10 text-royal-crimson">
              <Flame size={18} />
            </span>
            <h1 className="font-serif text-3xl font-bold text-royal-darkRed">
              Manage Fast Food &amp; Deals
            </h1>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Customize the Fast Food page hero text, Royal Combo Deals, Crispy Sides, and Beverages.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/fastfood"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
          >
            <ExternalLink size={14} className="text-gray-500" /> View Live Page
          </Link>
          <button
            type="button"
            onClick={() => saveConfiguration()}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-royal-crimson px-6 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-royal-darkRed disabled:opacity-50"
          >
            {saving ? <Loader2 className="animate-spin" size={15} /> : <Save size={15} />}
            {saving ? "Saving..." : "Save All Changes"}
          </button>
        </div>
      </div>

      {/* Global Notice / Error */}
      {notice && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
          <Check size={18} className="text-emerald-600" />
          {notice}
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">
          <X size={18} className="text-red-600" />
          {error}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("deals")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
            activeTab === "deals"
              ? "bg-royal-crimson text-white shadow"
              : "bg-white text-gray-600 hover:bg-gray-100"
          }`}
        >
          <UtensilsCrossed size={16} />
          Combo Deals (Step 1)
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px]">
            {config.comboCrafter?.deals?.length || 0}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("sides-drinks")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
            activeTab === "sides-drinks"
              ? "bg-royal-crimson text-white shadow"
              : "bg-white text-gray-600 hover:bg-gray-100"
          }`}
        >
          <CupSoda size={16} />
          Crispy Sides &amp; Drinks (Steps 2 &amp; 3)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("hero")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
            activeTab === "hero"
              ? "bg-royal-crimson text-white shadow"
              : "bg-white text-gray-600 hover:bg-gray-100"
          }`}
        >
          <Layers size={16} />
          Page &amp; Hero Content
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("crafter")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
            activeTab === "crafter"
              ? "bg-royal-crimson text-white shadow"
              : "bg-white text-gray-600 hover:bg-gray-100"
          }`}
        >
          <Award size={16} />
          Crafter Headings &amp; Badges
        </button>
      </div>

      {/* TAB 1: COMBO DEALS (STEP 1) */}
      {activeTab === "deals" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between rounded-2xl bg-amber-50/60 border border-amber-200/80 p-4">
            <div>
              <h2 className="text-sm font-bold text-royal-darkRed">
                Royal Combo Meal Crafter — Step 1 Deals
              </h2>
              <p className="text-xs text-gray-600 mt-0.5">
                These deals appear in the <strong>&quot;1. Select Deal / Combo&quot;</strong> dropdown on the Fast Food page.
              </p>
            </div>
            <button
              type="button"
              onClick={openAddDealModal}
              className="inline-flex items-center gap-2 rounded-xl bg-royal-crimson px-4 py-2.5 text-xs font-bold text-white shadow transition hover:bg-royal-darkRed"
            >
              <Plus size={16} /> Create New Deal
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {config.comboCrafter?.deals?.map((deal, idx) => (
              <div
                key={deal.id || idx}
                className="group relative flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-royal-gold"
              >
                <div className="h-24 w-24 flex-none overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                  <img
                    src={deal.image || "/images/fast-food-placeholder.jpg"}
                    alt={deal.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-royal-gold/20 px-2 py-0.5 text-[10px] font-bold text-royal-darkRed">
                      {deal.badge || "Deal"}
                    </span>
                    <span className="font-serif text-base font-bold text-royal-crimson">
                      Rs. {Number(deal.basePrice).toLocaleString()}
                    </span>
                  </div>

                  <h3 className="mt-1 truncate font-serif text-sm font-bold text-royal-charcoal">
                    {deal.name}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                    {deal.description || "No items specified"}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2 text-xs">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveDeal(idx, -1)}
                        disabled={idx === 0}
                        title="Move Up"
                        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-20"
                      >
                        <ChevronUp size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveDeal(idx, 1)}
                        disabled={idx === config.comboCrafter.deals.length - 1}
                        title="Move Down"
                        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-20"
                      >
                        <ChevronDown size={14} />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditDealModal(idx)}
                        className="text-xs font-semibold text-royal-crimson hover:underline"
                      >
                        Edit Deal
                      </button>
                      <span className="text-gray-300">|</span>
                      <button
                        type="button"
                        onClick={() => handleDeleteDeal(idx)}
                        className="text-gray-400 hover:text-red-600"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: SIDES & DRINKS (STEPS 2 & 3) */}
      {activeTab === "sides-drinks" && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Crispy Sides */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="border-b border-gray-100 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-royal-goldDark">
                Step 2 Manager
              </span>
              <h2 className="font-serif text-lg font-bold text-royal-darkRed">
                Crispy Sides
              </h2>
              <p className="text-xs text-gray-500">
                Options shown in <strong>&quot;2. Select crispy side&quot;</strong>.
              </p>
            </div>

            {/* List */}
            <div className="mt-4 space-y-2">
              {config.comboCrafter?.sides?.map((side, idx) => (
                <div
                  key={side.id || idx}
                  className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/60 p-3"
                >
                  <div>
                    <span className="block text-xs font-bold text-royal-charcoal">
                      {side.name}
                    </span>
                    <span className="block text-[11px] text-gray-400">
                      {side.detail}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-royal-crimson">
                      +Rs. {side.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteSide(idx)}
                      className="text-gray-400 hover:text-red-600"
                      title="Remove side"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add New Side */}
            <form onSubmit={handleAddSide} className="mt-6 border-t border-gray-100 pt-4 space-y-3">
              <h3 className="text-xs font-bold text-royal-charcoal">Add New Crispy Side</h3>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Side name (e.g. Masala Fries)"
                  required
                  value={newSide.name}
                  onChange={(e) => setNewSide({ ...newSide, name: e.target.value })}
                  className="rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-royal-crimson"
                />
                <input
                  type="number"
                  placeholder="Additional Price (Rs.)"
                  required
                  min="0"
                  value={newSide.price}
                  onChange={(e) => setNewSide({ ...newSide, price: e.target.value })}
                  className="rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-royal-crimson"
                />
              </div>
              <input
                type="text"
                placeholder="Description detail (e.g. Crispy crinkle cuts with chaat masala)"
                value={newSide.detail}
                onChange={(e) => setNewSide({ ...newSide, detail: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-royal-crimson"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-royal-charcoal px-4 py-2 text-xs font-bold text-white hover:bg-black"
              >
                <Plus size={14} /> Add Side
              </button>
            </form>
          </div>

          {/* Cold Beverages */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="border-b border-gray-100 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-royal-goldDark">
                Step 3 Manager
              </span>
              <h2 className="font-serif text-lg font-bold text-royal-darkRed">
                Cold Beverages
              </h2>
              <p className="text-xs text-gray-500">
                Options shown in <strong>&quot;3. Select cold beverage&quot;</strong>.
              </p>
            </div>

            {/* List */}
            <div className="mt-4 space-y-2">
              {config.comboCrafter?.drinks?.map((drink, idx) => (
                <div
                  key={drink.id || idx}
                  className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/60 p-3"
                >
                  <span className="text-xs font-bold text-royal-charcoal">
                    {drink.name}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-royal-crimson">
                      +Rs. {drink.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteDrink(idx)}
                      className="text-gray-400 hover:text-red-600"
                      title="Remove beverage"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add New Drink */}
            <form onSubmit={handleAddDrink} className="mt-6 border-t border-gray-100 pt-4 space-y-3">
              <h3 className="text-xs font-bold text-royal-charcoal">Add New Cold Beverage</h3>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Drink name (e.g. Pakola Ice Cream Soda)"
                  required
                  value={newDrink.name}
                  onChange={(e) => setNewDrink({ ...newDrink, name: e.target.value })}
                  className="rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-royal-crimson"
                />
                <input
                  type="number"
                  placeholder="Additional Price (Rs.)"
                  required
                  min="0"
                  value={newDrink.price}
                  onChange={(e) => setNewDrink({ ...newDrink, price: e.target.value })}
                  className="rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-royal-crimson"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-royal-charcoal px-4 py-2 text-xs font-bold text-white hover:bg-black"
              >
                <Plus size={14} /> Add Beverage
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: PAGE & HERO CONTENT */}
      {activeTab === "hero" && (
        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10 space-y-6">
          <div>
            <h2 className="font-serif text-xl font-bold text-royal-darkRed">
              Fast Food Page Hero Banner
            </h2>
            <p className="text-xs text-gray-500">
              Customize the prominent top hero banner image for the /fastfood page.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600">
              Hero Banner Image URL <span className="font-normal text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 text-[11px] ml-1.5">Recommended: 1920 × 500 px (Keep logo/text in center)</span>
              <div className="mt-1.5 flex gap-2">
                <input
                  type="url"
                  value={config.hero?.bgImage || ""}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      hero: { ...config.hero, bgImage: e.target.value },
                    })
                  }
                  placeholder="https://... or upload banner image"
                  className="flex-1 rounded-xl border border-gray-200 px-3 py-2.5 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                />
                <label
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 ${
                    uploadingHeroBg ? "pointer-events-none opacity-60" : ""
                  }`}
                >
                  {uploadingHeroBg ? (
                    <Loader2 className="animate-spin" size={14} />
                  ) : (
                    <Upload size={14} />
                  )}
                  <span>{uploadingHeroBg ? "Uploading..." : "Upload & Compress"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleHeroBgUpload(file);
                      e.target.value = "";
                    }}
                  />
                </label>
                {config.hero?.bgImage && (
                  <button
                    type="button"
                    onClick={() =>
                      setConfig({
                        ...config,
                        hero: { ...config.hero, bgImage: "" },
                      })
                    }
                    className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 text-red-600 hover:bg-red-100"
                    title="Remove banner image"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </label>

            {config.hero?.bgImage && (
              <div className="relative mt-2 h-28 w-full max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-inner">
                <img
                  src={config.hero.bgImage}
                  alt="Fast Food Hero Banner Preview"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: CRAFTER HEADINGS & TRUST BADGES */}
      {activeTab === "crafter" && (
        <div className="space-y-8">
          {/* Crafter Headings */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10 space-y-6">
            <div>
              <h2 className="font-serif text-xl font-bold text-royal-darkRed">
                Combo Meal Crafter Section Headings
              </h2>
              <p className="text-xs text-gray-500">
                Titles and step labels displayed in the Royal Combo Meal Crafter box.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-gray-600">
                Crafter Badge
                <input
                  type="text"
                  value={config.comboCrafter?.badge || ""}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      comboCrafter: { ...config.comboCrafter, badge: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                />
              </label>

              <label className="block text-xs font-semibold text-gray-600">
                Crafter Section Heading
                <input
                  type="text"
                  value={config.comboCrafter?.heading || ""}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      comboCrafter: { ...config.comboCrafter, heading: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                />
              </label>

              <label className="block text-xs font-semibold text-gray-600 sm:col-span-2">
                Crafter Description
                <input
                  type="text"
                  value={config.comboCrafter?.description || ""}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      comboCrafter: { ...config.comboCrafter, description: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                />
              </label>

              <label className="block text-xs font-semibold text-gray-600">
                Step 1 Label
                <input
                  type="text"
                  value={config.comboCrafter?.step1Title || ""}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      comboCrafter: { ...config.comboCrafter, step1Title: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                />
              </label>

              <label className="block text-xs font-semibold text-gray-600">
                Step 2 Label
                <input
                  type="text"
                  value={config.comboCrafter?.step2Title || ""}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      comboCrafter: { ...config.comboCrafter, step2Title: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                />
              </label>

              <label className="block text-xs font-semibold text-gray-600">
                Step 3 Label
                <input
                  type="text"
                  value={config.comboCrafter?.step3Title || ""}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      comboCrafter: { ...config.comboCrafter, step3Title: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                />
              </label>

              <label className="block text-xs font-semibold text-gray-600">
                Step 4 Label
                <input
                  type="text"
                  value={config.comboCrafter?.step4Title || ""}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      comboCrafter: { ...config.comboCrafter, step4Title: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                />
              </label>
            </div>
          </div>

          {/* Quality Trust Highlights (4 Badges) */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10 space-y-6">
            <div>
              <h2 className="font-serif text-xl font-bold text-royal-darkRed">
                Quality &amp; Trust Highlights (4 Cards)
              </h2>
              <p className="text-xs text-gray-500">
                Featured below the Fast Food hero section.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {config.trustIndicators?.map((card, idx) => (
                <div key={idx} className="rounded-2xl border border-gray-100 bg-gray-50/50 p-4 space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-royal-crimson">
                    Card #{idx + 1}
                  </span>
                  <label className="block text-xs font-semibold text-gray-600">
                    Title
                    <input
                      type="text"
                      value={card.title || ""}
                      onChange={(e) => {
                        const list = [...config.trustIndicators];
                        list[idx] = { ...list[idx], title: e.target.value };
                        setConfig({ ...config, trustIndicators: list });
                      }}
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs outline-none focus:border-royal-crimson"
                    />
                  </label>
                  <label className="block text-xs font-semibold text-gray-600">
                    Detail Subtext
                    <input
                      type="text"
                      value={card.detail || ""}
                      onChange={(e) => {
                        const list = [...config.trustIndicators];
                        list[idx] = { ...list[idx], detail: e.target.value };
                        setConfig({ ...config, trustIndicators: list });
                      }}
                      className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs outline-none focus:border-royal-crimson"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Sticky Action Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={resetToDefaults}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-royal-crimson"
        >
          <RotateCcw size={14} /> Reset Page to Default Content
        </button>

        <button
          type="button"
          onClick={() => saveConfiguration()}
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-royal-crimson px-8 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-royal-darkRed disabled:opacity-50"
        >
          {saving ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
          {saving ? "Saving Fast Food Changes..." : "Save All Changes"}
        </button>
      </div>

      {/* DEAL ADD / EDIT MODAL */}
      {dealModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="font-serif text-xl font-bold text-royal-darkRed">
                {editingDealIndex !== null ? "Edit Combo Deal" : "Create New Combo Deal"}
              </h2>
              <button
                type="button"
                onClick={() => setDealModalOpen(false)}
                className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveDeal} className="mt-6 space-y-4">
              <label className="block text-xs font-semibold text-gray-700">
                Deal Name
                <input
                  type="text"
                  required
                  value={dealForm.name}
                  onChange={(e) => setDealForm({ ...dealForm, name: e.target.value })}
                  placeholder="e.g. Zinger Burger Feast Deal"
                  className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-royal-crimson"
                />
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-gray-700">
                  Base Deal Price (Rs.)
                  <input
                    type="number"
                    required
                    min="1"
                    value={dealForm.basePrice}
                    onChange={(e) => setDealForm({ ...dealForm, basePrice: e.target.value })}
                    placeholder="650"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-royal-crimson"
                  />
                </label>

                <label className="block text-xs font-semibold text-gray-700">
                  Deal Badge
                  <input
                    type="text"
                    value={dealForm.badge}
                    onChange={(e) => setDealForm({ ...dealForm, badge: e.target.value })}
                    placeholder="e.g. Best Seller / Chef Choice"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-royal-crimson"
                  />
                </label>
              </div>

              {/* Fast Food Items Included / Description */}
              <div>
                <label className="block text-xs font-semibold text-gray-700">
                  Fast Food Products Included in this Deal
                </label>
                <textarea
                  rows={2}
                  value={dealForm.description}
                  onChange={(e) => setDealForm({ ...dealForm, description: e.target.value })}
                  placeholder="e.g. 1x Signature Zinger Burger + 1x Crispy Piece + 1x Garlic Dip"
                  className="mt-1 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm outline-none focus:border-royal-crimson"
                />

                {/* Quick Add Helper from existing fastfood menu */}
                {dbProducts.length > 0 && (
                  <div className="mt-2">
                    <span className="text-[11px] text-gray-400">
                      Quick Add from Fast Food Menu:
                    </span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {dbProducts.slice(0, 8).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            const current = dealForm.description ? `${dealForm.description} + ` : "";
                            setDealForm({
                              ...dealForm,
                              description: `${current}1x ${p.name}`,
                              image: dealForm.image || p.image,
                            });
                          }}
                          className="rounded-lg border border-gray-200 bg-gray-50 px-2 py-0.5 text-[11px] font-medium text-gray-600 hover:border-royal-crimson hover:bg-white"
                        >
                          + {p.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Image Upload & URL */}
              <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-royal-charcoal">
                  Deal Image
                </label>
                <div className="mt-3 flex items-center gap-4">
                  <div className="h-16 w-16 flex-none overflow-hidden rounded-xl border border-gray-200 bg-white">
                    {dealForm.image ? (
                      <img
                        src={dealForm.image}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-gray-300">
                        <ImageIcon size={20} />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        id="deal-image-file"
                        className="hidden"
                        onChange={(e) => handleDealImageUpload(e.target.files?.[0])}
                      />
                      <label
                        htmlFor="deal-image-file"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
                      >
                        {uploadingDealImage ? (
                          <Loader2 className="animate-spin text-royal-crimson" size={14} />
                        ) : (
                          <Upload size={14} className="text-royal-crimson" />
                        )}
                        {uploadingDealImage ? "Uploading..." : "Upload Image"}
                      </label>
                    </div>
                    <p className="text-[10px] text-gray-400">
                      Auto-compressed &amp; optimized for web
                    </p>
                  </div>
                </div>

                <input
                  type="text"
                  value={dealForm.image}
                  onChange={(e) => setDealForm({ ...dealForm, image: e.target.value })}
                  placeholder="https://... image URL"
                  className="mt-3 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setDealModalOpen(false)}
                  className="rounded-xl border border-gray-200 px-5 py-2.5 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-royal-crimson px-6 py-2.5 text-xs font-bold text-white hover:bg-royal-darkRed"
                >
                  {editingDealIndex !== null ? "Update Deal" : "Add to List"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

