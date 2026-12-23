"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useDeliveryLocation } from "../../context/DeliveryLocationContext";
import { useCart } from "../../context/CartContext";
import CampaignTemplateRenderer from "../campaigns/CampaignTemplateRenderer";

function getOrCreateSessionId() {
  if (typeof window === "undefined") return "ssr";
  try {
    let sid = localStorage.getItem("eminabadi_promo_session_id");
    if (!sid) {
      sid = `promo_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem("eminabadi_promo_session_id", sid);
    }
    return sid;
  } catch {
    return `promo_${Date.now()}`;
  }
}

function isCampaignSuppressed(campaign) {
  if (typeof window === "undefined" || !campaign) return true;
  const freq = Number(campaign.frequencyHours ?? 24);
  try {
    if (freq <= 0) {
      return sessionStorage.getItem(`eminabadi_promo_seen_${campaign.id}`) === "1";
    }
    const raw = localStorage.getItem(`eminabadi_promo_dismissed_${campaign.id}`);
    if (!raw) return false;
    const dismissedAt = Number(raw);
    if (!Number.isFinite(dismissedAt)) return false;
    return Date.now() - dismissedAt < freq * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

function markCampaignDismissed(campaign) {
  if (typeof window === "undefined" || !campaign) return;
  try {
    sessionStorage.setItem(`eminabadi_promo_seen_${campaign.id}`, "1");
    localStorage.setItem(
      `eminabadi_promo_dismissed_${campaign.id}`,
      String(Date.now())
    );
  } catch {}
}

function getCategoryRoute(category) {
  switch (category) {
    case "barfi":
      return "/barfi";
    case "sweets":
      return "/sweets";
    case "bakery":
      return "/bakery";
    case "cakes":
      return "/cakes-pastries";
    case "fastfood":
      return "/fastfood";
    default:
      return "/sweets";
  }
}

export default function PromotionalCampaignManager() {
  const router = useRouter();
  const { selectedZone, selectedCity, isLoaded, isLocationModalOpen } =
    useDeliveryLocation();
  const { addToCart } = useCart();

  const [bannerCampaign, setBannerCampaign] = useState(null);
  const [popupCampaign, setPopupCampaign] = useState(null);
  const [popupVisible, setPopupVisible] = useState(false);
  const [ctaSuccess, setCtaSuccess] = useState(false);

  const trackedImpressionsRef = useRef(new Set());

  const trackEvent = useCallback(
    async (campaignId, eventType) => {
      if (!campaignId) return;
      try {
        await fetch("/api/campaigns/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            campaignId,
            eventType,
            sessionId: getOrCreateSessionId(),
            zoneCode: selectedZone || null,
            city: selectedCity || null,
          }),
        });
      } catch {}
    },
    [selectedZone, selectedCity]
  );

  // Fetch active campaigns when location is ready
  useEffect(() => {
    if (!isLoaded) return;
    let mounted = true;

    async function fetchCampaigns() {
      try {
        const params = new URLSearchParams();
        if (selectedZone) params.set("zone", selectedZone);
        if (selectedCity) params.set("city", selectedCity);

        const res = await fetch(`/api/campaigns/active?${params.toString()}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        const list = Array.isArray(data.campaigns) ? data.campaigns : [];
        if (!mounted) return;

        // Highest priority banner
        const banner = list.find(
          (c) =>
            (c.displayLocation === "banner" || c.displayLocation === "both") &&
            !isCampaignSuppressed(c)
        );
        setBannerCampaign(banner || null);

        // Highest priority popup
        const popup = list.find(
          (c) =>
            (c.displayLocation === "popup" || c.displayLocation === "both") &&
            !isCampaignSuppressed(c)
        );
        setPopupCampaign(popup || null);
      } catch {}
    }

    fetchCampaigns();
    return () => {
      mounted = false;
    };
  }, [isLoaded, selectedZone, selectedCity]);

  // Delayed popup reveal (default 5-8s) + avoid overlapping location modal
  useEffect(() => {
    if (!popupCampaign || isLocationModalOpen || isCampaignSuppressed(popupCampaign)) {
      setPopupVisible(false);
      return;
    }

    const delayMs = Math.max(0, Number(popupCampaign.displayDelaySeconds ?? 6)) * 1000;
    const timer = setTimeout(() => {
      setPopupVisible(true);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [popupCampaign, isLocationModalOpen]);

  // Track impression + unique_view once when banner or popup becomes visible
  useEffect(() => {
    if (bannerCampaign && !trackedImpressionsRef.current.has(`b_${bannerCampaign.id}`)) {
      trackedImpressionsRef.current.add(`b_${bannerCampaign.id}`);
      trackEvent(bannerCampaign.id, "impression");
      trackEvent(bannerCampaign.id, "unique_view");
    }
  }, [bannerCampaign, trackEvent]);

  useEffect(() => {
    if (
      popupVisible &&
      popupCampaign &&
      !trackedImpressionsRef.current.has(`p_${popupCampaign.id}`)
    ) {
      trackedImpressionsRef.current.add(`p_${popupCampaign.id}`);
      trackEvent(popupCampaign.id, "impression");
      trackEvent(popupCampaign.id, "unique_view");
    }
  }, [popupVisible, popupCampaign, trackEvent]);

  // Escape key closes popup
  useEffect(() => {
    if (!popupVisible) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        markCampaignDismissed(popupCampaign);
        setPopupVisible(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [popupVisible, popupCampaign]);

  const handleDismissBanner = () => {
    if (bannerCampaign) {
      markCampaignDismissed(bannerCampaign);
      setBannerCampaign(null);
    }
  };

  const handleDismissPopup = () => {
    if (popupCampaign) {
      markCampaignDismissed(popupCampaign);
      setPopupVisible(false);
    }
  };

  const handleCtaClick = (campaign, product) => {
    trackEvent(campaign.id, "cta_click");

    if (campaign.ctaDestination === "add_to_cart" && product) {
      const cat = (product.category || "").toLowerCase();
      const isSweet = cat === "sweets" || cat === "barfi";
      const isCake = cat === "cakes";

      addToCart({
        id: product.id,
        productId: product.id,
        name: product.name,
        category: product.category,
        basePrice: Number(product.discountedPrice ?? product.originalPrice),
        originalBasePrice: Number(product.originalPrice),
        unit: product.unit || (isSweet ? "kg" : "item"),
        image: product.image,
        qty: 1,
        isSweet,
        kg: isSweet ? 1 : undefined,
        packing: isSweet ? "Normal" : undefined,
        isCake,
        pound: isCake ? 1 : undefined,
        campaignId: campaign.id,
        campaignTitle: campaign.title,
      });

      trackEvent(campaign.id, "add_to_cart");
      setCtaSuccess(true);
      markCampaignDismissed(campaign);

      setTimeout(() => {
        setCtaSuccess(false);
        setPopupVisible(false);
      }, 1500);
      return;
    }

    markCampaignDismissed(campaign);
    setPopupVisible(false);

    if (campaign.ctaDestination === "custom_url" && campaign.ctaUrl) {
      if (campaign.ctaUrl.startsWith("http")) {
        window.location.href = campaign.ctaUrl;
      } else {
        router.push(campaign.ctaUrl);
      }
      return;
    }

    if (product?.category) {
      router.push(getCategoryRoute(product.category));
    } else {
      router.push("/sweets");
    }
  };

  return (
    <>
      {/* Top Promotional Banner */}
      {bannerCampaign && (
        <CampaignTemplateRenderer
          campaign={bannerCampaign}
          mode="banner"
          onClose={handleDismissBanner}
          onCtaClick={handleCtaClick}
          ctaSuccess={ctaSuccess}
        />
      )}

      {/* Centered Desktop / Bottom-Sheet Mobile Popup */}
      {popupVisible && popupCampaign && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-[2px] p-0 sm:p-4 transition-opacity motion-reduce:transition-none"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleDismissPopup();
          }}
        >
          <div className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200 motion-reduce:animate-none">
            <CampaignTemplateRenderer
              campaign={popupCampaign}
              mode="popup"
              onClose={handleDismissPopup}
              onCtaClick={handleCtaClick}
              ctaSuccess={ctaSuccess}
            />
          </div>
        </div>
      )}
    </>
  );
}
