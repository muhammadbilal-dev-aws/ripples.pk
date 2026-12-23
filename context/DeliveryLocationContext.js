"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { formatZoneLabel } from "../lib/format-zone";

const DeliveryLocationContext = createContext({
  selectedCity: null,
  selectedZone: null,
  zoneName: null,
  isLoaded: false,
  isDetecting: false,
  locationError: null,
  isLocationModalOpen: false,
  availableZones: [],
  unassignedAreas: [],
  openLocationModal: () => {},
  closeLocationModal: () => {},
  selectCity: () => {},
  detectGpsLocation: () => {},
  clearLocation: () => {},
});

function getCookie(name) {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : null;
}

function setCookie(name, value, days = 30) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

export function DeliveryLocationProvider({ children }) {
  const router = useRouter();
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedZone, setSelectedZone] = useState(null);
  const [zoneName, setZoneName] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [locationError, setLocationError] = useState(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [availableZones, setAvailableZones] = useState([]);
  const [unassignedAreas, setUnassignedAreas] = useState([]);

  // Fetch zones list & candidate cities from API
  const fetchZones = useCallback(async () => {
    try {
      const res = await fetch("/api/zones");
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.zones)) {
        setAvailableZones(data.zones);
      }
      if (Array.isArray(data.unassignedCandidateCities)) {
        setUnassignedAreas(data.unassignedCandidateCities);
      }
    } catch (err) {
      console.warn("[DeliveryLocationContext] Failed to load zones:", err);
    }
  }, []);

  // Initialize from cookies / localStorage on mount
  useEffect(() => {
    fetchZones();

    try {
      let savedCity = getCookie("eminabadi_delivery_city");
      let savedZone = getCookie("eminabadi_zone");

      let savedName = null;

      if (!savedCity) {
        const stored = localStorage.getItem("eminabadi_delivery_location");
        if (stored) {
          const parsed = JSON.parse(stored);
          savedCity = parsed.city;
          savedZone = parsed.zone;
          savedName = parsed.name;
        }
      }

      if (savedCity) {
        setSelectedCity(savedCity);
        setSelectedZone(savedZone || "ZONE_1");
        setZoneName(
          savedName ||
            (savedZone === "ZONE_2"
              ? "South Zone (Lahore - Multan)"
              : savedZone === "ZONE_1"
              ? "North Zone (Gujranwala - Islamabad)"
              : formatZoneLabel(savedZone))
        );
      } else {
        // Automatically prompt visitor to choose delivery location on website entry
        setIsLocationModalOpen(true);
      }
    } catch (err) {
      console.warn("[DeliveryLocationContext] Init error:", err);
      setIsLocationModalOpen(true);
    } finally {
      setIsLoaded(true);
    }
  }, [fetchZones]);

  // Keep zoneName in sync when availableZones finishes loading
  useEffect(() => {
    if (selectedZone && Array.isArray(availableZones) && availableZones.length > 0) {
      const matched = availableZones.find((z) => z.code === selectedZone);
      if (matched && matched.name) {
        setZoneName(matched.name);
      }
    }
  }, [selectedZone, availableZones]);

  // Set city and zone
  const selectCity = useCallback(
    (cityName, zoneCode, resolvedZoneName = null) => {
      const code = zoneCode || "ZONE_1";
      const matchedZone = availableZones.find((z) => z.code === code);
      const name =
        resolvedZoneName ||
        (matchedZone
          ? matchedZone.name
          : code === "ZONE_2"
          ? "South Zone (Lahore - Multan)"
          : code === "ZONE_1"
          ? "North Zone (Gujranwala - Islamabad)"
          : formatZoneLabel(code));

      setSelectedCity(cityName);
      setSelectedZone(code);
      setZoneName(name);
      setLocationError(null);
      setIsLocationModalOpen(false);

      // Persist in cookies (for Next.js SSR) and localStorage
      setCookie("eminabadi_delivery_city", cityName, 30);
      setCookie("eminabadi_zone", code, 30);
      try {
        localStorage.setItem(
          "eminabadi_delivery_location",
          JSON.stringify({ city: cityName, zone: code, name, timestamp: Date.now() })
        );
      } catch (_) {}

      // Dispatch event for other components (like CartContext) to listen and recalculate
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("eminabadi_zone_changed", {
            detail: { city: cityName, zone: code, name },
          })
        );
      }

      // Refresh server components so products are re-rendered with new zone prices
      try {
        router.refresh();
      } catch (_) {}
    },
    [router]
  );

  // Clear location
  const clearLocation = useCallback(() => {
    setSelectedCity(null);
    setSelectedZone(null);
    setZoneName(null);
    setCookie("eminabadi_delivery_city", "", -1);
    setCookie("eminabadi_zone", "", -1);
    try {
      localStorage.removeItem("eminabadi_delivery_location");
    } catch (_) {}

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("eminabadi_zone_changed", {
          detail: { city: null, zone: null },
        })
      );
    }
    try {
      router.refresh();
    } catch (_) {}
  }, [router]);

  // Detect GPS location using browser navigator.geolocation
  const detectGpsLocation = useCallback(async () => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      setLocationError("GPS location is not supported by your browser. Please select your city manually.");
      setIsLocationModalOpen(true);
      return;
    }

    setIsDetecting(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch("/api/zones/resolve-location", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ latitude, longitude }),
          });

          const data = await res.json();

          if (data.status === "resolved" && data.zoneId && data.detectedArea) {
            selectCity(data.detectedArea, data.zoneId, data.zoneName);
          } else {
            // Unassigned area or conflict
            setLocationError(
              data.message ||
                "Your location does not fall within an automated delivery zone. Please choose your city from the list."
            );
            setIsLocationModalOpen(true);
          }
        } catch (err) {
          setLocationError("Unable to verify your location. Please select your city manually.");
          setIsLocationModalOpen(true);
        } finally {
          setIsDetecting(false);
        }
      },
      (geoError) => {
        setIsDetecting(false);
        let errorMsg = "Unable to retrieve your location.";
        if (geoError.code === 1) {
          errorMsg = "Location access was denied. Please select your city manually from the list.";
        } else if (geoError.code === 2) {
          errorMsg = "Location unavailable. Please select your city manually.";
        } else if (geoError.code === 3) {
          errorMsg = "Location request timed out. Please select your city manually.";
        }
        setLocationError(errorMsg);
        setIsLocationModalOpen(true);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes cache
      }
    );
  }, [selectCity]);

  return (
    <DeliveryLocationContext.Provider
      value={{
        selectedCity,
        selectedZone,
        zoneName,
        isLoaded,
        isDetecting,
        locationError,
        isLocationModalOpen,
        availableZones,
        unassignedAreas,
        openLocationModal: () => {
          fetchZones();
          setIsLocationModalOpen(true);
        },
        closeLocationModal: () => setIsLocationModalOpen(false),
        refreshZones: fetchZones,
        selectCity,
        detectGpsLocation,
        clearLocation,
      }}
    >
      {children}
    </DeliveryLocationContext.Provider>
  );
}

export function useDeliveryLocation() {
  return useContext(DeliveryLocationContext);
}

