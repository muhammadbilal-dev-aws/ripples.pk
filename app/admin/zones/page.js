"use client";

import { useState, useEffect, useCallback } from "react";
import {
  MapPin,
  Plus,
  Trash2,
  RefreshCw,
  Navigation,
  CheckCircle,
  AlertCircle,
  Search,
  Compass,
  Layers,
  ArrowRight,
  Database,
  Check,
  X,
} from "lucide-react";

export default function AdminZonesPage() {
  const [zones, setZones] = useState([]);
  const [unassignedAreas, setUnassignedAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  // Add Zone modal states
  const [showAddZoneModal, setShowAddZoneModal] = useState(false);
  const [newZoneName, setNewZoneName] = useState("");
  const [newZoneCode, setNewZoneCode] = useState("");
  const [newZoneDesc, setNewZoneDesc] = useState("");

  // Add City form states
  const [newCityName, setNewCityName] = useState("");
  const [newCityDistrict, setNewCityDistrict] = useState("");
  const [newCityZoneId, setNewCityZoneId] = useState(1);

  // GPS Tester state
  const [testLat, setTestLat] = useState("32.1877");
  const [testLng, setTestLng] = useState("74.1945");
  const [testResult, setTestResult] = useState(null);
  const [testingGps, setTestingGps] = useState(false);

  // Fetch all zones & candidate areas
  const loadZonesData = useCallback(async () => {
    setError("");
    try {
      const res = await fetch("/api/admin/zones", { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Failed to load zone configurations.");
      }
      const data = await res.json();
      setZones(data.zones || []);
      setUnassignedAreas(data.unassignedAreas || []);
    } catch (err) {
      setError(err.message || "Unable to fetch zones.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadZonesData();
  }, [loadZonesData]);

  // Create a brand new Pricing Zone
  const handleCreateZone = async (e) => {
    e.preventDefault();
    if (!newZoneName.trim()) return;

    setActionLoading(true);
    setError("");
    setNotice("");

    try {
      const res = await fetch("/api/admin/zones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_zone",
          name: newZoneName.trim(),
          code: newZoneCode.trim() || undefined,
          description: newZoneDesc.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create zone.");

      setNotice(data.message || `Zone "${newZoneName}" created successfully!`);
      setNewZoneName("");
      setNewZoneCode("");
      setNewZoneDesc("");
      setShowAddZoneModal(false);
      await loadZonesData();
    } catch (err) {
      setError(err.message || "Failed to create zone.");
    } finally {
      setActionLoading(false);
    }
  };

  // Delete a custom pricing zone
  const handleDeleteZone = async (zoneId, zoneName) => {
    if (
      !confirm(
        `Are you sure you want to delete Zone "${zoneName}"? Associated city mappings and prices for this zone will also be deleted.`
      )
    ) {
      return;
    }

    setActionLoading(true);
    setError("");
    setNotice("");

    try {
      const res = await fetch(`/api/admin/zones?zoneId=${zoneId}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete zone.");

      setNotice(data.message || `Zone "${zoneName}" deleted successfully.`);
      await loadZonesData();
    } catch (err) {
      setError(err.message || "Failed to delete zone.");
    } finally {
      setActionLoading(false);
    }
  };

  // Add a new city mapping to a zone
  const handleAddCity = async (e) => {
    e.preventDefault();
    if (!newCityName.trim()) return;

    setActionLoading(true);
    setError("");
    setNotice("");

    try {
      const res = await fetch("/api/admin/zones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_area",
          zoneId: Number(newCityZoneId),
          cityName: newCityName.trim(),
          districtName: newCityDistrict.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add city.");

      setNotice(`Added "${newCityName}" to ${data.zone?.name || "zone"} successfully.`);
      setNewCityName("");
      setNewCityDistrict("");
      await loadZonesData();
    } catch (err) {
      setError(err.message || "Failed to add city.");
    } finally {
      setActionLoading(false);
    }
  };

  // Remove a city mapping
  const handleRemoveCity = async (areaId, cityName) => {
    if (!confirm(`Are you sure you want to remove "${cityName}" from this zone?`)) {
      return;
    }

    setActionLoading(true);
    setError("");
    setNotice("");

    try {
      const res = await fetch(`/api/admin/zones/areas/${areaId}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to remove city.");

      setNotice(`Removed "${cityName}" successfully.`);
      await loadZonesData();
    } catch (err) {
      setError(err.message || "Failed to remove city.");
    } finally {
      setActionLoading(false);
    }
  };

  // Quick assign an unassigned candidate city
  const handleQuickAssign = async (cityName, zoneId) => {
    setActionLoading(true);
    setError("");
    setNotice("");

    try {
      const res = await fetch("/api/admin/zones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_area",
          zoneId,
          cityName,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to assign city.");

      setNotice(`Assigned "${cityName}" successfully.`);
      await loadZonesData();
    } catch (err) {
      setError(err.message || "Failed to assign city.");
    } finally {
      setActionLoading(false);
    }
  };

  // Initialize missing zone prices for all products
  const handleInitializePrices = async () => {
    if (
      !confirm(
        "This will initialize Zone 1 and Zone 2 prices for all products in the database using their existing Base Price. Existing custom zone prices will not be overwritten. Continue?"
      )
    ) {
      return;
    }

    setActionLoading(true);
    setError("");
    setNotice("");

    try {
      const res = await fetch("/api/admin/zones/initialize-prices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ overwriteExisting: false }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Price initialization failed.");

      setNotice(
        `Zone pricing initialized successfully! (${data.createdCount} new price entries added, ${data.existingCount} already configured).`
      );
      await loadZonesData();
    } catch (err) {
      setError(err.message || "Price initialization failed.");
    } finally {
      setActionLoading(false);
    }
  };

  // GPS Tester handler
  const handleTestGps = async () => {
    const lat = Number(testLat);
    const lng = Number(testLng);

    if (isNaN(lat) || isNaN(lng)) {
      setError("Please enter valid numeric latitude and longitude coordinates.");
      return;
    }

    setTestingGps(true);
    setTestResult(null);

    try {
      const res = await fetch("/api/zones/resolve-location", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ latitude: lat, longitude: lng }),
      });

      const data = await res.json();
      setTestResult({ ...data, testedLat: lat, testedLng: lng });
    } catch (err) {
      setTestResult({
        status: "error",
        error: "Failed to communicate with coordinate resolution API.",
        testedLat: lat,
        testedLng: lng,
      });
    } finally {
      setTestingGps(false);
    }
  };

  const handleDetectDeviceGps = () => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      setError("Device GPS is not supported in this browser.");
      return;
    }
    setTestingGps(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        setTestLat(String(lat));
        setTestLng(String(lng));

        try {
          const res = await fetch("/api/zones/resolve-location", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ latitude: lat, longitude: lng }),
          });
          const data = await res.json();
          setTestResult({ ...data, testedLat: lat, testedLng: lng });
        } catch (err) {
          setTestResult({
            status: "error",
            error: "Failed to communicate with coordinate resolution API.",
            testedLat: lat,
            testedLng: lng,
          });
        } finally {
          setTestingGps(false);
        }
      },
      (geoErr) => {
        setTestingGps(false);
        setError(`Location access error: ${geoErr.message}`);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleLatChange = (val) => {
    if (val.includes(",")) {
      const parts = val.split(",").map((s) => s.trim());
      if (parts.length >= 2) {
        setTestLat(parts[0]);
        setTestLng(parts[1]);
        return;
      }
    }
    setTestLat(val);
  };

  const setTestPreset = (lat, lng) => {
    setTestLat(String(lat));
    setTestLng(String(lng));
    setTestResult(null);
  };

  return (
    <div className="space-y-8 p-3 sm:p-6 lg:p-8 bg-[#FAF9F5] rounded-2xl min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-royal-crimson text-royal-goldBright">
              <Compass size={22} />
            </span>
            <h1 className="font-serif text-3xl font-bold text-royal-darkRed">
              Pricing Zones Management
            </h1>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Configure Punjab geographical delivery zones, assign cities, and test GPS boundary resolution.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowAddZoneModal(true)}
            disabled={actionLoading}
            className="flex items-center gap-2 rounded-xl bg-royal-crimson px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-royal-darkRed transition"
          >
            <Plus size={16} />
            Add New Zone
          </button>
          <button
            type="button"
            onClick={loadZonesData}
            disabled={actionLoading}
            className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
          >
            <RefreshCw size={14} className={actionLoading ? "animate-spin" : ""} />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleInitializePrices}
            disabled={actionLoading}
            className="flex items-center gap-2 rounded-xl border border-royal-crimson bg-white px-4 py-2.5 text-xs font-semibold text-royal-crimson shadow-sm hover:bg-royal-crimson/5 transition"
          >
            <Database size={14} />
            Sync All Product Prices
          </button>
        </div>
      </div>

      {/* Notices & Alerts */}
      {notice && (
        <div className="flex items-center gap-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm font-medium text-emerald-800">
          <CheckCircle size={18} className="text-emerald-600 flex-shrink-0" />
          <span>{notice}</span>
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2.5 rounded-2xl bg-red-50 border border-red-200 p-4 text-sm font-medium text-red-800">
          <AlertCircle size={18} className="text-red-600 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="py-20 text-center text-gray-400">
          <RefreshCw className="mx-auto h-8 w-8 animate-spin text-royal-crimson" />
          <p className="mt-3 text-sm">Loading zone data...</p>
        </div>
      ) : (
        <>
          {/* Active Pricing Zones */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {zones.map((zone, idx) => {
              const zoneColorPalettes = [
                { border: "border-emerald-200", bgBadge: "bg-emerald-600", textBadge: "text-emerald-800", countBg: "bg-emerald-100", pin: "text-emerald-600" },
                { border: "border-blue-200", bgBadge: "bg-blue-600", textBadge: "text-blue-800", countBg: "bg-blue-100", pin: "text-blue-600" },
                { border: "border-purple-200", bgBadge: "bg-purple-600", textBadge: "text-purple-800", countBg: "bg-purple-100", pin: "text-purple-600" },
                { border: "border-amber-200", bgBadge: "bg-amber-600", textBadge: "text-amber-800", countBg: "bg-amber-100", pin: "text-amber-600" },
                { border: "border-rose-200", bgBadge: "bg-rose-600", textBadge: "text-rose-800", countBg: "bg-rose-100", pin: "text-rose-600" },
                { border: "border-indigo-200", bgBadge: "bg-indigo-600", textBadge: "text-indigo-800", countBg: "bg-indigo-100", pin: "text-indigo-600" },
              ];
              const p = zoneColorPalettes[idx % zoneColorPalettes.length];

              return (
                <div
                  key={zone.id}
                  className={`rounded-3xl border bg-white p-6 shadow-xl flex flex-col justify-between ${p.border}`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b pb-4 mb-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-2xl font-bold text-white shadow ${p.bgBadge}`}
                        >
                          {zone.code.replace("ZONE_", "Z")}
                        </span>
                        <div>
                          <h3 className="font-serif text-lg font-bold text-gray-900">
                            {zone.name}
                          </h3>
                          <span className="text-xs font-mono text-gray-400 font-semibold">
                            {zone.code}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full ${p.countBg} px-3 py-1 text-xs font-bold ${p.textBadge}`}>
                          {zone.areas?.length || 0} Cities
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteZone(zone.id, zone.name)}
                          disabled={actionLoading}
                          title={`Delete ${zone.name}`}
                          className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 transition"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 mb-4">{zone.description || "No description provided."}</p>

                    {/* Cities List */}
                    <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                      {zone.areas && zone.areas.length > 0 ? (
                        zone.areas.map((area) => (
                          <div
                            key={area.id}
                            className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/70 px-3.5 py-2.5 text-xs text-gray-700 hover:bg-gray-100/60 transition"
                          >
                            <div className="flex items-center gap-2">
                              <MapPin
                                size={14}
                                className={p.pin}
                              />
                              <span className="font-semibold text-gray-900">
                                {area.cityName}
                              </span>
                              {area.districtName && (
                                <span className="text-[10px] text-gray-400">
                                  ({area.districtName})
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveCity(area.id, area.cityName)}
                              disabled={actionLoading}
                              className="text-gray-400 hover:text-red-600 transition p-1"
                              title={`Remove ${area.cityName}`}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        ))
                      ) : (
                        <p className="text-center py-6 text-xs text-gray-400 italic">
                          No cities mapped yet.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Quick Add City to this zone */}
                  <div className="mt-6 border-t pt-4">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const input = e.target.elements[`quickAdd_${zone.id}`];
                        if (!input?.value?.trim()) return;
                        handleQuickAssign(input.value.trim(), zone.id);
                        input.value = "";
                      }}
                      className="flex gap-2"
                    >
                      <input
                        type="text"
                        name={`quickAdd_${zone.id}`}
                        placeholder={`Add city to ${zone.name}...`}
                        className="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-xs text-gray-800 placeholder-gray-400 focus:border-royal-crimson focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={actionLoading}
                        className="flex items-center gap-1 rounded-xl bg-gray-900 px-3 py-2 text-xs font-semibold text-white hover:bg-black transition"
                      >
                        <Plus size={13} /> Add
                      </button>
                    </form>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Unassigned / Intermediate Cities Configuration */}
          <div className="rounded-3xl border border-amber-200 bg-amber-50/30 p-6 shadow-lg">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
                <AlertCircle size={18} />
              </span>
              <div>
                <h3 className="font-serif text-lg font-bold text-gray-900">
                  Intermediate &amp; Unassigned Punjab Cities
                </h3>
                <p className="text-xs text-gray-500">
                  Cities detected near Punjab boundaries that are pending formal zone assignment. Click to quickly map them.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {unassignedAreas.length > 0 ? (
                unassignedAreas.map((city) => (
                  <div
                    key={city}
                    className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-white px-3.5 py-2 text-xs shadow-sm"
                  >
                    <span className="font-semibold text-gray-800">{city}</span>
                    <div className="flex items-center gap-1 border-l pl-2">
                      <button
                        type="button"
                        onClick={() => handleQuickAssign(city, 1)}
                        disabled={actionLoading}
                        className="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-800 hover:bg-emerald-100"
                        title="Assign to Zone 1 (North)"
                      >
                        + Zone 1
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickAssign(city, 2)}
                        disabled={actionLoading}
                        className="rounded-lg bg-blue-50 px-2 py-1 text-[10px] font-bold text-blue-800 hover:bg-blue-100"
                        title="Assign to Zone 2 (South)"
                      >
                        + Zone 2
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-500 italic py-2">
                  All candidate cities are currently assigned to active pricing zones.
                </p>
              )}
            </div>
          </div>

          {/* Interactive GPS Boundary Tester */}
          <div className="rounded-3xl border border-royal-gold/40 bg-white p-6 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-4 mb-4 gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-royal-darkRed text-royal-goldBright shadow-sm">
                  <Navigation size={19} />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold text-royal-darkRed">
                    GPS Coordinate Resolution Tester
                  </h3>
                  <p className="text-xs text-gray-500">
                    Test how our ray-casting GeoJSON boundary engine resolves any latitude &amp; longitude against Punjab delivery zones.
                  </p>
                </div>
              </div>

              {/* Use Live Device Location Button */}
              <button
                type="button"
                onClick={handleDetectDeviceGps}
                disabled={testingGps}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-royal-gold bg-royal-ivory/70 px-3.5 py-2 text-xs font-semibold text-royal-darkRed hover:bg-royal-gold/20 transition disabled:opacity-60 shadow-sm"
                title="Detect live coordinates from your device's browser GPS"
              >
                <Compass size={15} className="text-royal-crimson" />
                <span>Use My Device GPS</span>
              </button>
            </div>

            {/* Quick Presets Bar */}
            <div className="mb-4">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-bold text-gray-500 mr-1">Quick Presets:</span>
                <button
                  type="button"
                  onClick={() => setTestPreset(32.1877, 74.1945)}
                  className="rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition"
                >
                  Gujranwala (Z1)
                </button>
                <button
                  type="button"
                  onClick={() => setTestPreset(33.6844, 73.0479)}
                  className="rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition"
                >
                  Islamabad (Z1)
                </button>
                <button
                  type="button"
                  onClick={() => setTestPreset(33.5651, 73.0169)}
                  className="rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition"
                >
                  Rawalpindi (Z1)
                </button>
                <button
                  type="button"
                  onClick={() => setTestPreset(32.5742, 74.0754)}
                  className="rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition"
                >
                  Gujrat (Z1)
                </button>
                <button
                  type="button"
                  onClick={() => setTestPreset(31.5204, 74.3587)}
                  className="rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1 text-[11px] font-semibold text-blue-800 transition"
                >
                  Lahore (Z2)
                </button>
                <button
                  type="button"
                  onClick={() => setTestPreset(30.1575, 71.5249)}
                  className="rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1 text-[11px] font-semibold text-blue-800 transition"
                >
                  Multan (Z2)
                </button>
                <button
                  type="button"
                  onClick={() => setTestPreset(31.4504, 73.1350)}
                  className="rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1 text-[11px] font-semibold text-blue-800 transition"
                >
                  Faisalabad (Z2)
                </button>
                <button
                  type="button"
                  onClick={() => setTestPreset(30.6682, 73.1114)}
                  className="rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1 text-[11px] font-semibold text-blue-800 transition"
                >
                  Sahiwal (Z2)
                </button>
                <button
                  type="button"
                  onClick={() => setTestPreset(31.9744, 74.2239)}
                  className="rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2.5 py-1 text-[11px] font-semibold text-amber-800 transition"
                >
                  Kamoke
                </button>
                <button
                  type="button"
                  onClick={() => setTestPreset(31.8021, 74.2625)}
                  className="rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2.5 py-1 text-[11px] font-semibold text-amber-800 transition"
                >
                  Muridke
                </button>
                <button
                  type="button"
                  onClick={() => setTestPreset(24.8607, 67.0011)}
                  className="rounded-lg bg-gray-100 hover:bg-gray-200 border border-gray-200 px-2.5 py-1 text-[11px] font-semibold text-gray-600 transition"
                  title="Test location outside Punjab delivery territory"
                >
                  Outside Boundary (Karachi)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Latitude <span className="text-[10px] font-normal text-gray-400">(paste &quot;lat, lng&quot; supported)</span>
                </label>
                <input
                  type="text"
                  value={testLat}
                  onChange={(e) => handleLatChange(e.target.value)}
                  placeholder="e.g. 32.1877 or paste 32.1877, 74.1945"
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs text-gray-800 focus:border-royal-crimson focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Longitude
                </label>
                <input
                  type="text"
                  value={testLng}
                  onChange={(e) => setTestLng(e.target.value)}
                  placeholder="e.g. 74.1945"
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs text-gray-800 focus:border-royal-crimson focus:outline-none"
                />
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleTestGps}
                  disabled={testingGps}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-royal-darkRed py-2.5 text-xs font-bold text-white shadow-md hover:bg-royal-crimson transition disabled:opacity-60"
                >
                  {testingGps ? (
                    <RefreshCw size={14} className="animate-spin" />
                  ) : (
                    <Navigation size={14} />
                  )}
                  {testingGps ? "Resolving Coordinates..." : "Test Resolution"}
                </button>
              </div>
            </div>

            {/* Test Results Card */}
            {testResult && (
              <div
                className={`mt-5 rounded-2xl border p-4 sm:p-5 text-xs transition-all animate-in fade-in ${
                  testResult.status === "resolved"
                    ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                    : testResult.status === "unassigned"
                    ? "border-amber-200 bg-amber-50/70 text-amber-950"
                    : "border-red-200 bg-red-50/70 text-red-950"
                }`}
              >
                <div className="flex items-center justify-between border-b pb-3 mb-3 border-black/10">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-block h-2.5 w-2.5 rounded-full ${
                        testResult.status === "resolved"
                          ? "bg-emerald-600"
                          : testResult.status === "unassigned"
                          ? "bg-amber-600"
                          : "bg-red-600"
                      }`}
                    />
                    <span className="font-bold uppercase tracking-wider text-xs">
                      Resolution Status: {testResult.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {testResult.zoneId && (
                      <span className="rounded-full bg-white border px-3 py-0.5 font-bold text-royal-darkRed shadow-sm">
                        {testResult.zoneId}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setTestResult(null)}
                      className="text-gray-400 hover:text-gray-600 p-1"
                      title="Clear result"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-gray-500 font-medium">Coordinates Tested:</span>{" "}
                    <strong>{testResult.testedLat || testLat}, {testResult.testedLng || testLng}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 font-medium">Detected Area:</span>{" "}
                    <strong>{testResult.detectedArea || "None (Outside Boundaries)"}</strong>
                  </div>
                  {testResult.districtName && (
                    <div>
                      <span className="text-gray-500 font-medium">District:</span>{" "}
                      <strong>{testResult.districtName}</strong>
                    </div>
                  )}
                  {testResult.zoneName && (
                    <div>
                      <span className="text-gray-500 font-medium">Assigned Zone:</span>{" "}
                      <strong>{testResult.zoneName}</strong>
                    </div>
                  )}
                </div>

                {testResult.message && (
                  <div className="mt-3 rounded-xl bg-white/70 p-2.5 text-xs text-gray-700 border border-black/5">
                    {testResult.message}
                  </div>
                )}

                {testResult.status === "resolved" && (
                  <p className="mt-2.5 text-[11px] text-emerald-800 flex items-center gap-1.5 font-medium">
                    <CheckCircle size={13} className="text-emerald-600" />
                    Visitor at these coordinates will automatically get local pricing for {testResult.zoneName || testResult.zoneId}.
                  </p>
                )}
                {testResult.status === "unassigned" && (
                  <p className="mt-2.5 text-[11px] text-amber-800 flex items-center gap-1.5 font-medium">
                    <AlertCircle size={13} className="text-amber-600" />
                    Visitor at these coordinates will be prompted to confirm their delivery city manually. You can assign this city above.
                  </p>
                )}
              </div>
            )}
          </div>
        </>
      )}

      {/* Add New Pricing Zone Modal */}
      {showAddZoneModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-royal-crimson text-white">
                  <Plus size={18} />
                </span>
                <h3 className="font-serif text-xl font-bold text-royal-darkRed">
                  Add New Pricing Zone
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddZoneModal(false)}
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateZone} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Zone Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Central Zone (Faisalabad - Sialkot)"
                  value={newZoneName}
                  onChange={(e) => setNewZoneName(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Zone Code <span className="text-gray-400 font-normal">(Optional — e.g. ZONE_3)</span>
                </label>
                <input
                  type="text"
                  placeholder="Auto-generated if left blank"
                  value={newZoneCode}
                  onChange={(e) => setNewZoneCode(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs text-gray-900 uppercase outline-none focus:border-royal-crimson"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Description <span className="text-gray-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Central Punjab corridor covering Faisalabad, Sialkot, and surrounding cities."
                  value={newZoneDesc}
                  onChange={(e) => setNewZoneDesc(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs text-gray-900 outline-none focus:border-royal-crimson"
                />
              </div>

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-[11px] text-amber-800">
                💡 <strong>Note:</strong> Jab new zone add ho ga, to Manage Products mein automatic us zone ki price ka aik naya option aa jaye ga!
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddZoneModal(false)}
                  disabled={actionLoading}
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading || !newZoneName.trim()}
                  className="flex items-center gap-1.5 rounded-xl bg-royal-crimson px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-royal-darkRed transition disabled:opacity-50"
                >
                  {actionLoading ? <RefreshCw size={13} className="animate-spin" /> : <Check size={13} />}
                  Create Zone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

