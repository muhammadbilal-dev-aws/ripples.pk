"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useDeliveryLocation } from "../../context/DeliveryLocationContext";
import { formatZoneLabel } from "../../lib/format-zone";
import {
  MapPin,
  Search,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Navigation,
  ChevronDown,
  Sparkles,
} from "lucide-react";

// Standard Punjab cities fallback list ensuring 100% coverage even before DB query returns
const DEFAULT_PUNJAB_CITIES = [
  // Zone 1 (North Punjab)
  { cityName: "Gujranwala", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Wazirabad", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Gujrat", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Kharian", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Lala Musa", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Jhelum", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Dina", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Gujar Khan", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Rawalpindi", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Islamabad", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Muridke", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Sialkot", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Daska", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Hafizabad", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },
  { cityName: "Mandi Bahauddin", zoneCode: "ZONE_1", zoneName: "North Zone (Gujranwala - Islamabad)" },

  // Zone 2 (South Punjab)
  { cityName: "Lahore", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Kamoke", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Sheikhupura", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Kasur", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Pattoki", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Okara", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Sahiwal", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Chichawatni", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Mian Channu", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Khanewal", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Multan", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Faisalabad", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Jhang", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
  { cityName: "Bahawalpur", zoneCode: "ZONE_2", zoneName: "South Zone (Lahore - Multan)" },
];

const POPULAR_CITIES = ["Gujranwala", "Lahore", "Islamabad", "Rawalpindi", "Multan"];

export default function LocationSelectorModal() {
  const {
    selectedCity,
    selectedZone,
    isLocationModalOpen,
    closeLocationModal,
    selectCity,
    detectGpsLocation,
    isDetecting,
    locationError,
    availableZones,
  } = useDeliveryLocation();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  // Forced entry rule: when no city is selected yet, visitor must choose a location
  const isForcedEntry = !selectedCity;

  // Build dynamic list of cities from DB zones & assigned areas (supporting newly added zones & cities)
  const allCities = useMemo(() => {
    const list = [];
    const seen = new Set();

    // 1. Highest priority: active zones and mapped areas from database
    if (Array.isArray(availableZones) && availableZones.length > 0) {
      availableZones.forEach((zone) => {
        if (zone.isActive && Array.isArray(zone.areas)) {
          zone.areas.forEach((area) => {
            if (area.isActive && area.cityName) {
              const key = area.cityName.trim().toLowerCase();
              if (!seen.has(key)) {
                seen.add(key);
                list.push({
                  cityName: area.cityName.trim(),
                  zoneCode: zone.code,
                  zoneName: zone.name,
                  districtName: area.districtName || "",
                });
              }
            }
          });
        }
      });
    }

    // 2. Fallback to default Punjab catalog for any unconfigured standard cities
    DEFAULT_PUNJAB_CITIES.forEach((item) => {
      const key = item.cityName.trim().toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push(item);
      }
    });

    return list;
  }, [availableZones]);

  // Filter cities based on search input, prioritizing top popular cities when search is empty
  const filteredCities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      // Prioritize top 5 popular cities at the top of the dropdown list
      const popularSet = new Set(POPULAR_CITIES.map((c) => c.toLowerCase()));
      const popularItems = [];
      const otherItems = [];

      allCities.forEach((c) => {
        if (popularSet.has(c.cityName.toLowerCase())) {
          popularItems.push(c);
        } else {
          otherItems.push(c);
        }
      });

      // Sort popular according to POPULAR_CITIES order, and others alphabetically
      popularItems.sort(
        (a, b) =>
          POPULAR_CITIES.indexOf(a.cityName) - POPULAR_CITIES.indexOf(b.cityName)
      );
      otherItems.sort((a, b) => a.cityName.localeCompare(b.cityName));

      return [...popularItems, ...otherItems];
    }

    // Filtered by query
    return allCities
      .filter(
        (c) =>
          c.cityName.toLowerCase().includes(q) ||
          (c.zoneName && c.zoneName.toLowerCase().includes(q)) ||
          (c.zoneCode && c.zoneCode.toLowerCase().includes(q))
      )
      .sort((a, b) => a.cityName.localeCompare(b.cityName));
  }, [allCities, searchQuery]);

  // Auto-focus search input when dropdown opens
  useEffect(() => {
    if (isDropdownOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isDropdownOpen]);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  if (!isLocationModalOpen) return null;

  const handleSelectCity = (city) => {
    selectCity(city.cityName, city.zoneCode, city.zoneName);
    setIsDropdownOpen(false);
    setSearchQuery("");
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 sm:p-4 backdrop-blur-sm animate-fadeIn"
      onClick={isForcedEntry ? undefined : closeLocationModal}
    >
      <div
        className="relative w-[95vw] max-w-md max-h-[92vh] overflow-hidden rounded-3xl border border-royal-gold/40 bg-white shadow-2xl flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="location-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex-shrink-0 border-b border-royal-gold/20 bg-gradient-to-r from-royal-darkRed to-royal-crimson px-5 py-3.5 sm:py-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 sm:h-10 sm:w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-white/10 text-royal-goldBright shadow-inner">
                <MapPin size={20} />
              </div>
              <div>
                <h3 id="location-modal-title" className="font-serif text-base sm:text-lg font-bold tracking-wide leading-tight">
                  Choose Delivery City
                </h3>
                <p className="text-[11px] text-royal-cream/85 leading-tight mt-0.5">
                  {isForcedEntry
                    ? "Select your location to view prices & browse"
                    : "Select your city for accurate local delivery & rates"}
                </p>
              </div>
            </div>
            {!isForcedEntry && (
              <button
                type="button"
                onClick={closeLocationModal}
                aria-label="Close delivery city selector"
                className="rounded-full p-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {/* Quick Detect Button */}
          <button
            type="button"
            onClick={detectGpsLocation}
            disabled={isDetecting}
            className="group flex w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-royal-gold/70 bg-royal-ivory/60 px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-royal-darkRed transition hover:border-royal-crimson hover:bg-royal-gold/15 active:scale-[0.99] disabled:opacity-60 shadow-sm"
          >
            {isDetecting ? (
              <>
                <Loader2 size={16} className="animate-spin text-royal-crimson" />
                <span>Detecting your location...</span>
              </>
            ) : (
              <>
                <Navigation size={16} className="text-royal-crimson group-hover:scale-110 transition-transform" />
                <span>Use Current Location</span>
              </>
            )}
          </button>

          {/* Error Banner */}
          {locationError && (
            <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200 p-2.5 text-xs text-amber-900">
              <AlertCircle size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <span>{locationError}</span>
            </div>
          )}

          {/* Divider */}
          <div className="relative flex items-center justify-center py-0.5">
            <div className="w-full border-t border-gray-200" />
            <span className="absolute bg-white px-3 text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-gray-400">
              or select your city
            </span>
          </div>

          {/* Searchable Dropdown Combobox */}
          <div className="relative" ref={dropdownRef}>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-gray-700">
                Delivery City
              </label>
              {selectedCity && (
                <span className="text-[10px] text-gray-500 font-medium">
                  Current: <strong className="text-royal-darkRed">{selectedCity}</strong>
                </span>
              )}
            </div>

            {/* Dropdown Trigger Button */}
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              className={`w-full flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 sm:py-3 text-left transition shadow-sm ${
                isDropdownOpen
                  ? "border-royal-crimson ring-2 ring-royal-crimson/20 bg-white"
                  : selectedCity
                  ? "border-royal-gold/60 bg-royal-ivory/40 hover:border-royal-gold"
                  : "border-gray-200 bg-gray-50/70 hover:border-gray-300 hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <MapPin size={17} className={selectedCity ? "text-royal-crimson" : "text-gray-400"} />
                <span className="font-semibold text-xs sm:text-sm text-gray-900 truncate">
                  {selectedCity || "Click to search or choose city..."}
                </span>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <ChevronDown
                  size={16}
                  className={`text-gray-400 transition-transform duration-200 ${
                    isDropdownOpen ? "rotate-180 text-royal-crimson" : ""
                  }`}
                />
              </div>
            </button>

            {/* INLINE Dropdown Panel (renders in-flow, completely removing clipping & modal side scrollbars!) */}
            {isDropdownOpen && (
              <div className="mt-2 rounded-2xl border border-royal-gold/40 bg-white p-2.5 shadow-md">
                {/* Search Input Inside Dropdown */}
                <div className="relative mb-2">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search city (e.g. Lahore, Gujranwala)..."
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2 pl-9 pr-8 text-xs sm:text-sm text-gray-800 placeholder-gray-400 focus:border-royal-crimson focus:bg-white focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:text-gray-600"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>

                {/* Cities List with mobile-optimized maximum height - easily shows 6 to 8 cities in view */}
                <div className="max-h-[46vh] sm:max-h-[280px] overflow-y-auto space-y-1 pr-1 overscroll-contain">
                  {filteredCities.length > 0 ? (
                    filteredCities.map((city) => {
                      const isSelected = selectedCity?.toLowerCase() === city.cityName.toLowerCase();
                      return (
                        <button
                          key={city.cityName}
                          type="button"
                          onClick={() => handleSelectCity(city)}
                          className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition ${
                            isSelected
                              ? "bg-royal-crimson text-white font-bold shadow-sm"
                              : "text-gray-700 hover:bg-royal-ivory hover:text-royal-darkRed"
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <span
                              className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${
                                isSelected
                                  ? "bg-royal-goldBright"
                                  : city.zoneCode === "ZONE_1"
                                  ? "bg-emerald-500"
                                  : "bg-blue-500"
                              }`}
                            />
                            <span className="truncate">{city.cityName}</span>
                          </div>

                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            {isSelected && <CheckCircle2 size={14} className="text-royal-goldBright" />}
                          </div>
                        </button>
                      );
                    })
                  ) : (
                    <div className="py-6 text-center text-xs text-gray-400">
                      No cities found matching &ldquo;{searchQuery}&rdquo;.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Quick-Pick 5 Popular Cities Pills (Visible when dropdown is closed to keep screen clean & spacious) */}
          {!isDropdownOpen && (
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1 text-[11px] font-semibold text-gray-500">
                  <Sparkles size={12} className="text-royal-gold" />
                  Popular Cities:
                </span>
                <span className="text-[10px] text-gray-400">1-tap selection</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {POPULAR_CITIES.map((cityName) => {
                  const matched = allCities.find((c) => c.cityName.toLowerCase() === cityName.toLowerCase()) || {
                    cityName,
                    zoneCode: cityName === "Lahore" || cityName === "Multan" ? "ZONE_2" : "ZONE_1",
                    zoneName:
                      cityName === "Lahore" || cityName === "Multan"
                        ? "South Zone (Lahore - Multan)"
                        : "North Zone (Gujranwala - Islamabad)",
                  };
                  const isSelected = selectedCity?.toLowerCase() === cityName.toLowerCase();

                  return (
                    <button
                      key={cityName}
                      type="button"
                      onClick={() => handleSelectCity(matched)}
                      className={`rounded-full border px-3 py-1 text-xs font-semibold transition active:scale-95 ${
                        isSelected
                          ? "border-royal-crimson bg-royal-crimson text-white shadow-sm"
                          : "border-gray-200 bg-white text-gray-700 hover:border-royal-gold hover:bg-royal-ivory/60"
                      }`}
                    >
                      {cityName}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex-shrink-0 border-t border-gray-100 bg-gray-50/90 px-5 py-3 flex items-center justify-between text-xs text-gray-600">
          <div className="truncate pr-2">
            {selectedCity ? (
              <span className="truncate block">
                Selected: <strong className="text-royal-darkRed">{selectedCity}</strong>
              </span>
            ) : (
              <span className="text-amber-800 font-medium">Please choose your city</span>
            )}
          </div>

          {!isForcedEntry && (
            <button
              type="button"
              onClick={closeLocationModal}
              className="rounded-xl bg-royal-darkRed px-4 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-royal-crimson transition active:scale-95"
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
