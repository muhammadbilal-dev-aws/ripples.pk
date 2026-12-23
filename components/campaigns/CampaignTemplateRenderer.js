"use client";

import { useEffect, useState } from "react";
import {
  Clock,
  Crown,
  Gift,
  ShoppingBag,
  Sparkles,
  Tag,
  X,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=800&q=80";

export const CAMPAIGN_TEMPLATES = [
  {
    id: "royal-green-gold",
    name: "Royal Green & Gold",
    description: "Luxury emerald green & gold palette with classic serif elegance",
    swatch: "from-[#0A3622] to-[#145A38] border-[#D4AF37]",
  },
  {
    id: "classic-red-gold",
    name: "Classic Red & Gold",
    description: "Eminabadi signature royal crimson, cream & gold heritage style",
    swatch: "from-[#800E17] to-[#5A0A11] border-[#D4AF37]",
  },
  {
    id: "modern-minimal",
    name: "Modern Minimal",
    description: "Clean ivory/white gallery layout with bold product photography",
    swatch: "from-white to-[#FAF6EE] border-gray-300",
  },
  {
    id: "festive-special",
    name: "Festive Special",
    description: "Eid, Ramadan & wedding celebratory theme with warm festive motifs",
    swatch: "from-[#3B0A1A] via-[#6B1028] to-[#8F5B14] border-[#FFDF73]",
  },
];

function getTimeLeft(endDate) {
  if (!endDate) return null;
  const target = new Date(endDate).getTime();
  if (Number.isNaN(target)) return null;
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { diff, days, hours, minutes, seconds };
}

function CountdownPill({ endDate, theme }) {
  const [time, setTime] = useState(() => getTimeLeft(endDate));

  useEffect(() => {
    setTime(getTimeLeft(endDate));
    const timer = setInterval(() => {
      setTime(getTimeLeft(endDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [endDate]);

  if (!time) return null;
  if (time.diff <= 0) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600/90 px-3 py-1 text-[11px] font-bold text-white">
        <Clock size={12} /> Offer Ended
      </span>
    );
  }

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold">
      <Clock size={13} className={theme.timerIcon} />
      <span className={theme.timerLabel}>Ends in:</span>
      <div className="flex items-center gap-1 font-mono">
        {time.days > 0 && (
          <span className={`rounded-md px-1.5 py-0.5 ${theme.timerBox}`}>
            {time.days}d
          </span>
        )}
        <span className={`rounded-md px-1.5 py-0.5 ${theme.timerBox}`}>
          {pad(time.hours)}h
        </span>
        <span className={`rounded-md px-1.5 py-0.5 ${theme.timerBox}`}>
          {pad(time.minutes)}m
        </span>
        <span className={`rounded-md px-1.5 py-0.5 ${theme.timerBox}`}>
          {pad(time.seconds)}s
        </span>
      </div>
    </div>
  );
}

function getThemeStyles(template, accentColor) {
  switch (template) {
    case "classic-red-gold":
      return {
        wrapper:
          "bg-[#FFF9E6] text-[#2A1215] border-2 border-[#D4AF37] shadow-2xl",
        imagePanel: "bg-[#5A0A11]",
        badge:
          "bg-gradient-to-r from-[#D4AF37] to-[#FFDF73] text-[#4A090F] shadow-md",
        title: "font-serif text-[#5A0A11]",
        subtitle: "text-[#6D3B40]",
        priceStrike: "text-gray-400",
        priceCurrent: "text-[#800E17]",
        cta: "bg-gradient-to-r from-[#800E17] to-[#5A0A11] text-white hover:from-[#9B111E] hover:to-[#800E17] shadow-lg",
        closeBtn:
          "bg-white/90 text-[#5A0A11] hover:bg-white shadow",
        timerIcon: "text-[#800E17]",
        timerLabel: "text-[#6D3B40]",
        timerBox: "bg-[#800E17] text-[#FFDF73]",
        bannerBg:
          "bg-gradient-to-r from-[#5A0A11] via-[#800E17] to-[#5A0A11] text-white border-b-2 border-[#D4AF37]",
        bannerCta: "bg-[#D4AF37] text-[#4A090F] hover:bg-[#FFDF73]",
        chipActive: "border-[#800E17] bg-[#800E17]/10 text-[#5A0A11]",
        chipIdle: "border-[#D4AF37]/40 bg-white/80 text-gray-700",
      };
    case "modern-minimal":
      return {
        wrapper:
          "bg-white text-gray-900 border border-gray-200 shadow-2xl",
        imagePanel: "bg-[#F7F4EE]",
        badge:
          "bg-gray-900 text-white shadow-sm",
        title: "font-sans tracking-tight text-gray-900",
        subtitle: "text-gray-500",
        priceStrike: "text-gray-400",
        priceCurrent: "text-gray-900",
        cta: "bg-gray-900 text-white hover:bg-black shadow-md",
        closeBtn:
          "bg-gray-100 text-gray-700 hover:bg-gray-200",
        timerIcon: "text-gray-700",
        timerLabel: "text-gray-500",
        timerBox: "bg-gray-100 text-gray-900 border border-gray-200",
        bannerBg:
          "bg-[#FCFBF7] text-gray-900 border-b border-gray-200",
        bannerCta: "bg-gray-900 text-white hover:bg-black",
        chipActive: "border-gray-900 bg-gray-900 text-white",
        chipIdle: "border-gray-200 bg-gray-50 text-gray-700",
      };
    case "festive-special":
      return {
        wrapper:
          "bg-gradient-to-br from-[#2B0714] via-[#4A0E22] to-[#1F0710] text-white border-2 border-[#FFDF73]/80 shadow-2xl",
        imagePanel: "bg-[#1B050D]",
        badge:
          "bg-gradient-to-r from-[#FFDF73] via-[#D4AF37] to-[#F59E0B] text-[#2B0714] shadow-lg",
        title: "font-serif text-[#FFDF73]",
        subtitle: "text-amber-100/85",
        priceStrike: "text-amber-200/50",
        priceCurrent: "text-[#FFDF73]",
        cta: "bg-gradient-to-r from-[#D4AF37] to-[#FFDF73] text-[#2B0714] hover:brightness-105 shadow-lg font-extrabold",
        closeBtn:
          "bg-black/40 text-[#FFDF73] hover:bg-black/60 border border-[#FFDF73]/30",
        timerIcon: "text-[#FFDF73]",
        timerLabel: "text-amber-100/80",
        timerBox: "bg-white/10 text-[#FFDF73] border border-[#FFDF73]/30",
        bannerBg:
          "bg-gradient-to-r from-[#2B0714] via-[#5B132B] to-[#3B1F0A] text-white border-b-2 border-[#FFDF73]/70",
        bannerCta: "bg-[#FFDF73] text-[#2B0714] hover:bg-white",
        chipActive: "border-[#FFDF73] bg-[#FFDF73]/20 text-[#FFDF73]",
        chipIdle: "border-white/20 bg-white/5 text-amber-100",
      };
    case "royal-green-gold":
    default:
      return {
        wrapper:
          "bg-gradient-to-br from-[#082E1D] via-[#0E432B] to-[#072417] text-white border-2 border-[#D4AF37] shadow-2xl",
        imagePanel: "bg-[#051F14]",
        badge:
          "bg-gradient-to-r from-[#D4AF37] to-[#FFDF73] text-[#062417] shadow-md",
        title: "font-serif text-[#F5DF88]",
        subtitle: "text-emerald-100/85",
        priceStrike: "text-emerald-200/50",
        priceCurrent: "text-[#FFDF73]",
        cta: "bg-gradient-to-r from-[#D4AF37] to-[#F5DF88] text-[#062417] hover:brightness-105 shadow-lg",
        closeBtn:
          "bg-black/35 text-[#F5DF88] hover:bg-black/55 border border-[#D4AF37]/30",
        timerIcon: "text-[#D4AF37]",
        timerLabel: "text-emerald-100/80",
        timerBox: "bg-white/10 text-[#FFDF73] border border-[#D4AF37]/30",
        bannerBg:
          "bg-gradient-to-r from-[#072417] via-[#0F4930] to-[#072417] text-white border-b-2 border-[#D4AF37]",
        bannerCta: "bg-[#D4AF37] text-[#062417] hover:bg-[#FFDF73]",
        chipActive: "border-[#D4AF37] bg-[#D4AF37]/20 text-[#FFDF73]",
        chipIdle: "border-white/15 bg-white/5 text-emerald-100",
      };
  }
}

export default function CampaignTemplateRenderer({
  campaign,
  mode = "popup", // "popup" | "banner"
  previewDevice = null, // null (live responsive) | "desktop" | "mobile"
  onClose,
  onCtaClick,
  ctaSuccess = false,
}) {
  const products = Array.isArray(campaign?.products) ? campaign.products : [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedIdx(0);
    setImgError(false);
  }, [campaign?.id, campaign?.bannerImage]);

  if (!campaign) return null;

  const activeProduct = products[selectedIdx] || products[0] || null;
  const theme = getThemeStyles(campaign.template, campaign.accentColor);
  const displayImage =
    !imgError && (campaign.bannerImage || activeProduct?.image)
      ? campaign.bannerImage || activeProduct?.image
      : FALLBACK_IMAGE;

  const hasDiscount =
    activeProduct &&
    activeProduct.discountedPrice < activeProduct.originalPrice &&
    activeProduct.savings > 0;

  const discountBadgeText =
    campaign.badgeText ||
    activeProduct?.discountLabel ||
    (campaign.discountType === "percentage" && campaign.discountValue > 0
      ? `${campaign.discountValue}% OFF`
      : campaign.discountType === "fixed" && campaign.discountValue > 0
      ? `Rs. ${Number(campaign.discountValue).toLocaleString()} OFF`
      : "Special Offer");

  const handleAction = () => {
    if (onCtaClick) {
      onCtaClick(campaign, activeProduct);
    }
  };

  // --- BANNER MODE ---
  if (mode === "banner") {
    return (
      <div
        role="region"
        aria-label={campaign.title}
        className={`relative w-full px-3 sm:px-6 py-2.5 transition-all motion-reduce:transition-none ${theme.bannerBg}`}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-4 pr-7 sm:pr-8">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider ${theme.badge}`}
            >
              <Sparkles size={11} />
              {discountBadgeText}
            </span>
            <p className="text-xs sm:text-sm font-bold truncate">
              {campaign.title}
              {activeProduct && (
                <span className="hidden md:inline font-normal opacity-90">
                  {" "}
                  — {activeProduct.name} (Rs.{" "}
                  {Number(
                    activeProduct.discountedPrice ?? activeProduct.originalPrice
                  ).toLocaleString()}
                  )
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <CountdownPill endDate={campaign.endDate} theme={theme} />
            </div>
            <button
              type="button"
              onClick={handleAction}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition active:scale-95 ${theme.bannerCta}`}
            >
              {ctaSuccess ? (
                <>
                  <CheckCircle2 size={13} /> Added!
                </>
              ) : (
                <>
                  {campaign.ctaText || "Claim Offer"}
                  <ArrowRight size={13} />
                </>
              )}
            </button>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss promotional banner"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 rounded-full p-1 opacity-75 hover:opacity-100 transition"
          >
            <X size={16} />
          </button>
        )}
      </div>
    );
  }

  // --- POPUP MODE (Desktop Modal / Mobile Bottom-Sheet or Compact Card) ---
  const isMobilePreview = previewDevice === "mobile";
  const isDesktopPreview = previewDevice === "desktop";

  return (
    <div
      role="dialog"
      aria-modal={!previewDevice ? "true" : undefined}
      aria-label={campaign.title}
      className={`relative w-full overflow-hidden transition-all motion-reduce:transition-none ${
        isMobilePreview
          ? "rounded-3xl max-w-[360px] mx-auto"
          : isDesktopPreview
          ? "rounded-3xl max-w-2xl mx-auto"
          : "rounded-t-3xl sm:rounded-3xl max-w-2xl mx-auto"
      } ${theme.wrapper}`}
    >
      {/* Festive decorative corner motif */}
      {campaign.template === "festive-special" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 opacity-20 p-3"
        >
          <Gift size={64} className="text-[#FFDF73]" />
        </div>
      )}

      {/* Close button */}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close promotional popup"
          className={`absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full transition active:scale-95 ${theme.closeBtn}`}
        >
          <X size={18} />
        </button>
      )}

      <div
        className={`grid ${
          isMobilePreview
            ? "grid-cols-1"
            : isDesktopPreview
            ? "grid-cols-12"
            : "grid-cols-1 sm:grid-cols-12"
        }`}
      >
        {/* Image Column */}
        <div
          className={`relative overflow-hidden ${theme.imagePanel} ${
            isMobilePreview
              ? "h-44"
              : isDesktopPreview
              ? "col-span-5 min-h-[320px]"
              : "h-44 sm:h-auto sm:col-span-5 sm:min-h-[300px]"
          }`}
        >
          <img
            src={displayImage}
            alt={activeProduct?.name || campaign.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />

          {/* Discount Badge */}
          <div className="absolute top-3 left-3 z-10">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${theme.badge}`}
            >
              {campaign.template === "royal-green-gold" ? (
                <Crown size={13} />
              ) : (
                <Tag size={12} />
              )}
              {discountBadgeText}
            </span>
          </div>
        </div>

        {/* Content Column */}
        <div
          className={`flex flex-col justify-between p-5 sm:p-7 ${
            isMobilePreview
              ? ""
              : isDesktopPreview
              ? "col-span-7"
              : "sm:col-span-7"
          }`}
        >
          <div className="space-y-3">
            {/* Countdown */}
            <div>
              <CountdownPill endDate={campaign.endDate} theme={theme} />
            </div>

            {/* Title & Subtitle */}
            <div>
              <h3
                className={`text-xl sm:text-2xl font-bold leading-snug ${theme.title}`}
              >
                {campaign.title}
              </h3>
              {campaign.subtitle && (
                <p className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${theme.subtitle}`}>
                  {campaign.subtitle}
                </p>
              )}
            </div>

            {/* Multi-product selector pills if >1 product */}
            {products.length > 1 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {products.map((prod, idx) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => {
                      setSelectedIdx(idx);
                      setImgError(false);
                    }}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                      idx === selectedIdx ? theme.chipActive : theme.chipIdle
                    }`}
                  >
                    {prod.name}
                  </button>
                ))}
              </div>
            )}

            {/* Selected Product Pricing Block */}
            {activeProduct && (
              <div className="rounded-2xl border border-current/10 bg-black/5 p-3.5">
                <p className="text-xs font-bold opacity-85">
                  {activeProduct.name}
                  {activeProduct.unit ? ` (${activeProduct.unit})` : ""}
                </p>
                <div className="mt-1 flex items-baseline gap-2.5 flex-wrap">
                  <span
                    className={`text-2xl font-extrabold ${theme.priceCurrent}`}
                  >
                    Rs.{" "}
                    {Number(
                      activeProduct.discountedPrice ?? activeProduct.originalPrice
                    ).toLocaleString()}
                  </span>
                  {hasDiscount && (
                    <span
                      className={`text-sm line-through font-medium ${theme.priceStrike}`}
                    >
                      Rs. {Number(activeProduct.originalPrice).toLocaleString()}
                    </span>
                  )}
                  {hasDiscount && (
                    <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                      Save Rs. {Number(activeProduct.savings).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* CTA Button */}
          <div className="mt-5">
            <button
              type="button"
              onClick={handleAction}
              className={`w-full flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition active:scale-[0.98] min-h-[48px] ${theme.cta}`}
            >
              {ctaSuccess ? (
                <>
                  <CheckCircle2 size={18} /> Added to Your Cart!
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  {campaign.ctaText || "Claim Offer"}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
