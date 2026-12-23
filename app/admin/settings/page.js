"use client";

import { useEffect, useState } from "react";
import {
  Award,
  Cake,
  Check,
  Crown,
  Flame,
  Gift,
  Globe,
  Image as ImageIcon,
  KeyRound,
  Layout,
  Loader2,
  Lock,
  Phone,
  Save,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useStoreSettings } from "../../../context/StoreSettingsContext";
import { DEFAULT_SPECIALTIES } from "../../../lib/store-settings-defaults";
import { compressImage } from "../../../lib/image-compressor";

const fields = [
  { name: "storeName", label: "Store name", type: "text" },
  { name: "phone", label: "Primary phone", type: "tel" },
  { name: "secondaryPhone", label: "Secondary phone", type: "tel" },
  { name: "whatsappNumber", label: "WhatsApp number (country code, digits only)", type: "tel" },
  { name: "email", label: "Order email", type: "email" },
  { name: "openingHours", label: "Opening hours", type: "text" },
  { name: "facebookUrl", label: "Facebook URL", type: "url" },
  { name: "instagramUrl", label: "Instagram URL", type: "url" },
  { name: "tiktokUrl", label: "TikTok URL", type: "url" },
];

export default function SettingsPage() {
  const { settings, isLoaded, refreshSettings } = useStoreSettings();
  const [form, setForm] = useState(settings);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingIndex, setUploadingIndex] = useState(null);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingFavicon, setUploadingFavicon] = useState(false);
  const [uploadingPrideBg, setUploadingPrideBg] = useState(false);
  const [uploadingBarfiHero, setUploadingBarfiHero] = useState(false);
  const [uploadingHeroBg, setUploadingHeroBg] = useState({});
  const [selectedHeroIdInput, setSelectedHeroIdInput] = useState("");
  const [heroActionLoading, setHeroActionLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  // Admin password change states
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordNotice, setPasswordNotice] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    setForm({
      ...settings,
      specialties: settings.specialties || DEFAULT_SPECIALTIES,
      logoUrl: settings.logoUrl || "/images/Logo-02.png",
      faviconUrl: settings.faviconUrl || "/favicon.ico",
      prideBgImage: settings.prideBgImage || "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=1400&q=85",
      heroDescription: settings.heroDescription || "Prepared under time-honored artisanal recipes using pure condensed buffalo milk, slow-cooked in traditional copper pots, and rich in dry fruit crunch.",
      heroBadge1: settings.heroBadge1 || "100% Desi Ghee",
      heroBadge2: settings.heroBadge2 || "Reg# 598092",
      heroBadge3: settings.heroBadge3 || "Fresh Daily",
      prideBadge: settings.prideBadge || "Heritage in every crumb",
      prideTitle: settings.prideTitle || "Welcome to Eminabadi Sweets & Bakers",
      prideDescription: settings.prideDescription || "Where every sweet and bakery item is crafted to spread celebration and happiness. We take pride in carrying forward the timeless culinary heritage of Eminabad.",
      prideButtonText: settings.prideButtonText || "Taste the legacy",
      prideSubtext: settings.prideSubtext || "Made with 100% buffalo khoya",
      prideRibbonHeading: settings.prideRibbonHeading || "Our Pride, Your Delight",
      trustStats: settings.trustStats && settings.trustStats.length > 0 ? settings.trustStats : [
        { value: "100%", label: "Pure Desi Ghee", detail: "Zero vegetable fats" },
        { value: "50+", label: "Years of Tradition", detail: "Generations of master Halwais" },
        { value: "25k+", label: "Happy Customers", detail: "Across major cities" },
        { value: "Fresh", label: "Daily Production", detail: "Vacuum seal available" },
      ],
      barfiHeroBadge: settings.barfiHeroBadge || "Our Flagship Culinary Pride · Reg# 598092",
      barfiHeroTitle: settings.barfiHeroTitle || "The Eminabadi Barfi",
      barfiHeroSubtitle: settings.barfiHeroSubtitle || "Pure Condensed Buffalo Khoya, Simmered in 100% Desi Ghee.",
      barfiHeroDescription: settings.barfiHeroDescription || "For generations, the authentic recipe of Eminabadi Barfi has stood unmatched. Slow-cooked in traditional pans with handpicked pistachios and cardamom.",
      barfiHeroImage: settings.barfiHeroImage || "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=900&q=85",
      barfiHeroBgImage: settings.barfiHeroBgImage || "",
      barfiSecretBadge: settings.barfiSecretBadge || "Artisanal Process",
      barfiSecretTitle: settings.barfiSecretTitle || "Our Secret to the Royal Taste",

      sweetsHeroBadge: settings.sweetsHeroBadge || "100% Desi Ghee & Buffalo Khoya",
      sweetsHeroTitle: settings.sweetsHeroTitle || "Shahi Sweets Collection",
      sweetsHeroSubtitle: settings.sweetsHeroSubtitle || "Handcrafted every morning with time-tested recipes and the finest ingredients.",
      sweetsHeroBgImage: settings.sweetsHeroBgImage || "",
      mixMithaiPrice: settings.mixMithaiPrice ?? 1400,

      bakeryHeroBadge: settings.bakeryHeroBadge || "Heritage Oven & Daily Morning Bake",
      bakeryHeroTitle: settings.bakeryHeroTitle || "Artisanal Bakery & Royal Confectionery",
      bakeryHeroSubtitle: settings.bakeryHeroSubtitle || "Freshly Baked with Pure Butter & Desi Ghee",
      bakeryHeroDescription: settings.bakeryHeroDescription || "From fragrant Nan Khatai baked with cardamom and almonds to rich Belgian chocolate celebration cakes, our bakers bring fresh golden delights from the oven every morning.",
      bakeryHeroBgImage: settings.bakeryHeroBgImage || "",

      cakesHeroBadge: settings.cakesHeroBadge || "Freshly Baked & Handcrafted Celebration Delights",
      cakesHeroTitle: settings.cakesHeroTitle || "Royal Cakes & Fresh Pastries",
      cakesHeroSubtitle: settings.cakesHeroSubtitle || "From rich Belgian dark chocolate cakes to melt-in-mouth cream pastries, freshly baked daily.",
      cakesHeroBgImage: settings.cakesHeroBgImage || "",

      fastfoodHeroBgImage: settings.fastfoodHeroBgImage || "",

      contactHeroBadge: settings.contactHeroBadge || "Helpline & Shadi Orders",
      contactHeroTitle: settings.contactHeroTitle || "Get In Touch",
      contactHeroSubtitle: settings.contactHeroSubtitle || "Planning an event or bulk sweet order? Our team is ready to help seven days a week.",

      footerDescription: settings.footerDescription || "Eminabadi Barfi is celebrated nationwide for pure buffalo khoya, authentic Desi Ghee aroma, and a golden culinary heritage. Reg # 598092.",
      footerNavTitle: settings.footerNavTitle || "Quick Navigation",
      footerDelicaciesTitle: settings.footerDelicaciesTitle || "Top Delicacies",
      footerDelicacies: settings.footerDelicacies && settings.footerDelicacies.length > 0 ? settings.footerDelicacies : [
        "Special Khoya Barfi",
        "Pista Malai Barfi",
        "Shahi Motichoor Laddu",
        "Desi Ghee Gulab Jamun",
        "Multani Sohan Halwa",
        "Dry Fruit Gift Boxes",
      ],
      footerStoreTitle: settings.footerStoreTitle || "Store & Orders",
    });
  }, [settings]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) setProducts(data);
        }
      } catch (e) {
        console.warn("Could not load products list:", e);
      } finally {
        setLoadingProducts(false);
      }
    }
    loadProducts();
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setNotice("");
    setError("");
  }

  function updateSpecialty(index, key, value) {
    setForm((current) => {
      const list = [...(current.specialties || DEFAULT_SPECIALTIES)];
      list[index] = { ...list[index], [key]: value };
      return { ...current, specialties: list };
    });
    setNotice("");
    setError("");
  }

  function updateTrustStat(index, key, value) {
    setForm((current) => {
      const list = [...(current.trustStats || [])];
      list[index] = { ...list[index], [key]: value };
      return { ...current, trustStats: list };
    });
    setNotice("");
    setError("");
  }

  async function handleSpecialtyImageUpload(index, rawFile) {
    if (!rawFile) return;
    setUploadingIndex(index);
    setError("");
    setNotice("Compressing image...");

    try {
      // 1. High-quality client-side compression (optimal for Namecheap shared hosting)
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
        const sigRes = await fetch("/api/uploads/signature", { method: "POST" });
        if (sigRes.ok) {
          const sigData = await sigRes.json();
          if (sigData.configured && sigData.signature) {
            const uploadData = new FormData();
            uploadData.append("file", file);
            uploadData.append("api_key", sigData.apiKey);
            uploadData.append("timestamp", String(sigData.timestamp));
            uploadData.append("folder", sigData.folder);
            uploadData.append("signature", sigData.signature);

            const res = await fetch(
              `https://api.cloudinary.com/v1_1/${sigData.cloudName}/image/upload`,
              { method: "POST", body: uploadData }
            );
            const data = await res.json();
            if (res.ok && (data.secure_url || data.url)) {
              uploadedUrl = data.secure_url || data.url;
            }
          }
        }
      } catch (cloudErr) {
        // Cloudinary check failed, continue to local upload
      }

      // 3. If Cloudinary is not configured, upload to local server
      if (!uploadedUrl) {
        const localData = new FormData();
        localData.append("file", file);
        const cat = (form.specialties || DEFAULT_SPECIALTIES)[index];
        if (cat?.title) {
          localData.append("productName", cat.title);
        }

        const localRes = await fetch("/api/uploads", {
          method: "POST",
          body: localData,
        });
        const localResult = await localRes.json();
        if (!localRes.ok || !localResult.url) {
          throw new Error(
            localResult.error || "Failed to upload image. Please paste image URL manually."
          );
        }
        uploadedUrl = localResult.url;
      }

      // Ensure full absolute URL
      if (uploadedUrl && uploadedUrl.startsWith("/") && typeof window !== "undefined") {
        uploadedUrl = `${window.location.origin}${uploadedUrl}`;
      }

      updateSpecialty(index, "image", uploadedUrl);
      setNotice(
        rawFile.size > file.size
          ? `Specialty ${index + 1} image compressed (${originalKb} KB → ${compressedKb} KB) & uploaded!`
          : `Specialty ${index + 1} image uploaded (${compressedKb} KB)!`
      );
    } catch (err) {
      setError(err.message || "Failed to upload image. Please paste image URL manually.");
    } finally {
      setUploadingIndex(null);
    }
  }

  async function handleLogoUpload(rawFile) {
    if (!rawFile) return;
    setUploadingLogo(true);
    setError("");
    setNotice("Compressing logo image...");

    try {
      const file = await compressImage(rawFile, {
        maxWidth: 800,
        maxHeight: 400,
        quality: 0.9,
      });

      const localData = new FormData();
      localData.append("file", file);
      localData.append("productName", "store-logo");

      const localRes = await fetch("/api/uploads", {
        method: "POST",
        body: localData,
      });
      const localResult = await localRes.json();
      if (!localRes.ok || !localResult.url) {
        throw new Error(localResult.error || "Failed to upload logo.");
      }

      let uploadedUrl = localResult.url;
      if (uploadedUrl && uploadedUrl.startsWith("/") && typeof window !== "undefined") {
        uploadedUrl = `${window.location.origin}${uploadedUrl}`;
      }

      setForm((cur) => ({ ...cur, logoUrl: uploadedUrl }));
      setNotice("Store logo uploaded successfully! Click 'Save All Settings' below to persist changes.");
    } catch (err) {
      setError(err.message || "Failed to upload logo.");
    } finally {
      setUploadingLogo(false);
    }
  }

  async function handleFaviconUpload(rawFile) {
    if (!rawFile) return;
    setUploadingFavicon(true);
    setError("");
    setNotice("Compressing favicon image...");

    try {
      const file = await compressImage(rawFile, {
        maxWidth: 128,
        maxHeight: 128,
        quality: 0.9,
      });

      const localData = new FormData();
      localData.append("file", file);
      localData.append("productName", "favicon");

      const localRes = await fetch("/api/uploads", {
        method: "POST",
        body: localData,
      });
      const localResult = await localRes.json();
      if (!localRes.ok || !localResult.url) {
        throw new Error(localResult.error || "Failed to upload favicon.");
      }

      let uploadedUrl = localResult.url;
      if (uploadedUrl && uploadedUrl.startsWith("/") && typeof window !== "undefined") {
        uploadedUrl = `${window.location.origin}${uploadedUrl}`;
      }

      setForm((cur) => ({ ...cur, faviconUrl: uploadedUrl }));
      setNotice("Favicon uploaded successfully! Click 'Save All Settings' below to persist changes.");
    } catch (err) {
      setError(err.message || "Failed to upload favicon.");
    } finally {
      setUploadingFavicon(false);
    }
  }

  async function handlePrideBgUpload(rawFile) {
    if (!rawFile) return;
    setUploadingPrideBg(true);
    setError("");
    setNotice("Compressing background image...");

    try {
      const file = await compressImage(rawFile, {
        maxWidth: 1920,
        maxHeight: 1080,
        quality: 0.85,
      });

      const localData = new FormData();
      localData.append("file", file);
      localData.append("productName", "our-pride-bg");

      const localRes = await fetch("/api/uploads", {
        method: "POST",
        body: localData,
      });
      const localResult = await localRes.json();
      if (!localRes.ok || !localResult.url) {
        throw new Error(localResult.error || "Failed to upload background image.");
      }

      let uploadedUrl = localResult.url;
      if (uploadedUrl && uploadedUrl.startsWith("/") && typeof window !== "undefined") {
        uploadedUrl = `${window.location.origin}${uploadedUrl}`;
      }

      setForm((cur) => ({ ...cur, prideBgImage: uploadedUrl }));
      setNotice("'Our Pride, Your Delight' background image uploaded successfully! Click 'Save All Settings' below to persist changes.");
    } catch (err) {
      setError(err.message || "Failed to upload background image.");
    } finally {
      setUploadingPrideBg(false);
    }
  }

  async function handleBarfiHeroUpload(rawFile) {
    if (!rawFile) return;
    setUploadingBarfiHero(true);
    setError("");
    setNotice("Compressing barfi hero image...");

    try {
      const file = await compressImage(rawFile, {
        maxWidth: 1400,
        maxHeight: 1400,
        quality: 0.85,
      });

      const localData = new FormData();
      localData.append("file", file);
      localData.append("productName", "barfi-hero");

      const localRes = await fetch("/api/uploads", {
        method: "POST",
        body: localData,
      });
      const localResult = await localRes.json();
      if (!localRes.ok || !localResult.url) {
        throw new Error(localResult.error || "Failed to upload barfi hero image.");
      }

      let uploadedUrl = localResult.url;
      if (uploadedUrl && uploadedUrl.startsWith("/") && typeof window !== "undefined") {
        uploadedUrl = `${window.location.origin}${uploadedUrl}`;
      }

      setForm((cur) => ({ ...cur, barfiHeroImage: uploadedUrl }));
      setNotice("Barfi page hero image uploaded successfully! Click 'Save All Settings' below to persist changes.");
    } catch (err) {
      setError(err.message || "Failed to upload barfi hero image.");
    } finally {
      setUploadingBarfiHero(false);
    }
  }

  async function handleHeroBgUpload(rawFile, fieldKey, label) {
    if (!rawFile) return;
    setUploadingHeroBg((cur) => ({ ...cur, [fieldKey]: true }));
    setError("");
    setNotice(`Compressing and uploading ${label} background image...`);

    try {
      const file = await compressImage(rawFile, {
        maxWidth: 1920,
        maxHeight: 1080,
        quality: 0.85,
      });

      const localData = new FormData();
      localData.append("file", file);
      localData.append("productName", `${fieldKey}-bg`);

      const localRes = await fetch("/api/uploads", {
        method: "POST",
        body: localData,
      });
      const localResult = await localRes.json();
      if (!localRes.ok || !localResult.url) {
        throw new Error(localResult.error || `Failed to upload ${label} background.`);
      }

      let uploadedUrl = localResult.url;
      if (uploadedUrl && uploadedUrl.startsWith("/") && typeof window !== "undefined") {
        uploadedUrl = `${window.location.origin}${uploadedUrl}`;
      }

      setForm((cur) => ({ ...cur, [fieldKey]: uploadedUrl }));
      setNotice(`${label} background image uploaded successfully! Click 'Save All Settings' below to persist changes.`);
    } catch (err) {
      setError(err.message || `Failed to upload ${label} background.`);
    } finally {
      setUploadingHeroBg((cur) => ({ ...cur, [fieldKey]: false }));
    }
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault();
    setPasswordSaving(true);
    setPasswordNotice("");
    setPasswordError("");

    try {
      const res = await fetch("/api/settings/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update admin password");
      }
      setPasswordNotice(data.message || "Admin password updated successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPasswordError(err.message);
    } finally {
      setPasswordSaving(false);
    }
  }

  // Quick Hero Product handlers (Enforcing single-product rule)
  async function handleSetHeroProduct(productId) {
    if (!productId) return;
    setHeroActionLoading(true);
    setError("");
    setNotice("");

    try {
      const res = await fetch("/api/settings/hero-product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: Number(productId) }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to set Hero product");
      }

      setForm((cur) => ({ ...cur, heroProductId: Number(productId) }));
      setSelectedHeroIdInput("");
      await refreshSettings();
      setNotice(data.message || "Hero product updated!");
    } catch (err) {
      setError(err.message);
    } finally {
      setHeroActionLoading(false);
    }
  }

  async function handleUnselectHeroProduct() {
    setHeroActionLoading(true);
    setError("");
    setNotice("");

    try {
      const res = await fetch("/api/settings/hero-product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: null }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to unselect Hero product");
      }

      setForm((cur) => ({ ...cur, heroProductId: null }));
      setSelectedHeroIdInput("");
      await refreshSettings();
      setForm((cur) => ({ ...cur, heroProductId: null }));
      setNotice(data.message || "Hero product unselected!");
    } catch (err) {
      setError(err.message);
    } finally {
      setHeroActionLoading(false);
    }
  }

  async function saveSettings(event) {
    event.preventDefault();
    setSaving(true);
    setNotice("");
    setError("");

    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          deliveryFee: Number(form.deliveryFee),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to save settings");

      await refreshSettings();
      setNotice("All store settings and specialties saved successfully!");
    } catch (saveError) {
      setError(saveError.message || "Unable to save settings.");
    } finally {
      setSaving(false);
    }
  }

  // Resolve currently active Hero product
  const activeHeroProduct = form.heroProductId
    ? products.find((p) => Number(p.id) === Number(form.heroProductId)) || (settings.heroProductId ? settings.heroProduct : null)
    : null;

  return (
    <div className="max-w-5xl space-y-8 pb-12">
      <div>
        <h1 className="font-serif text-3xl font-bold text-royal-darkRed">
          Store &amp; Website Content Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage contact numbers, Hero section featured product, and Homepage specialties.
        </p>
      </div>

      <form
        onSubmit={saveSettings}
        className="space-y-8 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10"
      >
        {/* Global Notices */}
        {notice && (
          <div role="status" className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm font-semibold text-emerald-800 flex items-center gap-2">
            <Check size={18} className="text-emerald-600" />
            {notice}
          </div>
        )}
        {error && (
          <div role="alert" className="rounded-2xl bg-red-50 border border-red-200 p-4 text-sm font-semibold text-red-800 flex items-center gap-2">
            <X size={18} className="text-red-600" />
            {error}
          </div>
        )}

        {/* 1. STORE CONTACT */}
        <fieldset disabled={!isLoaded || saving}>
          <legend className="mb-4 font-serif text-xl font-bold text-royal-charcoal flex items-center gap-2">
            Store Contact &amp; Details
          </legend>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.slice(0, 6).map((field) => (
              <label
                key={field.name}
                className="block text-xs font-semibold text-gray-600"
              >
                {field.label}
                <input
                  name={field.name}
                  type={field.type}
                  required={!field.name.startsWith("secondary")}
                  value={form[field.name] || ""}
                  onChange={updateField}
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                />
              </label>
            ))}
            <label className="block text-xs font-semibold text-gray-600 sm:col-span-2">
              Store address
              <textarea
                name="address"
                required
                rows={2}
                value={form.address || ""}
                onChange={updateField}
                className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
              />
            </label>
          </div>
        </fieldset>

        {/* BRANDING: LOGO & FAVICON */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <legend className="mb-4 font-serif text-xl font-bold text-royal-charcoal flex items-center gap-2">
            <Globe className="text-royal-crimson" size={22} />
            Website Branding (Logo &amp; Favicon)
          </legend>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Store Logo */}
            <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-royal-charcoal">
                Store Logo
              </label>
              <p className="mt-0.5 text-[11px] text-gray-500">
                Shown on the main header, footer, mobile drawer, and admin sidebar.
              </p>
              
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-16 w-32 flex-none items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white p-2">
                  {form.logoUrl ? (
                    <img
                      src={form.logoUrl}
                      alt="Logo preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <ImageIcon className="text-gray-300" size={24} />
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      id="logo-file-upload"
                      className="hidden"
                      onChange={(e) => handleLogoUpload(e.target.files?.[0])}
                    />
                    <label
                      htmlFor="logo-file-upload"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
                    >
                      {uploadingLogo ? (
                        <Loader2 className="animate-spin text-royal-crimson" size={14} />
                      ) : (
                        <Upload size={14} className="text-royal-crimson" />
                      )}
                      {uploadingLogo ? "Compressing & Uploading..." : "Upload Logo"}
                    </label>
                  </div>
                  {form.logoUrl !== "/images/Logo-02.png" && (
                    <button
                      type="button"
                      onClick={() => setForm((cur) => ({ ...cur, logoUrl: "/images/Logo-02.png" }))}
                      className="block text-[11px] text-royal-crimson hover:underline"
                    >
                      Reset to Default Logo
                    </button>
                  )}
                </div>
              </div>
              <input
                type="text"
                name="logoUrl"
                value={form.logoUrl || ""}
                onChange={updateField}
                placeholder="https://eminabadi.com/images/Logo-02.png"
                className="mt-3 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
              />
            </div>

            {/* Favicon */}
            <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-royal-charcoal">
                Browser Favicon (.ico / .png)
              </label>
              <p className="mt-0.5 text-[11px] text-gray-500">
                Shown in browser tab, bookmarks, and mobile home screen shortcuts.
              </p>
              
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-16 w-16 flex-none items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white p-2">
                  {form.faviconUrl ? (
                    <img
                      src={form.faviconUrl}
                      alt="Favicon preview"
                      className="h-8 w-8 object-contain"
                    />
                  ) : (
                    <Globe className="text-gray-300" size={24} />
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*,.ico"
                      id="favicon-file-upload"
                      className="hidden"
                      onChange={(e) => handleFaviconUpload(e.target.files?.[0])}
                    />
                    <label
                      htmlFor="favicon-file-upload"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
                    >
                      {uploadingFavicon ? (
                        <Loader2 className="animate-spin text-royal-crimson" size={14} />
                      ) : (
                        <Upload size={14} className="text-royal-crimson" />
                      )}
                      {uploadingFavicon ? "Compressing & Uploading..." : "Upload Favicon"}
                    </label>
                  </div>
                  {form.faviconUrl !== "/favicon.ico" && (
                    <button
                      type="button"
                      onClick={() => setForm((cur) => ({ ...cur, faviconUrl: "/favicon.ico" }))}
                      className="block text-[11px] text-royal-crimson hover:underline"
                    >
                      Reset to Default Favicon
                    </button>
                  )}
                </div>
              </div>
              <input
                type="text"
                name="faviconUrl"
                value={form.faviconUrl || ""}
                onChange={updateField}
                placeholder="/favicon.ico or full image URL"
                className="mt-3 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
              />
            </div>
          </div>
        </fieldset>

        {/* 2. SOCIAL LINKS */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <legend className="mb-4 font-serif text-xl font-bold text-royal-charcoal">
            Social Links
          </legend>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {fields.slice(6).map((field) => (
              <label
                key={field.name}
                className="block text-xs font-semibold text-gray-600"
              >
                {field.label}
                <input
                  name={field.name}
                  type={field.type}
                  value={form[field.name] || ""}
                  onChange={updateField}
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                />
              </label>
            ))}
          </div>
        </fieldset>

        {/* 3. WEBSITE HEADER & HERO CONTENT */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <legend className="mb-4 font-serif text-xl font-bold text-royal-charcoal">
            Website Header &amp; Hero Content
          </legend>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-gray-600 sm:col-span-2">
              Top Announcement Bar Notice
              <input
                name="announcement"
                type="text"
                placeholder="Fresh Delivery Across Pakistan & Special Event Catering"
                value={form.announcement || ""}
                onChange={updateField}
                className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
              />
            </label>

            <label className="block text-xs font-semibold text-gray-600">
              Hero Top Badge
              <input
                name="heroBadge"
                type="text"
                placeholder="Authentic Shahi Heritage Since 1970"
                value={form.heroBadge || ""}
                onChange={updateField}
                className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
              />
            </label>

            <label className="block text-xs font-semibold text-gray-600">
              Hero Main Title
              <input
                name="heroTitle"
                type="text"
                placeholder="Legendary Eminabadi Barfi"
                value={form.heroTitle || ""}
                onChange={updateField}
                className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
              />
            </label>

            <label className="block text-xs font-semibold text-gray-600 sm:col-span-2">
              Hero Subtitle / Tagline
              <input
                name="heroSubtitle"
                type="text"
                placeholder="Pure Desi Ghee. Traditional Khoya. Unmatched Royal Flavour."
                value={form.heroSubtitle || ""}
                onChange={updateField}
                className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
              />
            </label>

            <label className="block text-xs font-semibold text-gray-600 sm:col-span-2">
              Hero Section Detailed Story / Description
              <textarea
                name="heroDescription"
                rows={2}
                placeholder="Prepared under time-honored artisanal recipes using pure condensed buffalo milk, slow-cooked in traditional copper pots, and rich in dry fruit crunch."
                value={form.heroDescription || ""}
                onChange={updateField}
                className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
              />
            </label>

            <label className="block text-xs font-semibold text-gray-600">
              Hero Badge 1 (Left Icon)
              <input
                name="heroBadge1"
                type="text"
                placeholder="100% Desi Ghee"
                value={form.heroBadge1 || ""}
                onChange={updateField}
                className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
              />
            </label>

            <label className="block text-xs font-semibold text-gray-600">
              Hero Badge 2 (Center Icon)
              <input
                name="heroBadge2"
                type="text"
                placeholder="Reg# 598092"
                value={form.heroBadge2 || ""}
                onChange={updateField}
                className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
              />
            </label>

            <label className="block text-xs font-semibold text-gray-600 sm:col-span-2">
              Hero Badge 3 (Right Icon)
              <input
                name="heroBadge3"
                type="text"
                placeholder="Fresh Daily"
                value={form.heroBadge3 || ""}
                onChange={updateField}
                className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
              />
            </label>
          </div>

          {/* HERO SECTION FEATURED PRODUCT SELECTION (Single-product lock rule) */}
          <div className="mt-8 rounded-2xl border-2 border-royal-gold/40 bg-royal-ivory/60 p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-royal-darkRed flex items-center gap-2">
                  <Star className="text-royal-gold fill-royal-gold" size={18} />
                  Home Page Hero Section Product (Signature Delicacy)
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  Sirf 1 product Hero section mein display ho sakti hai. Kisi doosri product ko select karne ke liye pehle mojooda product ko <strong>Unselect</strong> karein.
                </p>
              </div>
            </div>

            {/* Condition 1: A product is currently locked as Hero Product */}
            {form.heroProductId && activeHeroProduct ? (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-royal-gold bg-white p-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <img
                    src={activeHeroProduct.image}
                    alt={activeHeroProduct.name}
                    className="h-16 w-16 rounded-xl object-cover border border-royal-gold/30"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                        <Lock size={10} /> Active in Hero Section
                      </span>
                      <span className="text-[11px] font-semibold text-gray-400 capitalize">
                        ({activeHeroProduct.category})
                      </span>
                    </div>
                    <h4 className="font-bold text-royal-darkRed text-base mt-0.5">
                      {activeHeroProduct.name}
                    </h4>
                    <p className="text-xs text-gray-500 font-medium">
                      Rs. {activeHeroProduct.basePrice} / {activeHeroProduct.unit || "kg"}
                      {activeHeroProduct.tagline && ` • ${activeHeroProduct.tagline}`}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={heroActionLoading}
                  onClick={handleUnselectHeroProduct}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100 transition-all disabled:opacity-50"
                >
                  {heroActionLoading ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Trash2 size={14} />
                  )}
                  Unselect Hero Product
                </button>
              </div>
            ) : (
              /* Condition 2: No product is currently selected (Selection enabled) */
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-3 items-center">
                  <select
                    disabled={loadingProducts || heroActionLoading}
                    value={selectedHeroIdInput}
                    onChange={(e) => setSelectedHeroIdInput(e.target.value)}
                    className="w-full flex-1 rounded-xl border border-gray-300 bg-white px-3.5 py-3 text-xs font-medium text-gray-800 outline-none transition focus:border-royal-crimson"
                  >
                    <option value="">-- Choose a product to feature on Home Page Hero --</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} - Rs. {p.basePrice}/{p.unit} ({p.category})
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    disabled={!selectedHeroIdInput || heroActionLoading}
                    onClick={() => handleSetHeroProduct(selectedHeroIdInput)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-royal-crimson px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-royal-darkRed transition-all disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {heroActionLoading ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Check size={14} />
                    )}
                    Set as Hero Product
                  </button>
                </div>
                <p className="text-[11px] text-gray-500 italic">
                  💡 Tip: Hero product set karne ke baad doosri product ke liye selection lock ho jayegi taake ghalti se override na ho.
                </p>
              </div>
            )}
          </div>
        </fieldset>

        {/* 4. EXPLORE OUR SPECIALTIES (3 HOMEPAGE CATEGORIES) */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <div className="mb-6">
            <legend className="font-serif text-xl font-bold text-royal-charcoal flex items-center gap-2">
              <Crown className="text-royal-gold" size={22} />
              Explore Our Specialties (3 Home Page Cards)
            </legend>
            <p className="text-xs text-gray-500 mt-1">
              Homepage par "Explore Our Specialties" heading ke tehat aane wali 3 categories ki pictures, titles, aur descriptions ko yahan se update karein.
            </p>
          </div>

          <div className="space-y-6">
            {(form.specialties || DEFAULT_SPECIALTIES).map((cat, idx) => (
              <div
                key={cat.id || idx}
                className="rounded-2xl border border-gray-200 bg-gray-50/50 p-5 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-gray-200/80 pb-3">
                  <h4 className="text-sm font-bold text-royal-crimson uppercase tracking-wider">
                    Category #{idx + 1}: {cat.title || `Specialty ${idx + 1}`}
                  </h4>
                  <span className="text-[11px] font-semibold text-gray-400">
                    Links to: {cat.href}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  {/* Image Preview & Upload (4 Cols) */}
                  <div className="lg:col-span-4 space-y-2">
                    <span className="block text-xs font-semibold text-gray-600">
                      Category Picture
                    </span>
                    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
                      {cat.image ? (
                        <img
                          src={cat.image}
                          alt={cat.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-gray-400">
                          <ImageIcon size={32} />
                        </div>
                      )}
                      {uploadingIndex === idx && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-xs font-bold gap-2">
                          <Loader2 size={16} className="animate-spin" /> Uploading...
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-royal-crimson bg-white px-3 py-1.5 text-xs font-bold text-royal-crimson hover:bg-royal-crimson hover:text-white transition-all">
                        <Upload size={13} />
                        Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploadingIndex !== null}
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              handleSpecialtyImageUpload(idx, e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                      <span className="text-[10px] text-gray-400">or paste URL below</span>
                    </div>

                    <input
                      type="text"
                      placeholder="Image URL (e.g. https://... or /uploads/...)"
                      value={cat.image || ""}
                      onChange={(e) => updateSpecialty(idx, "image", e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                    />
                  </div>

                  {/* Texts and Descriptions (8 Cols) */}
                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block text-xs font-semibold text-gray-600">
                      Category Title
                      <input
                        type="text"
                        value={cat.title || ""}
                        onChange={(e) => updateSpecialty(idx, "title", e.target.value)}
                        placeholder="e.g. Royal Sweets & Barfi"
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson font-bold"
                      />
                    </label>

                    <label className="block text-xs font-semibold text-gray-600">
                      Badge Text
                      <input
                        type="text"
                        value={cat.badge || ""}
                        onChange={(e) => updateSpecialty(idx, "badge", e.target.value)}
                        placeholder="e.g. Main Specialty"
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                      />
                    </label>

                    <label className="block text-xs font-semibold text-gray-600 sm:col-span-2">
                      Short Description (Main Headline)
                      <input
                        type="text"
                        value={cat.description || ""}
                        onChange={(e) => updateSpecialty(idx, "description", e.target.value)}
                        placeholder="e.g. Eminabadi Barfi, Kaju Katli, Gulab Jamun..."
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                      />
                    </label>

                    <label className="block text-xs font-semibold text-gray-600 sm:col-span-2">
                      Detailed Subtext (Story / Detail)
                      <textarea
                        rows={2}
                        value={cat.detail || ""}
                        onChange={(e) => updateSpecialty(idx, "detail", e.target.value)}
                        placeholder="Prepared with pure condensed milk..."
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                      />
                    </label>

                    <label className="block text-xs font-semibold text-gray-600">
                      Button Label
                      <input
                        type="text"
                        value={cat.button || ""}
                        onChange={(e) => updateSpecialty(idx, "button", e.target.value)}
                        placeholder="e.g. View Sweets Menu"
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                      />
                    </label>

                    <label className="block text-xs font-semibold text-gray-600">
                      Count Tag (e.g. 25+ varieties)
                      <input
                        type="text"
                        value={cat.count || ""}
                        onChange={(e) => updateSpecialty(idx, "count", e.target.value)}
                        placeholder="e.g. 25+ varieties"
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                      />
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </fieldset>

        {/* 5. HOMEPAGE HERITAGE & PRIDE SECTION BACKGROUND */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <div className="mb-4">
            <legend className="font-serif text-xl font-bold text-royal-charcoal flex items-center gap-2">
              <ImageIcon className="text-royal-crimson" size={22} />
              &quot;Our Pride, Your Delight&quot; Section Background
            </legend>
            <p className="text-xs text-gray-500 mt-1">
              Homepage par jahan <strong>&quot;Our Pride, Your Delight&quot;</strong> aur <strong>&quot;Welcome to Eminabadi Sweets &amp; Bakers&quot;</strong> heading aati hay, uss section ki background image yahan se update karein.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-5">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
              {/* Preview with dark overlay just like live website */}
              <div className="lg:col-span-5">
                <div
                  className="relative h-44 w-full overflow-hidden rounded-2xl border-2 border-royal-gold/40 bg-cover bg-center shadow-md flex items-end p-4"
                  style={{
                    backgroundImage: `url('${form.prideBgImage || "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=1400&q=85"}')`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/80 rounded-2xl" />
                  <div className="relative z-10 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-royal-goldBright">
                      Live Preview Overlay
                    </span>
                    <h4 className="font-script text-xl text-royal-goldLight">
                      Our Pride, Your Delight
                    </h4>
                  </div>
                </div>
              </div>

              {/* Upload Controls & URL input */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      id="pride-bg-file-upload"
                      className="hidden"
                      onChange={(e) => handlePrideBgUpload(e.target.files?.[0])}
                    />
                    <label
                      htmlFor="pride-bg-file-upload"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-royal-crimson px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-royal-darkRed transition"
                    >
                      {uploadingPrideBg ? (
                        <Loader2 className="animate-spin text-white" size={14} />
                      ) : (
                        <Upload size={14} className="text-white" />
                      )}
                      {uploadingPrideBg ? "Compressing & Uploading..." : "Upload New Background Image"}
                    </label>
                  </div>

                  {form.prideBgImage !== "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=1400&q=85" && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((cur) => ({
                          ...cur,
                          prideBgImage:
                            "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=1400&q=85",
                        }))
                      }
                      className="text-xs text-royal-crimson hover:underline"
                    >
                      Reset to Default Image
                    </button>
                  )}
                </div>

                <label className="block text-xs font-semibold text-gray-600">
                  Background Image URL
                  <input
                    type="text"
                    name="prideBgImage"
                    value={form.prideBgImage || ""}
                    onChange={updateField}
                    placeholder="https://... background image URL"
                    className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                  />
                </label>
                <p className="text-[11px] text-gray-400">
                  ⚡ Recommendation: High-resolution landscape photo (1920x1080). Auto-compressed on upload for high speed.
                </p>
              </div>
            </div>

            {/* Our Pride Text Content Controls */}
            <div className="mt-6 border-t border-gray-200/70 pt-5 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-royal-crimson">
                Section Headings &amp; Text Content
              </h4>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-gray-600 sm:col-span-2">
                  Curved Ribbon Heading
                  <input
                    name="prideRibbonHeading"
                    type="text"
                    placeholder="Our Pride, Your Delight"
                    value={form.prideRibbonHeading || ""}
                    onChange={updateField}
                    className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs outline-none focus:border-royal-crimson font-serif font-bold text-royal-darkRed"
                  />
                </label>

                <label className="block text-xs font-semibold text-gray-600">
                  Section Top Badge
                  <input
                    name="prideBadge"
                    type="text"
                    placeholder="Heritage in every crumb"
                    value={form.prideBadge || ""}
                    onChange={updateField}
                    className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                  />
                </label>

                <label className="block text-xs font-semibold text-gray-600">
                  Section Main Heading
                  <input
                    name="prideTitle"
                    type="text"
                    placeholder="Welcome to Eminabadi Sweets & Bakers"
                    value={form.prideTitle || ""}
                    onChange={updateField}
                    className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                  />
                </label>

                <label className="block text-xs font-semibold text-gray-600 sm:col-span-2">
                  Detailed Description
                  <textarea
                    name="prideDescription"
                    rows={3}
                    placeholder="Where every sweet and bakery item is crafted to spread celebration and happiness..."
                    value={form.prideDescription || ""}
                    onChange={updateField}
                    className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                  />
                </label>

                <label className="block text-xs font-semibold text-gray-600">
                  Button Text
                  <input
                    name="prideButtonText"
                    type="text"
                    placeholder="Taste the legacy"
                    value={form.prideButtonText || ""}
                    onChange={updateField}
                    className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                  />
                </label>

                <label className="block text-xs font-semibold text-gray-600">
                  Subtext Beside Button
                  <input
                    name="prideSubtext"
                    type="text"
                    placeholder="Made with 100% buffalo khoya"
                    value={form.prideSubtext || ""}
                    onChange={updateField}
                    className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                  />
                </label>
              </div>
            </div>
          </div>
        </fieldset>

        {/* 6. HOMEPAGE TRUST & QUALITY STATS (4 CARDS BEFORE FOOTER) */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <div className="mb-4">
            <legend className="font-serif text-xl font-bold text-royal-charcoal flex items-center gap-2">
              <Award className="text-royal-crimson" size={22} />
              Homepage Trust &amp; Quality Stats (4 Badges Above Footer)
            </legend>
            <p className="text-xs text-gray-500 mt-1">
              Homepage par footer se theek pehle aane walay 4 gold &amp; crimson stat cards (100% Desi Ghee, 50+ Years, etc.) ko yahan se customize karein.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(form.trustStats || []).slice(0, 4).map((stat, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-gray-200 bg-gray-50/50 p-4 space-y-3"
              >
                <span className="block text-xs font-bold uppercase tracking-wider text-royal-crimson border-b border-gray-200 pb-1.5">
                  Card #{idx + 1}
                </span>

                <label className="block text-xs font-semibold text-gray-600">
                  Big Stat / Value
                  <input
                    type="text"
                    value={stat.value || ""}
                    placeholder="e.g. 100%, 50+, 25k+"
                    onChange={(e) => updateTrustStat(idx, "value", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-royal-crimson font-serif font-bold text-royal-darkRed"
                  />
                </label>

                <label className="block text-xs font-semibold text-gray-600">
                  Title / Headline
                  <input
                    type="text"
                    value={stat.label || ""}
                    placeholder="e.g. Pure Desi Ghee"
                    onChange={(e) => updateTrustStat(idx, "label", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-900 outline-none focus:border-royal-crimson font-medium"
                  />
                </label>

                <label className="block text-xs font-semibold text-gray-600">
                  Detail / Subtext
                  <input
                    type="text"
                    value={stat.detail || ""}
                    placeholder="e.g. Zero vegetable fats"
                    onChange={(e) => updateTrustStat(idx, "detail", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                  />
                </label>
              </div>
            ))}
          </div>
        </fieldset>

        {/* 7. EMINABADI BARFI HERO */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <div className="mb-4">
            <legend className="flex items-center gap-2 font-serif text-xl font-bold text-royal-charcoal">
              <Award className="text-amber-600" size={22} />
              7. Eminabadi Barfi Page Banner &amp; Story
            </legend>
            <p className="mt-1 text-xs text-gray-500">
              Manage the hero banner image on the dedicated /barfi page.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600">
                Hero Banner Image URL <span className="font-normal text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 text-[11px] ml-1.5">Recommended: 1920 × 500 px (Keep logo/text in center)</span>
                <div className="mt-1.5 flex gap-2">
                  <input
                    name="barfiHeroBgImage"
                    type="url"
                    value={form.barfiHeroBgImage || ""}
                    onChange={updateField}
                    placeholder="https://... or upload banner image"
                    className="flex-1 rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                  />
                  <label
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 ${
                      uploadingHeroBg.barfiHeroBgImage ? "pointer-events-none opacity-60" : ""
                    }`}
                  >
                    {uploadingHeroBg.barfiHeroBgImage ? (
                      <Loader2 className="animate-spin" size={15} />
                    ) : (
                      <Upload size={15} />
                    )}
                    <span>{uploadingHeroBg.barfiHeroBgImage ? "Uploading..." : "Upload & Compress"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleHeroBgUpload(file, "barfiHeroBgImage", "Barfi Hero");
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {form.barfiHeroBgImage && (
                    <button
                      type="button"
                      onClick={() => setForm((cur) => ({ ...cur, barfiHeroBgImage: "" }))}
                      className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 text-red-600 hover:bg-red-100"
                      title="Remove banner image"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </label>

              {form.barfiHeroBgImage && (
                <div className="relative mt-2 h-28 w-full max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-inner">
                  <img
                    src={form.barfiHeroBgImage}
                    alt="Barfi Hero Banner Preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>

            <div className="mt-4 border-t border-gray-100 pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-royal-crimson">
                &quot;Our Secret to the Royal Taste&quot; Section Controls
              </h4>
              <p className="mt-0.5 text-xs text-gray-500">
                This section appears immediately after the Barfi varieties product list.
              </p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-gray-600">
                  Section Badge
                  <input
                    name="barfiSecretBadge"
                    type="text"
                    value={form.barfiSecretBadge || ""}
                    onChange={updateField}
                    placeholder="e.g. Artisanal Process"
                    className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                  />
                </label>
                <label className="block text-xs font-semibold text-gray-600">
                  Section Heading / Title
                  <input
                    name="barfiSecretTitle"
                    type="text"
                    value={form.barfiSecretTitle || ""}
                    onChange={updateField}
                    placeholder="e.g. Our Secret to the Royal Taste"
                    className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                  />
                </label>
              </div>
            </div>
          </div>
        </fieldset>

        {/* 8. SWEETS PAGE HERO */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <div className="mb-4">
            <legend className="flex items-center gap-2 font-serif text-xl font-bold text-royal-charcoal">
              <Sparkles className="text-royal-crimson" size={22} />
              8. Sweets Page Banner
            </legend>
            <p className="mt-1 text-xs text-gray-500">
              Manage the hero banner image on the /sweets page.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600">
                Hero Banner Image URL <span className="font-normal text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 text-[11px] ml-1.5">Recommended: 1920 × 500 px (Keep logo/text in center)</span>
                <div className="mt-1.5 flex gap-2">
                  <input
                    name="sweetsHeroBgImage"
                    type="url"
                    value={form.sweetsHeroBgImage || ""}
                    onChange={updateField}
                    placeholder="https://... or upload banner image"
                    className="flex-1 rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                  />
                  <label
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 ${
                      uploadingHeroBg.sweetsHeroBgImage ? "pointer-events-none opacity-60" : ""
                    }`}
                  >
                    {uploadingHeroBg.sweetsHeroBgImage ? (
                      <Loader2 className="animate-spin" size={15} />
                    ) : (
                      <Upload size={15} />
                    )}
                    <span>{uploadingHeroBg.sweetsHeroBgImage ? "Uploading..." : "Upload & Compress"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleHeroBgUpload(file, "sweetsHeroBgImage", "Sweets Hero");
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {form.sweetsHeroBgImage && (
                    <button
                      type="button"
                      onClick={() => setForm((cur) => ({ ...cur, sweetsHeroBgImage: "" }))}
                      className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 text-red-600 hover:bg-red-100"
                      title="Remove banner image"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </label>

              {form.sweetsHeroBgImage && (
                <div className="relative mt-2 h-28 w-full max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-inner">
                  <img
                    src={form.sweetsHeroBgImage}
                    alt="Sweets Hero Banner Preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>

            <div className="mt-4 border-t border-gray-100 pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-royal-crimson">
                Custom Mix Mithai Box Builder Pricing
              </h4>
              <p className="mt-0.5 text-xs text-gray-500">
                Set the base price (per kg) for the interactive Custom Mix Mithai Box Builder on the /sweets page.
              </p>
              <div className="mt-3 max-w-xs">
                <label className="block text-xs font-semibold text-gray-600">
                  Mix Mithai Rate (Rs. / kg)
                  <input
                    name="mixMithaiPrice"
                    type="number"
                    min="1"
                    value={form.mixMithaiPrice ?? 1400}
                    onChange={updateField}
                    placeholder="1400"
                    className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                  />
                </label>
              </div>
            </div>
          </div>
        </fieldset>

        {/* 9. BAKERY PAGE HERO */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <div className="mb-4">
            <legend className="flex items-center gap-2 font-serif text-xl font-bold text-royal-charcoal">
              <Cake className="text-amber-700" size={22} />
              9. Bakery Page Banner
            </legend>
            <p className="mt-1 text-xs text-gray-500">
              Manage the hero banner image on the /bakery page.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600">
                Hero Banner Image URL <span className="font-normal text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 text-[11px] ml-1.5">Recommended: 1920 × 500 px (Keep logo/text in center)</span>
                <div className="mt-1.5 flex gap-2">
                  <input
                    name="bakeryHeroBgImage"
                    type="url"
                    value={form.bakeryHeroBgImage || ""}
                    onChange={updateField}
                    placeholder="https://... or upload banner image"
                    className="flex-1 rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                  />
                  <label
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 ${
                      uploadingHeroBg.bakeryHeroBgImage ? "pointer-events-none opacity-60" : ""
                    }`}
                  >
                    {uploadingHeroBg.bakeryHeroBgImage ? (
                      <Loader2 className="animate-spin" size={15} />
                    ) : (
                      <Upload size={15} />
                    )}
                    <span>{uploadingHeroBg.bakeryHeroBgImage ? "Uploading..." : "Upload & Compress"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleHeroBgUpload(file, "bakeryHeroBgImage", "Bakery Hero");
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {form.bakeryHeroBgImage && (
                    <button
                      type="button"
                      onClick={() => setForm((cur) => ({ ...cur, bakeryHeroBgImage: "" }))}
                      className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 text-red-600 hover:bg-red-100"
                      title="Remove banner image"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </label>

              {form.bakeryHeroBgImage && (
                <div className="relative mt-2 h-28 w-full max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-inner">
                  <img
                    src={form.bakeryHeroBgImage}
                    alt="Bakery Hero Banner Preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </fieldset>

        {/* 10. CAKE & PASTRY PAGE HERO */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <div className="mb-4">
            <legend className="flex items-center gap-2 font-serif text-xl font-bold text-royal-charcoal">
              <Sparkles className="text-amber-500" size={22} />
              10. Cake &amp; Pastry Page Banner
            </legend>
            <p className="mt-1 text-xs text-gray-500">
              Manage the hero banner image on the /cakes-pastries page.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600">
                Hero Banner Image URL <span className="font-normal text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 text-[11px] ml-1.5">Recommended: 1920 × 500 px (Keep logo/text in center)</span>
                <div className="mt-1.5 flex gap-2">
                  <input
                    name="cakesHeroBgImage"
                    type="url"
                    value={form.cakesHeroBgImage || ""}
                    onChange={updateField}
                    placeholder="https://... or upload banner image"
                    className="flex-1 rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                  />
                  <label
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 ${
                      uploadingHeroBg.cakesHeroBgImage ? "pointer-events-none opacity-60" : ""
                    }`}
                  >
                    {uploadingHeroBg.cakesHeroBgImage ? (
                      <Loader2 className="animate-spin" size={15} />
                    ) : (
                      <Upload size={15} />
                    )}
                    <span>{uploadingHeroBg.cakesHeroBgImage ? "Uploading..." : "Upload & Compress"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleHeroBgUpload(file, "cakesHeroBgImage", "Cake & Pastry Hero");
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {form.cakesHeroBgImage && (
                    <button
                      type="button"
                      onClick={() => setForm((cur) => ({ ...cur, cakesHeroBgImage: "" }))}
                      className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 text-red-600 hover:bg-red-100"
                      title="Remove banner image"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </label>

              {form.cakesHeroBgImage && (
                <div className="relative mt-2 h-28 w-full max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-inner">
                  <img
                    src={form.cakesHeroBgImage}
                    alt="Cake & Pastry Hero Banner Preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </fieldset>

        {/* 11. FAST FOOD PAGE HERO BANNER */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <div className="mb-4">
            <legend className="flex items-center gap-2 font-serif text-xl font-bold text-royal-charcoal">
              <Flame className="text-orange-600" size={22} />
              11. Fast Food Page Banner
            </legend>
            <p className="mt-1 text-xs text-gray-500">
              Manage the hero banner image for the /fastfood page (you can also configure this under Admin &gt; Manage Fast Food).
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600">
              Hero Banner Image URL <span className="font-normal text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 text-[11px] ml-1.5">Recommended: 1920 × 500 px (Keep logo/text in center)</span>
              <div className="mt-1.5 flex gap-2">
                <input
                  name="fastfoodHeroBgImage"
                  type="url"
                  value={form.fastfoodHeroBgImage || ""}
                  onChange={updateField}
                  placeholder="https://... or upload background image"
                  className="flex-1 rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                />
                <label
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 ${
                    uploadingHeroBg.fastfoodHeroBgImage ? "pointer-events-none opacity-60" : ""
                  }`}
                >
                  {uploadingHeroBg.fastfoodHeroBgImage ? (
                    <Loader2 className="animate-spin" size={15} />
                  ) : (
                    <Upload size={15} />
                  )}
                  <span>{uploadingHeroBg.fastfoodHeroBgImage ? "Uploading..." : "Upload & Compress"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleHeroBgUpload(file, "fastfoodHeroBgImage", "Fast Food Hero");
                      e.target.value = "";
                    }}
                  />
                </label>
                {form.fastfoodHeroBgImage && (
                  <button
                    type="button"
                    onClick={() => setForm((cur) => ({ ...cur, fastfoodHeroBgImage: "" }))}
                    className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 text-red-600 hover:bg-red-100"
                    title="Remove background image"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </label>

            {form.fastfoodHeroBgImage && (
              <div className="relative mt-2 h-28 w-full max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-inner">
                <img
                  src={form.fastfoodHeroBgImage}
                  alt="Fast Food Hero Background Preview"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>
        </fieldset>

        {/* 12. CONTACT PAGE HERO */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <div className="mb-4">
            <legend className="flex items-center gap-2 font-serif text-xl font-bold text-royal-charcoal">
              <Phone className="text-emerald-600" size={22} />
              12. Contact Page Hero
            </legend>
            <p className="mt-1 text-xs text-gray-500">
              Manage the top banner badge, heading, and subtitle on the /contact page.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-gray-600">
                Badge
                <input
                  name="contactHeroBadge"
                  type="text"
                  value={form.contactHeroBadge || ""}
                  onChange={updateField}
                  placeholder="e.g. Helpline & Shadi Orders"
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                />
              </label>

              <label className="block text-xs font-semibold text-gray-600">
                Main Title
                <input
                  name="contactHeroTitle"
                  type="text"
                  value={form.contactHeroTitle || ""}
                  onChange={updateField}
                  placeholder="e.g. Get In Touch"
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                />
              </label>
            </div>

            <label className="block text-xs font-semibold text-gray-600">
              Subtitle
              <input
                name="contactHeroSubtitle"
                type="text"
                value={form.contactHeroSubtitle || ""}
                onChange={updateField}
                placeholder="e.g. Planning an event or bulk sweet order? Our team is ready to help..."
                className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
              />
            </label>
          </div>
        </fieldset>

        {/* 13. FOOTER SETTINGS & NAVIGATION */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <div className="mb-4">
            <legend className="flex items-center gap-2 font-serif text-xl font-bold text-royal-charcoal">
              <Layout className="text-blue-600" size={22} />
              13. Website Footer Content
            </legend>
            <p className="mt-1 text-xs text-gray-500">
              Update the footer brand description under the logo, column header titles, and the Top Delicacies list.
            </p>
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-semibold text-gray-600">
              Brand Description (under Logo)
              <textarea
                name="footerDescription"
                rows={3}
                value={form.footerDescription || ""}
                onChange={updateField}
                placeholder="Eminabadi Barfi is celebrated nationwide for pure buffalo khoya..."
                className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block text-xs font-semibold text-gray-600">
                Column 2 Title
                <input
                  name="footerNavTitle"
                  type="text"
                  value={form.footerNavTitle || ""}
                  onChange={updateField}
                  placeholder="Quick Navigation"
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                />
              </label>

              <label className="block text-xs font-semibold text-gray-600">
                Column 3 Title
                <input
                  name="footerDelicaciesTitle"
                  type="text"
                  value={form.footerDelicaciesTitle || ""}
                  onChange={updateField}
                  placeholder="Top Delicacies"
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                />
              </label>

              <label className="block text-xs font-semibold text-gray-600">
                Column 4 Title
                <input
                  name="footerStoreTitle"
                  type="text"
                  value={form.footerStoreTitle || ""}
                  onChange={updateField}
                  placeholder="Store & Orders"
                  className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
                />
              </label>
            </div>

            <label className="block text-xs font-semibold text-gray-600">
              Top Delicacies Items (Enter each delicacy on a new line)
              <textarea
                rows={6}
                value={
                  Array.isArray(form.footerDelicacies)
                    ? form.footerDelicacies.join("\n")
                    : (form.footerDelicacies || "")
                }
                onChange={(e) =>
                  setForm((cur) => ({
                    ...cur,
                    footerDelicacies: e.target.value.split("\n"),
                  }))
                }
                placeholder={"Special Khoya Barfi\nPista Malai Barfi\nShahi Motichoor Laddu\nDesi Ghee Gulab Jamun\nMultani Sohan Halwa\nDry Fruit Gift Boxes"}
                className="mt-1.5 w-full rounded-xl border border-gray-200 font-mono text-xs leading-relaxed text-gray-900 outline-none transition focus:border-royal-crimson"
              />
              <span className="mt-1 block text-[11px] text-gray-400">
                Each line will appear as a clickable delicacy link in the footer.
              </span>
            </label>
          </div>
        </fieldset>

        {/* 14. DELIVERY */}
        <fieldset disabled={!isLoaded || saving} className="border-t border-gray-100 pt-6">
          <legend className="mb-4 font-serif text-xl font-bold text-royal-charcoal">
            14. Delivery
          </legend>
          <label className="block max-w-xs text-xs font-semibold text-gray-600">
            Home delivery fee (Rs.)
            <input
              name="deliveryFee"
              type="number"
              min="0"
              step="1"
              required
              value={form.deliveryFee ?? 0}
              onChange={updateField}
              className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm font-normal text-gray-900 outline-none transition focus:border-royal-crimson"
            />
          </label>
        </fieldset>

        {/* Action bar */}
        <div className="flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div aria-live="polite">
            {!isLoaded && (
              <p className="text-sm text-gray-500">Loading saved settings...</p>
            )}
          </div>
          <button
            type="submit"
            disabled={!isLoaded || saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-royal-crimson px-8 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-royal-darkRed disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? <Loader2 className="animate-spin" size={17} /> : <Save size={17} />}
            {saving ? "Saving All Settings..." : "Save All Settings"}
          </button>
        </div>
      </form>

      {/* ADMIN SECURITY & PASSWORD CARD */}
      <form
        onSubmit={handlePasswordSubmit}
        className="space-y-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10"
      >
        <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-crimson/10 text-royal-crimson">
            <KeyRound size={20} />
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-royal-charcoal">
              Admin Security &amp; Password
            </h2>
            <p className="text-xs text-gray-500">
              Update the administrator portal login password. Takes effect immediately.
            </p>
          </div>
        </div>

        {passwordNotice && (
          <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
            <Check size={18} className="text-emerald-600" />
            {passwordNotice}
          </div>
        )}
        {passwordError && (
          <div className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">
            <X size={18} className="text-red-600" />
            {passwordError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block text-xs font-semibold text-gray-600">
            Current Admin Password
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm text-gray-900 outline-none transition focus:border-royal-crimson"
            />
          </label>

          <label className="block text-xs font-semibold text-gray-600">
            New Password (min 6 chars)
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm text-gray-900 outline-none transition focus:border-royal-crimson"
            />
          </label>

          <label className="block text-xs font-semibold text-gray-600">
            Confirm New Password
            <input
              type="password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className="mt-1.5 w-full rounded-xl border border-gray-200 px-3.5 py-3 text-sm text-gray-900 outline-none transition focus:border-royal-crimson"
            />
          </label>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={passwordSaving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-royal-charcoal px-6 py-3 text-sm font-bold text-white shadow transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
          >
            {passwordSaving ? <Loader2 className="animate-spin" size={16} /> : <ShieldCheck size={16} />}
            {passwordSaving ? "Updating Password..." : "Update Admin Password"}
          </button>
        </div>
      </form>
    </div>
  );
}