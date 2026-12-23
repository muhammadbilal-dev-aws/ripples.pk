"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_STORE_SETTINGS } from "../lib/store-settings-defaults";

const CACHE_KEY = "eminabadi_store_settings";

const StoreSettingsContext = createContext({
  settings: DEFAULT_STORE_SETTINGS,
  isLoaded: false,
  refreshSettings: async () => DEFAULT_STORE_SETTINGS,
});

export function StoreSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_STORE_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // 1. Immediately read cached settings from localStorage to eliminate FOUC (flash of stale image)
    if (typeof window !== "undefined") {
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed && typeof parsed === "object") {
            setSettings((prev) => ({ ...prev, ...parsed }));
            setIsLoaded(true);
          }
        }
      } catch (_) {}
    }

    // 2. Fetch fresh settings from server
    refreshSettings();
  }, []);

  async function refreshSettings() {
    try {
      const response = await fetch("/api/settings");
      if (!response.ok) throw new Error("Settings request failed");
      const data = await response.json();
      const merged = { ...DEFAULT_STORE_SETTINGS, ...data };
      setSettings(merged);
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(data));
        } catch (_) {}
      }
      return data;
    } catch {
      return settings;
    } finally {
      setIsLoaded(true);
    }
  }

  return (
    <StoreSettingsContext.Provider
      value={{ settings, isLoaded, refreshSettings }}
    >
      {children}
    </StoreSettingsContext.Provider>
  );
}

export function useStoreSettings() {
  return useContext(StoreSettingsContext);
}