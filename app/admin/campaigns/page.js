"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Copy,
  Edit3,
  Eye,
  Megaphone,
  Monitor,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import CampaignTemplateRenderer, {
  CAMPAIGN_TEMPLATES,
} from "@/components/campaigns/CampaignTemplateRenderer";
import { calculateCampaignPrice } from "@/lib/campaign-utils";

function toLocalInputValue(dateLike) {
  const d = dateLike ? new Date(dateLike) : new Date();
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

function getDefaultForm() {
  const now = new Date();
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  return {
    title: "",
    subtitle: "",
    bannerImage: "",
    template: "royal-green-gold",
    displayLocation: "popup",
    discountType: "percentage",
    discountValue: 15,
    startDate: toLocalInputValue(now),
    endDate: toLocalInputValue(nextWeek),
    timezone: "Asia/Karachi",
    ctaText: "Claim Offer",
    ctaDestination: "add_to_cart",
    ctaUrl: "",
    targetZones: ["ALL"],
    targetCities: [],
    priority: 10,
    displayDelaySeconds: 6,
    frequencyHours: 24,
    badgeText: "",
    isActive: true,
    productIds: [],
  };
}

function getCampaignStatus(c) {
  if (!c.isActive) {
    return { label: "Paused", cls: "bg-gray-100 text-gray-700 border-gray-200" };
  }
  const now = Date.now();
  const start = new Date(c.startDate).getTime();
  const end = new Date(c.endDate).getTime();
  if (now < start) {
    return { label: "Scheduled", cls: "bg-blue-50 text-blue-700 border-blue-200" };
  }
  if (now > end) {
    return { label: "Expired", cls: "bg-red-50 text-red-700 border-red-200" };
  }
  return { label: "Active", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" };
}

export default function AdminCampaignsPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [products, setProducts] = useState([]);
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(getDefaultForm);
  const [productSearch, setProductSearch] = useState("");
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [previewMode, setPreviewMode] = useState("popup");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [campRes, prodRes, zoneRes] = await Promise.all([
        fetch("/api/admin/campaigns", { cache: "no-store" }),
        fetch("/api/products", { cache: "no-store" }),
        fetch("/api/zones", { cache: "no-store" }),
      ]);
      const campData = await campRes.json();
      const prodData = await prodRes.json();
      const zoneData = await zoneRes.json();

      if (campRes.ok && Array.isArray(campData.campaigns)) {
        setCampaigns(campData.campaigns);
      } else {
        setError(campData.error || "Failed to load campaigns");
      }

      if (Array.isArray(prodData)) {
        setProducts(prodData);
      }
      if (zoneRes.ok && Array.isArray(zoneData.zones)) {
        setZones(zoneData.zones);
      }
    } catch (err) {
      setError("Network error loading campaigns: " + err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const allCities = useMemo(() => {
    const set = new Set();
    for (const z of zones) {
      for (const a of z.areas || []) {
        if (a.cityName) set.add(a.cityName);
      }
    }
    return Array.from(set).sort();
  }, [zones]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
    );
  }, [products, productSearch]);

  // Live preview object built from current form state
  const livePreviewCampaign = useMemo(() => {
    const selectedProducts = form.productIds
      .map((pid) => products.find((p) => p.id === pid))
      .filter(Boolean)
      .map((p) => {
        const calc = calculateCampaignPrice(
          p.basePrice,
          form.discountType,
          form.discountValue
        );
        return {
          id: p.id,
          name: p.name,
          category: p.category,
          unit: p.unit,
          image: p.image,
          originalPrice: calc.originalPrice,
          discountedPrice: calc.discountedPrice,
          savings: calc.savings,
          discountLabel: calc.discountLabel,
        };
      });

    return {
      id: editingId || 0,
      title: form.title || "Special Khoya Barfi Offer",
      subtitle:
        form.subtitle ||
        "Freshly prepared pure desi ghee sweets delivered to your doorstep.",
      bannerImage: form.bannerImage || null,
      template: form.template,
      displayLocation: form.displayLocation,
      discountType: form.discountType,
      discountValue: Number(form.discountValue || 0),
      startDate: form.startDate || new Date().toISOString(),
      endDate:
        form.endDate ||
        new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      ctaText: form.ctaText || "Claim Offer",
      badgeText: form.badgeText || null,
      products: selectedProducts,
    };
  }, [form, products, editingId]);

  const aggregateStats = useMemo(() => {
    return campaigns.reduce(
      (acc, c) => {
        const st = getCampaignStatus(c);
        if (st.label === "Active") acc.activeCount++;
        acc.impressions += c.analytics?.impressions || 0;
        acc.uniqueViews += c.analytics?.uniqueViews || 0;
        acc.ctaClicks += c.analytics?.ctaClicks || 0;
        acc.addToCarts += c.analytics?.addToCarts || 0;
        acc.purchases += c.analytics?.purchases || 0;
        acc.revenue += c.analytics?.revenue || 0;
        return acc;
      },
      {
        activeCount: 0,
        impressions: 0,
        uniqueViews: 0,
        ctaClicks: 0,
        addToCarts: 0,
        purchases: 0,
        revenue: 0,
      }
    );
  }, [campaigns]);

  const openCreate = () => {
    setEditingId(null);
    setForm(getDefaultForm());
    setPreviewMode("popup");
    setError("");
    setSuccess("");
    setEditorOpen(true);
  };

  const openEdit = (c) => {
    setEditingId(c.id);
    setForm({
      title: c.title || "",
      subtitle: c.subtitle || "",
      bannerImage: c.bannerImage || "",
      template: c.template || "royal-green-gold",
      displayLocation: c.displayLocation || "popup",
      discountType: c.discountType || "percentage",
      discountValue: c.discountValue ?? 0,
      startDate: toLocalInputValue(c.startDate),
      endDate: toLocalInputValue(c.endDate),
      timezone: c.timezone || "Asia/Karachi",
      ctaText: c.ctaText || "Claim Offer",
      ctaDestination: c.ctaDestination || "add_to_cart",
      ctaUrl: c.ctaUrl || "",
      targetZones: Array.isArray(c.targetZones) && c.targetZones.length > 0 ? c.targetZones : ["ALL"],
      targetCities: Array.isArray(c.targetCities) ? c.targetCities : [],
      priority: c.priority ?? 1,
      displayDelaySeconds: c.displayDelaySeconds ?? 6,
      frequencyHours: c.frequencyHours ?? 24,
      badgeText: c.badgeText || "",
      isActive: Boolean(c.isActive),
      productIds: (c.products || []).map((cp) => cp.productId || cp.product?.id).filter(Boolean),
    });
    setPreviewMode(c.displayLocation === "banner" ? "banner" : "popup");
    setError("");
    setSuccess("");
    setEditorOpen(true);
  };

  const handleBannerUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("productName", form.title || "campaign-banner");
      const res = await fetch("/api/uploads", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setForm((prev) => ({ ...prev, bannerImage: data.url }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const payload = {
        ...form,
        startDate: new Date(form.startDate).toISOString(),
        endDate: new Date(form.endDate).toISOString(),
      };
      const url = editingId
        ? `/api/admin/campaigns/${editingId}`
        : "/api/admin/campaigns";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save campaign");

      setSuccess(
        editingId
          ? "Campaign updated successfully."
          : "Promotional campaign created successfully."
      );
      setEditorOpen(false);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (c) => {
    try {
      const res = await fetch(`/api/admin/campaigns/${c.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toggleOnly: true, isActive: !c.isActive }),
      });
      if (res.ok) {
        await loadData();
      }
    } catch (_) {}
  };

  const handleDuplicate = async (c) => {
    try {
      const res = await fetch("/api/admin/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ duplicateFromId: c.id }),
      });
      if (res.ok) {
        setSuccess(`Duplicated "${c.title}" as a paused draft.`);
        await loadData();
      }
    } catch (_) {}
  };

  const handleDelete = async (c) => {
    if (!confirm(`Delete campaign "${c.title}"? This will also remove its analytics.`)) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/campaigns/${c.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setSuccess(`Deleted "${c.title}".`);
        await loadData();
      }
    } catch (_) {}
  };

  const toggleProduct = (id) => {
    setForm((prev) => {
      const exists = prev.productIds.includes(id);
      return {
        ...prev,
        productIds: exists
          ? prev.productIds.filter((pid) => pid !== id)
          : [...prev.productIds, id],
      };
    });
  };

  const toggleZone = (code) => {
    setForm((prev) => {
      if (code === "ALL") {
        return { ...prev, targetZones: ["ALL"] };
      }
      const withoutAll = prev.targetZones.filter((z) => z !== "ALL");
      const exists = withoutAll.includes(code);
      const next = exists
        ? withoutAll.filter((z) => z !== code)
        : [...withoutAll, code];
      return { ...prev, targetZones: next.length > 0 ? next : ["ALL"] };
    });
  };

  const toggleCity = (city) => {
    setForm((prev) => {
      const exists = prev.targetCities.includes(city);
      return {
        ...prev,
        targetCities: exists
          ? prev.targetCities.filter((c) => c !== city)
          : [...prev.targetCities, city],
      };
    });
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-royal-gold">
            Marketing &amp; Promotions
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-royal-darkRed flex items-center gap-2.5 mt-1">
            <Megaphone className="text-royal-crimson" size={26} />
            Promotional Campaigns
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Create dynamic popups &amp; banners with live countdowns, zone targeting, and automatic templates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={loadData}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-royal-gold transition"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-royal-crimson px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-royal-darkRed transition"
          >
            <Plus size={17} />
            New Campaign
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {success}
        </div>
      )}

      {/* Analytics Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
            Active Campaigns
          </p>
          <p className="mt-1 text-2xl font-bold text-royal-charcoal">
            {aggregateStats.activeCount}{" "}
            <span className="text-xs font-normal text-gray-400">
              / {campaigns.length}
            </span>
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
            Impressions / Unique
          </p>
          <p className="mt-1 text-2xl font-bold text-royal-charcoal">
            {aggregateStats.impressions.toLocaleString()}{" "}
            <span className="text-xs font-normal text-gray-400">
              ({aggregateStats.uniqueViews.toLocaleString()} uniq)
            </span>
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
            CTA Clicks / Carts
          </p>
          <p className="mt-1 text-2xl font-bold text-royal-charcoal">
            {aggregateStats.ctaClicks.toLocaleString()}{" "}
            <span className="text-xs font-normal text-emerald-600">
              ({aggregateStats.addToCarts} carts)
            </span>
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
            Attributed Revenue
          </p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">
            Rs. {aggregateStats.revenue.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Campaigns List & Comparison */}
      <div className="rounded-3xl border border-gray-100 bg-white shadow-sm overflow-hidden">
        <div className="border-b border-gray-100 px-5 py-4 flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold text-gray-900 flex items-center gap-2">
            <BarChart3 size={18} className="text-royal-crimson" />
            Campaigns &amp; Performance Comparison
          </h2>
        </div>

        {loading ? (
          <div className="p-10 text-center text-sm text-gray-400">
            Loading campaigns...
          </div>
        ) : campaigns.length === 0 ? (
          <div className="p-10 text-center">
            <Sparkles className="mx-auto text-royal-gold mb-3" size={32} />
            <p className="font-semibold text-gray-700">No promotional campaigns yet</p>
            <p className="text-xs text-gray-500 mt-1">
              Click &ldquo;New Campaign&rdquo; to launch your first popup or banner offer.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-5 py-3.5">Campaign</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Discount &amp; Type</th>
                  <th className="px-4 py-3.5">Schedule</th>
                  <th className="px-4 py-3.5">Targeting</th>
                  <th className="px-4 py-3.5 text-center">Metrics</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {campaigns.map((c) => {
                  const status = getCampaignStatus(c);
                  return (
                    <tr key={c.id} className="hover:bg-gray-50/70 transition">
                      <td className="px-5 py-4">
                        <p className="font-bold text-gray-900">{c.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Template: <span className="font-medium">{c.template}</span> •{" "}
                          <span className="uppercase">{c.displayLocation}</span> • Priority{" "}
                          {c.priority}
                        </p>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          {(c.products || []).length} product(s) linked
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${status.cls}`}
                        >
                          {status.label}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-xs font-semibold text-gray-700">
                        {c.discountType === "percentage" && c.discountValue > 0
                          ? `${c.discountValue}% OFF`
                          : c.discountType === "fixed" && c.discountValue > 0
                          ? `Rs. ${c.discountValue} OFF`
                          : "No Discount"}
                      </td>
                      <td className="px-4 py-4 text-xs text-gray-600 whitespace-nowrap">
                        <div>Start: {new Date(c.startDate).toLocaleDateString()}</div>
                        <div>End: {new Date(c.endDate).toLocaleDateString()}</div>
                      </td>
                      <td className="px-4 py-4 text-xs text-gray-600">
                        {Array.isArray(c.targetCities) && c.targetCities.length > 0
                          ? `Cities: ${c.targetCities.join(", ")}`
                          : Array.isArray(c.targetZones)
                          ? c.targetZones.join(", ")
                          : "ALL"}
                      </td>
                      <td className="px-4 py-4 text-center text-xs">
                        <div className="font-bold text-gray-800">
                          {c.analytics?.impressions || 0} views •{" "}
                          {c.analytics?.ctaClicks || 0} clicks
                        </div>
                        <div className="text-[11px] text-emerald-700 font-semibold">
                          {c.analytics?.purchases || 0} orders ({c.analytics?.conversionRate || 0}% CVR)
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap space-x-1">
                        <button
                          type="button"
                          onClick={() => handleToggleActive(c)}
                          title={c.isActive ? "Pause" : "Activate"}
                          className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                        >
                          {c.isActive ? <Pause size={15} /> : <Play size={15} />}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(c)}
                          title="Edit"
                          className="rounded-lg p-1.5 text-blue-600 hover:bg-blue-50"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDuplicate(c)}
                          title="Duplicate"
                          className="rounded-lg p-1.5 text-amber-600 hover:bg-amber-50"
                        >
                          <Copy size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(c)}
                          title="Delete"
                          className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Campaign Editor + Live Preview Modal */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-2 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-7xl rounded-3xl bg-white shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b px-5 sm:px-7 py-4 bg-gray-50">
              <h2 className="font-serif text-xl font-bold text-royal-darkRed">
                {editingId ? "Edit Promotional Campaign" : "Create Promotional Campaign"}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="rounded-full p-2 text-gray-500 hover:bg-gray-200"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body: Form Left, Live Preview Right */}
            <form
              onSubmit={handleSave}
              className="grid grid-cols-1 xl:grid-cols-12 flex-1 overflow-y-auto"
            >
              {/* Form Column */}
              <div className="xl:col-span-6 p-5 sm:p-7 space-y-5 border-b xl:border-b-0 xl:border-r border-gray-200 overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Campaign Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="e.g., Eid Special Khoya Barfi Offer"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:border-royal-crimson outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Subtitle / Offer Description
                    </label>
                    <textarea
                      rows={2}
                      value={form.subtitle}
                      onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                      placeholder="Short persuasive description for customers..."
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2 text-sm focus:border-royal-crimson outline-none"
                    />
                  </div>
                </div>

                {/* Template Selector */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2">
                    Popup / Banner Design Template
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CAMPAIGN_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => setForm({ ...form, template: tpl.id })}
                        className={`flex items-start gap-3 rounded-2xl border p-3 text-left transition ${
                          form.template === tpl.id
                            ? "border-2 border-royal-crimson bg-royal-crimson/5"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <span
                          className={`h-8 w-8 rounded-xl bg-gradient-to-br border shrink-0 ${tpl.swatch}`}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-gray-900">{tpl.name}</p>
                          <p className="text-[11px] text-gray-500 line-clamp-2">
                            {tpl.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Discount & Display */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Discount Type
                    </label>
                    <select
                      value={form.discountType}
                      onChange={(e) =>
                        setForm({ ...form, discountType: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm"
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed Amount (Rs.)</option>
                      <option value="none">No Discount</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Discount Value
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={form.discountType === "percentage" ? 95 : 100000}
                      disabled={form.discountType === "none"}
                      value={form.discountValue}
                      onChange={(e) =>
                        setForm({ ...form, discountValue: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Display Location
                    </label>
                    <select
                      value={form.displayLocation}
                      onChange={(e) => {
                        const val = e.target.value;
                        setForm({ ...form, displayLocation: val });
                        if (val === "banner") setPreviewMode("banner");
                        else setPreviewMode("popup");
                      }}
                      className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm"
                    >
                      <option value="popup">Popup Modal</option>
                      <option value="banner">Promotional Banner</option>
                      <option value="both">Both Popup &amp; Banner</option>
                    </select>
                  </div>
                </div>

                {/* Schedule */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Start Date &amp; Time *
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={form.startDate}
                      onChange={(e) =>
                        setForm({ ...form, startDate: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      End Date &amp; Time *
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={form.endDate}
                      onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Timezone
                    </label>
                    <select
                      value={form.timezone}
                      onChange={(e) =>
                        setForm({ ...form, timezone: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs"
                    >
                      <option value="Asia/Karachi">Asia/Karachi (PKT)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>
                </div>

                {/* Products Selection */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Select Existing Products ({form.productIds.length} selected)
                  </label>
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search products by name or category..."
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs mb-2"
                  />
                  <div className="max-h-40 overflow-y-auto rounded-xl border border-gray-200 divide-y divide-gray-100">
                    {filteredProducts.map((p) => {
                      const checked = form.productIds.includes(p.id);
                      return (
                        <label
                          key={p.id}
                          className="flex items-center justify-between px-3 py-2 text-xs cursor-pointer hover:bg-gray-50"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleProduct(p.id)}
                              className="rounded text-royal-crimson"
                            />
                            <img
                              src={p.image}
                              alt={p.name}
                              className="h-7 w-7 rounded object-cover shrink-0"
                            />
                            <span className="font-semibold text-gray-800 truncate">
                              {p.name}
                            </span>
                          </div>
                          <span className="text-gray-500 shrink-0 ml-2">
                            Rs. {Number(p.basePrice).toLocaleString()}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Optional Banner Image Upload */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Optional Campaign Image (leave empty to use product image)
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={form.bannerImage}
                      onChange={(e) =>
                        setForm({ ...form, bannerImage: e.target.value })
                      }
                      placeholder="/uploads/... or leave blank"
                      className="flex-1 min-w-[180px] rounded-xl border border-gray-200 px-3 py-2 text-xs"
                    />
                    <label className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-bold text-gray-700 cursor-pointer hover:bg-gray-100">
                      <Upload size={14} />
                      {uploading ? "Uploading..." : "Upload"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleBannerUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* CTA & Badge */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      CTA Button Text
                    </label>
                    <input
                      type="text"
                      value={form.ctaText}
                      onChange={(e) => setForm({ ...form, ctaText: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      CTA Action / Destination
                    </label>
                    <select
                      value={form.ctaDestination}
                      onChange={(e) =>
                        setForm({ ...form, ctaDestination: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs"
                    >
                      <option value="add_to_cart">Add Product to Cart</option>
                      <option value="category_page">Go to Category Page</option>
                      <option value="product_page">View Product / Store</option>
                      <option value="custom_url">Custom URL</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Badge Override (optional)
                    </label>
                    <input
                      type="text"
                      value={form.badgeText}
                      onChange={(e) =>
                        setForm({ ...form, badgeText: e.target.value })
                      }
                      placeholder="e.g., EID SPECIAL"
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                {form.ctaDestination === "custom_url" && (
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Custom CTA URL
                    </label>
                    <input
                      type="text"
                      value={form.ctaUrl}
                      onChange={(e) => setForm({ ...form, ctaUrl: e.target.value })}
                      placeholder="/sweets or https://eminabadi.com/barfi"
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs"
                    />
                  </div>
                )}

                {/* Location Targeting */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Target Delivery Zones
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => toggleZone("ALL")}
                      className={`rounded-full px-3 py-1 text-xs font-bold border ${
                        form.targetZones.includes("ALL")
                          ? "bg-royal-crimson text-white border-royal-crimson"
                          : "bg-white text-gray-600 border-gray-200"
                      }`}
                    >
                      All Locations
                    </button>
                    {zones.map((z) => (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => toggleZone(z.code)}
                        className={`rounded-full px-3 py-1 text-xs font-bold border ${
                          form.targetZones.includes(z.code)
                            ? "bg-royal-crimson text-white border-royal-crimson"
                            : "bg-white text-gray-600 border-gray-200"
                        }`}
                      >
                        {z.name} ({z.code})
                      </button>
                    ))}
                  </div>

                  {allCities.length > 0 && (
                    <div className="mt-2.5">
                      <p className="text-[11px] font-semibold text-gray-500 mb-1">
                        Optional Specific Cities (leave empty to target whole selected zone):
                      </p>
                      <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                        {allCities.map((city) => (
                          <button
                            key={city}
                            type="button"
                            onClick={() => toggleCity(city)}
                            className={`rounded-lg px-2 py-0.5 text-[11px] border ${
                              form.targetCities.includes(city)
                                ? "bg-emerald-600 text-white border-emerald-600 font-bold"
                                : "bg-gray-50 text-gray-600 border-gray-200"
                            }`}
                          >
                            {city}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Priority, Delay, Frequency, Active */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-end">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Priority
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={form.priority}
                      onChange={(e) =>
                        setForm({ ...form, priority: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Delay (sec)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={120}
                      value={form.displayDelaySeconds}
                      onChange={(e) =>
                        setForm({ ...form, displayDelaySeconds: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Freq (hours)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={720}
                      value={form.frequencyHours}
                      onChange={(e) =>
                        setForm({ ...form, frequencyHours: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-800 pb-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(e) =>
                        setForm({ ...form, isActive: e.target.checked })
                      }
                      className="rounded text-royal-crimson"
                    />
                    Active / Enabled
                  </label>
                </div>

                <div className="pt-3 flex items-center justify-end gap-3 border-t">
                  <button
                    type="button"
                    onClick={() => setEditorOpen(false)}
                    className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-xl bg-royal-crimson px-6 py-2.5 text-sm font-bold text-white shadow hover:bg-royal-darkRed disabled:opacity-60"
                  >
                    {saving
                      ? "Saving..."
                      : editingId
                      ? "Update Campaign"
                      : "Publish Campaign"}
                  </button>
                </div>
              </div>

              {/* Live Preview Column */}
              <div className="xl:col-span-6 bg-gray-100 p-5 sm:p-7 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-600">
                    <Eye size={15} className="text-royal-crimson" />
                    Live Preview
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="inline-flex rounded-xl bg-white p-1 border border-gray-200">
                      <button
                        type="button"
                        onClick={() => setPreviewMode("popup")}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                          previewMode === "popup"
                            ? "bg-royal-crimson text-white"
                            : "text-gray-600"
                        }`}
                      >
                        Popup
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewMode("banner")}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                          previewMode === "banner"
                            ? "bg-royal-crimson text-white"
                            : "text-gray-600"
                        }`}
                      >
                        Banner
                      </button>
                    </div>
                    <div className="inline-flex rounded-xl bg-white p-1 border border-gray-200">
                      <button
                        type="button"
                        onClick={() => setPreviewDevice("desktop")}
                        title="Desktop Preview"
                        className={`p-1.5 rounded-lg ${
                          previewDevice === "desktop"
                            ? "bg-gray-900 text-white"
                            : "text-gray-600"
                        }`}
                      >
                        <Monitor size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewDevice("mobile")}
                        title="Mobile Preview"
                        className={`p-1.5 rounded-lg ${
                          previewDevice === "mobile"
                            ? "bg-gray-900 text-white"
                            : "text-gray-600"
                        }`}
                      >
                        <Smartphone size={15} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex-1 flex items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-900/15 p-3 sm:p-5 overflow-auto">
                  <CampaignTemplateRenderer
                    campaign={livePreviewCampaign}
                    mode={previewMode}
                    previewDevice={previewDevice}
                    onClose={() => {}}
                    onCtaClick={() => {}}
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
