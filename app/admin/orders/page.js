"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpDown,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Clock3,
  Copy,
  DollarSign,
  Eye,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  RefreshCw,
  Search,
  ShoppingBag,
  Trash2,
  Truck,
  X,
  XCircle,
} from "lucide-react";

const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Ready",
  "Delivered",
  "Cancelled",
];

const ACTIVE_STATUSES = new Set(["Pending", "Confirmed", "Preparing", "Ready"]);
const COMPLETED_STATUSES = new Set(["Delivered", "Completed"]);
const CANCELLED_STATUSES = new Set(["Cancelled"]);

const STATUS_CONFIG = {
  Pending: {
    label: "Pending Confirmation",
    badge: "bg-amber-100 text-amber-800 border-amber-300",
    dot: "bg-amber-500",
    icon: Clock,
  },
  Confirmed: {
    label: "Confirmed",
    badge: "bg-indigo-100 text-indigo-800 border-indigo-300",
    dot: "bg-indigo-500",
    icon: CheckCircle2,
  },
  Preparing: {
    label: "Preparing in Kitchen",
    badge: "bg-blue-100 text-blue-800 border-blue-300",
    dot: "bg-blue-500",
    icon: Clock3,
  },
  Ready: {
    label: "Ready for Dispatch",
    badge: "bg-cyan-100 text-cyan-800 border-cyan-300",
    dot: "bg-cyan-500",
    icon: Truck,
  },
  Delivered: {
    label: "Delivered",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-300",
    dot: "bg-emerald-600",
    icon: Check,
  },
  Cancelled: {
    label: "Cancelled",
    badge: "bg-rose-100 text-rose-800 border-rose-300",
    dot: "bg-rose-500",
    icon: XCircle,
  },
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Active Menu / View Tab: 'active' (Default: New/Pending/Processing), 'completed', 'cancelled', 'all'
  const [activeTab, setActiveTab] = useState("active");

  // Filter States
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [cityFilter, setCityFilter] = useState("all");
  const [zoneFilter, setZoneFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  // UI state: Expanded order rows
  const [expandedOrders, setExpandedOrders] = useState({});
  const [printOrder, setPrintOrder] = useState(null);
  const [copiedPhoneId, setCopiedPhoneId] = useState(null);

  // Load orders from API
  async function fetchOrders() {
    setError("");
    try {
      const response = await fetch("/api/orders", { cache: "no-store" });
      if (!response.ok) {
        let msg = `Server error (${response.status})`;
        try {
          const errData = await response.json();
          msg = errData.error || msg;
        } catch (_) {}
        throw new Error(msg);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("Unable to load customer orders");
      }
      setOrders(data);
    } catch (fetchError) {
      setError(fetchError.message || "Unable to load customer orders.");
    } finally {
      setLoading(false);
    }
  }

  // Handle URL query parameters on mount (?tab=completed, etc.)
  useEffect(() => {
    fetchOrders();
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab") || params.get("view");
      if (tabParam && ["active", "completed", "cancelled", "all"].includes(tabParam)) {
        setActiveTab(tabParam);
      }
    }
  }, []);

  // Sync tab change to URL without reload
  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    setStatusFilter("all");
    setCurrentPage(1);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (newTab === "active") {
        url.searchParams.delete("tab");
      } else {
        url.searchParams.set("tab", newTab);
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  // Status Updater
  async function updateStatus(id, newStatus) {
    setUpdatingId(id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to update status");

      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
      setNotice(`Order #EM-${id} updated to "${newStatus}".`);
      setTimeout(() => setNotice(""), 4000);
    } catch (updateError) {
      setError(updateError.message || "Unable to update order status.");
    } finally {
      setUpdatingId(null);
    }
  }

  // Delete Order
  async function handleDelete(id) {
    if (!window.confirm(`Are you sure you want to permanently delete Order #EM-${id}?`)) {
      return;
    }
    setDeletingId(id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/orders/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to delete order");

      setOrders((prev) => prev.filter((o) => o.id !== id));
      setNotice(`Order #EM-${id} was deleted successfully.`);
      setTimeout(() => setNotice(""), 4000);
    } catch (delError) {
      setError(delError.message || "Unable to delete order.");
    } finally {
      setDeletingId(null);
    }
  }

  // Toggle order expanded details
  const toggleOrderExpand = (id) => {
    setExpandedOrders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Copy phone number
  const handleCopyPhone = (id, phone) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(phone);
      setCopiedPhoneId(id);
      setTimeout(() => setCopiedPhoneId(null), 2000);
    }
  };

  // Compose WhatsApp message
  const getWhatsAppLink = (order) => {
    const rawPhone = String(order.customerPhone || "").replace(/\D/g, "");
    let cleanPhone = rawPhone;
    if (cleanPhone.startsWith("0")) {
      cleanPhone = `92${cleanPhone.slice(1)}`;
    } else if (!cleanPhone.startsWith("92")) {
      cleanPhone = `92${cleanPhone}`;
    }

    const itemsSummary = (Array.isArray(order.items) ? order.items : [])
      .map((item) => {
        const u = item.unit || (item.isSweet ? "kg" : "item");
        const qty =
          item.isSweet || item.isMixBox
            ? `${item.kg || 1} ${u}${item.qty > 1 ? ` x ${item.qty}` : ""}`
            : item.isCake && item.pound
            ? `${item.qty} ${item.qty === 1 ? "cake" : "cakes"} (${item.pound === 0.5 ? "Half" : item.pound} Pound)`
            : `${item.qty} ${u}`;
        return `• ${qty} ${item.name}`;
      })
      .join("\n");

    const message = [
      `*Assalam-o-Alaikum ${order.customerName}!*`,
      `*Eminabadi Barfi & Bakers* — Order Update`,
      `━━━━━━━━━━━━━━━━━━`,
      `📦 *Order ID:* #EM-${order.id}`,
      `📌 *Current Status:* ${order.status}`,
      `💰 *Total Amount:* Rs. ${Number(order.totalAmount).toLocaleString()}`,
      order.deliveryCity ? `📍 *City:* ${order.deliveryCity} ${order.zoneId ? `(${order.zoneId})` : ""}` : "",
      `🏠 *Address:* ${order.address || "Self Takeaway"}`,
      `━━━━━━━━━━━━━━━━━━`,
      `*Order Items:*`,
      itemsSummary,
      `━━━━━━━━━━━━━━━━━━`,
      `Shukriya! Agar aapka koi sawal hai to humein reply karein.`,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  };

  // Unique cities list for filter
  const availableCities = useMemo(() => {
    const cities = new Set();
    orders.forEach((o) => {
      if (o.deliveryCity && o.deliveryCity.trim()) {
        cities.add(o.deliveryCity.trim());
      }
    });
    return Array.from(cities).sort();
  }, [orders]);

  // Overall counts for tabs
  const tabCounts = useMemo(() => {
    let active = 0;
    let completed = 0;
    let cancelled = 0;
    orders.forEach((o) => {
      if (ACTIVE_STATUSES.has(o.status)) active++;
      else if (COMPLETED_STATUSES.has(o.status)) completed++;
      else if (CANCELLED_STATUSES.has(o.status)) cancelled++;
      else active++; // default unclassified to active
    });
    return {
      active,
      completed,
      cancelled,
      all: orders.length,
    };
  }, [orders]);

  // Metrics for KPI cards
  const metrics = useMemo(() => {
    const pendingOrders = orders.filter((o) => o.status === "Pending");
    const activeOrders = orders.filter((o) => ACTIVE_STATUSES.has(o.status));
    const completedOrders = orders.filter((o) => COMPLETED_STATUSES.has(o.status));
    const totalRevenue = completedOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
    const pendingRevenue = activeOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);

    return {
      pendingCount: pendingOrders.length,
      activeCount: activeOrders.length,
      completedCount: completedOrders.length,
      totalRevenue,
      pendingRevenue,
    };
  }, [orders]);

  // Filtered orders pipeline
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      // 1. Tab check
      if (activeTab === "active" && !ACTIVE_STATUSES.has(order.status)) return false;
      if (activeTab === "completed" && !COMPLETED_STATUSES.has(order.status)) return false;
      if (activeTab === "cancelled" && !CANCELLED_STATUSES.has(order.status)) return false;

      // 2. Specific status filter
      if (statusFilter !== "all" && order.status !== statusFilter) return false;

      // 3. City filter
      if (cityFilter !== "all" && order.deliveryCity !== cityFilter) return false;

      // 4. Zone filter
      if (zoneFilter !== "all" && order.zoneId !== zoneFilter) return false;

      // 5. Date filter
      if (dateFilter !== "all") {
        const orderDate = new Date(order.createdAt);
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        if (dateFilter === "today") {
          if (orderDate < startOfToday) return false;
        } else if (dateFilter === "yesterday") {
          const startOfYesterday = new Date(startOfToday);
          startOfYesterday.setDate(startOfYesterday.getDate() - 1);
          if (orderDate < startOfYesterday || orderDate >= startOfToday) return false;
        } else if (dateFilter === "last7") {
          const sevenDaysAgo = new Date(startOfToday);
          sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
          if (orderDate < sevenDaysAgo) return false;
        } else if (dateFilter === "thisMonth") {
          const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
          if (orderDate < startOfMonth) return false;
        }
      }

      // 6. Search query
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const idMatch = String(order.id).includes(q) || `#em-${order.id}`.includes(q);
        const nameMatch = (order.customerName || "").toLowerCase().includes(q);
        const phoneMatch = (order.customerPhone || "").toLowerCase().includes(q);
        const cityMatch = (order.deliveryCity || "").toLowerCase().includes(q);
        const addressMatch = (order.address || "").toLowerCase().includes(q);
        const itemsMatch = Array.isArray(order.items)
          ? order.items.some((i) => (i?.name || "").toLowerCase().includes(q))
          : false;

        if (!idMatch && !nameMatch && !phoneMatch && !cityMatch && !addressMatch && !itemsMatch) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (sortBy === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
      if (sortBy === "highest") {
        return Number(b.totalAmount || 0) - Number(a.totalAmount || 0);
      }
      if (sortBy === "lowest") {
        return Number(a.totalAmount || 0) - Number(b.totalAmount || 0);
      }
      return 0;
    });
  }, [orders, activeTab, statusFilter, cityFilter, zoneFilter, dateFilter, search, sortBy]);

  // Pagination calculation
  const totalOrders = filteredOrders.length;
  const totalPages = Math.max(1, Math.ceil(totalOrders / pageSize));
  const effectivePage = Math.min(currentPage, totalPages);
  const startIndex = (effectivePage - 1) * pageSize;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + pageSize);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setCityFilter("all");
    setZoneFilter("all");
    setDateFilter("all");
    setSortBy("newest");
    setCurrentPage(1);
  };

  const isFilterActive =
    search.trim() !== "" ||
    statusFilter !== "all" ||
    cityFilter !== "all" ||
    zoneFilter !== "all" ||
    dateFilter !== "all" ||
    sortBy !== "newest";

  return (
    <div className="space-y-6 pb-16">
      {/* 1. Header & Quick Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-serif text-3xl font-bold text-royal-darkRed">
              Customer Orders
            </h1>
            <span className="rounded-full bg-royal-crimson/10 px-3 py-1 text-xs font-bold text-royal-crimson">
              WooCommerce Style Hub
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Real-time management for customer orders, deliveries, and takeaway packages.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchOrders}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-gray-700 shadow-sm transition hover:border-royal-gold hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? "animate-spin text-royal-crimson" : ""} />
            Refresh
          </button>
        </div>
      </div>

      {/* 2. Top KPI Cards (WooCommerce Analytics Bar) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Active Orders */}
        <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50/80 to-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Active / In-Kitchen
            </span>
            <span className="rounded-xl bg-amber-500/10 p-2.5 text-amber-600">
              <Clock3 size={20} />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-royal-charcoal">
              {metrics.activeCount}
            </span>
            <span className="text-xs font-semibold text-amber-700">
              Rs. {metrics.pendingRevenue.toLocaleString()}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-gray-500">
            {metrics.pendingCount} pending confirmation
          </p>
        </div>

        {/* Pending Only */}
        <div className="rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50/80 to-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
              Needs Confirmation
            </span>
            <span className="rounded-xl bg-rose-500/10 p-2.5 text-rose-600">
              <AlertCircle size={20} />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-rose-600">
              {metrics.pendingCount}
            </span>
            <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
              Action Required
            </span>
          </div>
          <p className="mt-1 text-[11px] text-gray-500">
            Newly placed customer orders
          </p>
        </div>

        {/* Delivered / Completed */}
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/80 to-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Delivered Orders
            </span>
            <span className="rounded-xl bg-emerald-500/10 p-2.5 text-emerald-600">
              <CheckCircle2 size={20} />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-emerald-700">
              {metrics.completedCount}
            </span>
            <span className="text-xs font-semibold text-emerald-700">
              Rs. {metrics.totalRevenue.toLocaleString()}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-gray-500">
            Successfully fulfilled
          </p>
        </div>

        {/* Total Orders History */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Total Order History
            </span>
            <span className="rounded-xl bg-gray-100 p-2.5 text-gray-600">
              <ShoppingBag size={20} />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-royal-darkRed">
              {orders.length}
            </span>
            <span className="text-xs font-medium text-gray-400">
              Lifetime Orders
            </span>
          </div>
          <p className="mt-1 text-[11px] text-gray-500">
            All stored orders in database
          </p>
        </div>
      </div>

      {/* Notifications / Error Banner */}
      {error && (
        <div role="alert" className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700 shadow-sm">
          <AlertCircle size={18} className="flex-shrink-0" />
          <span>{error}</span>
          <button type="button" onClick={() => setError("")} className="ml-auto text-red-500 hover:text-red-700">
            <X size={16} />
          </button>
        </div>
      )}
      {notice && (
        <div role="status" className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800 shadow-sm">
          <CheckCircle2 size={18} className="flex-shrink-0 text-emerald-600" />
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice("")} className="ml-auto text-emerald-600 hover:text-emerald-800">
            <X size={16} />
          </button>
        </div>
      )}

      {/* 3. Primary View Navigation Tabs (WooCommerce Standard) */}
      <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 pb-2">
        {/* Tab 1: Active Orders (DEFAULT) */}
        <button
          type="button"
          onClick={() => handleTabChange("active")}
          className={`flex items-center gap-2.5 rounded-2xl px-5 py-3 text-xs font-bold transition-all ${
            activeTab === "active"
              ? "bg-royal-crimson text-white shadow-md ring-2 ring-royal-crimson/20"
              : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500"></span>
          </span>
          <span>Active &amp; Pending Orders</span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
              activeTab === "active"
                ? "bg-white text-royal-crimson"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {tabCounts.active}
          </span>
        </button>

        {/* Tab 2: Delivered / Completed */}
        <button
          type="button"
          onClick={() => handleTabChange("completed")}
          className={`flex items-center gap-2.5 rounded-2xl px-5 py-3 text-xs font-bold transition-all ${
            activeTab === "completed"
              ? "bg-emerald-700 text-white shadow-md ring-2 ring-emerald-700/20"
              : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
          }`}
        >
          <Check size={14} />
          <span>Delivered &amp; Completed</span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
              activeTab === "completed"
                ? "bg-white text-emerald-700"
                : "bg-emerald-100 text-emerald-800"
            }`}
          >
            {tabCounts.completed}
          </span>
        </button>

        {/* Tab 3: Cancelled */}
        <button
          type="button"
          onClick={() => handleTabChange("cancelled")}
          className={`flex items-center gap-2.5 rounded-2xl px-4 py-3 text-xs font-bold transition-all ${
            activeTab === "cancelled"
              ? "bg-rose-700 text-white shadow-md ring-2 ring-rose-700/20"
              : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
          }`}
        >
          <XCircle size={14} />
          <span>Cancelled</span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
              activeTab === "cancelled"
                ? "bg-white text-rose-700"
                : "bg-rose-100 text-rose-800"
            }`}
          >
            {tabCounts.cancelled}
          </span>
        </button>

        {/* Tab 4: All Orders */}
        <button
          type="button"
          onClick={() => handleTabChange("all")}
          className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold transition-all ${
            activeTab === "all"
              ? "bg-royal-darkRed text-white shadow-md"
              : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
          }`}
        >
          <ShoppingBag size={14} />
          <span>All Orders</span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
              activeTab === "all"
                ? "bg-white text-royal-darkRed"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {tabCounts.all}
          </span>
        </button>
      </div>

      {/* 4. Filter & Search Toolbar (WooCommerce Advanced Filtering) */}
      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Box */}
          <div className="relative flex-1 max-w-lg">
            <Search size={16} className="absolute left-3.5 top-3.5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by customer name, phone, order #EM-id, city, item..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-2.5 pl-10 pr-9 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition focus:border-royal-crimson focus:bg-white focus:ring-2 focus:ring-royal-crimson/10"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Quick Stats on Selected Tab */}
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
            <span>Showing:</span>
            <span className="font-bold text-royal-crimson">
              {filteredOrders.length} orders
            </span>
            {isFilterActive && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-lg bg-gray-100 px-2 py-1 text-[11px] font-bold text-gray-600 hover:bg-gray-200"
              >
                <X size={12} /> Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Secondary Dropdown Filters */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 pt-2 border-t border-gray-100 text-xs">
          {/* Specific Status */}
          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase text-gray-400">Status</span>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-royal-crimson focus:bg-white"
            >
              <option value="all">All in this view</option>
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          {/* City Filter */}
          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase text-gray-400">Delivery City</span>
            <select
              value={cityFilter}
              onChange={(e) => {
                setCityFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-royal-crimson focus:bg-white"
            >
              <option value="all">All Cities</option>
              {availableCities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </label>

          {/* Zone Filter */}
          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase text-gray-400">Pricing Zone</span>
            <select
              value={zoneFilter}
              onChange={(e) => {
                setZoneFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-royal-crimson focus:bg-white"
            >
              <option value="all">All Zones</option>
              <option value="ZONE_1">Zone 1 (North - Gujranwala / ISB)</option>
              <option value="ZONE_2">Zone 2 (South - Lahore / Multan)</option>
            </select>
          </label>

          {/* Date Filter */}
          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase text-gray-400">Order Date</span>
            <select
              value={dateFilter}
              onChange={(e) => {
                setDateFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-royal-crimson focus:bg-white"
            >
              <option value="all">All Dates</option>
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="last7">Last 7 Days</option>
              <option value="thisMonth">This Month</option>
            </select>
          </label>

          {/* Sort By */}
          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase text-gray-400">Sort By</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-royal-crimson focus:bg-white"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Amount</option>
              <option value="lowest">Lowest Amount</option>
            </select>
          </label>
        </div>
      </div>

      {/* 5. Orders List / Cards */}
      {loading && (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-gray-200 bg-white p-16 shadow-sm">
          <RefreshCw size={28} className="animate-spin text-royal-crimson" />
          <p className="mt-4 text-sm font-semibold text-gray-500">
            Loading customer orders...
          </p>
        </div>
      )}

      {!loading && paginatedOrders.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white p-16 text-center shadow-sm">
          <div className="rounded-full bg-gray-100 p-4 text-gray-400">
            <ShoppingBag size={32} />
          </div>
          <h3 className="mt-4 font-serif text-lg font-bold text-gray-800">
            No orders found
          </h3>
          <p className="mt-1 max-w-sm text-xs text-gray-500">
            {isFilterActive
              ? "No orders match your selected search or filter criteria. Try resetting filters."
              : activeTab === "active"
              ? "No pending or active orders right now! All current orders are processed."
              : "No orders in this category."}
          </p>
          {isFilterActive && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-royal-crimson px-4 py-2 text-xs font-bold text-white shadow transition hover:bg-royal-darkRed"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}

      {!loading && paginatedOrders.length > 0 && (
        <div className="space-y-4">
          {paginatedOrders.map((order) => {
            const isExpanded = Boolean(expandedOrders[order.id]);
            const statusMeta = STATUS_CONFIG[order.status] || STATUS_CONFIG.Pending;
            const items = Array.isArray(order.items) ? order.items : [];
            const isHomeDelivery = order.orderMode !== "Self Takeaway";
            const isUpdating = updatingId === order.id;
            const isDeleting = deletingId === order.id;

            return (
              <article
                key={order.id}
                className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Order Header Ribbon */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-gray-50/80 px-5 py-3.5 sm:px-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm font-black text-royal-darkRed">
                      #EM-{order.id}
                    </span>
                    <span className="text-gray-300">·</span>
                    <span className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Clock3 size={13} className="text-gray-400" />
                      {new Date(order.createdAt).toLocaleDateString("en-PK", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                    <span className="text-gray-300">·</span>
                    <span className="rounded-full bg-royal-cream px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-royal-darkRed border border-royal-gold/30">
                      {order.orderMode || "Home Delivery"}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Status Badge */}
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${statusMeta.badge}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dot}`}></span>
                      {statusMeta.label}
                    </span>
                  </div>
                </div>

                {/* Main Content Body */}
                <div className="p-5 sm:p-6">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Customer & Delivery Column (7 cols) */}
                    <div className="space-y-3 lg:col-span-7">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-royal-crimson/10 font-bold text-royal-crimson">
                          {order.customerName ? order.customerName.slice(0, 2).toUpperCase() : "CU"}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-serif text-base font-bold text-royal-charcoal">
                            {order.customerName}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                            <span className="font-mono font-medium">{order.customerPhone}</span>
                            <button
                              type="button"
                              onClick={() => handleCopyPhone(order.id, order.customerPhone)}
                              title="Copy Phone Number"
                              className="text-gray-400 hover:text-royal-crimson"
                            >
                              {copiedPhoneId === order.id ? (
                                <Check size={13} className="text-emerald-600" />
                              ) : (
                                <Copy size={13} />
                              )}
                            </button>
                            <a
                              href={`tel:${order.customerPhone}`}
                              className="text-royal-crimson hover:underline"
                            >
                              Call
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Location & Address */}
                      <div className="rounded-2xl border border-gray-100 bg-gray-50/60 p-3 text-xs space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          {order.deliveryCity && (
                            <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-800">
                              <MapPin size={12} /> {order.deliveryCity}
                            </span>
                          )}
                          {order.zoneId && (
                            <span className="rounded-lg border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                              {order.zoneId === "ZONE_1"
                                ? "North Zone (Z1)"
                                : order.zoneId === "ZONE_2"
                                ? "South Zone (Z2)"
                                : order.zoneId}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                          <span className="font-semibold text-gray-500">Address: </span>
                          {order.address || (isHomeDelivery ? "Not specified" : "Self Takeaway at Shop")}
                        </p>
                        {order.notes && (
                          <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50/70 p-2.5 text-[11px] text-amber-900">
                            <span className="font-bold">Customer Note: </span>
                            {order.notes}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Financial Summary & Actions Column (5 cols) */}
                    <div className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-royal-ivory/50 p-4 lg:col-span-5">
                      <div>
                        <div className="flex items-center justify-between border-b border-gray-200/80 pb-2">
                          <span className="text-xs font-semibold text-gray-500">
                            Items ({items.length})
                          </span>
                          <span className="font-serif text-xl font-bold text-royal-crimson">
                            Rs. {Number(order.totalAmount).toLocaleString()}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[11px] text-gray-500 line-clamp-2">
                          {items.map((i) => `${i.name} (${i.isSweet || i.isMixBox ? `${i.kg}kg` : i.qty})`).join(", ")}
                        </p>
                      </div>

                      {/* Status Change Dropdown */}
                      <div className="mt-4 pt-3 border-t border-gray-200/80">
                        <label className="flex items-center justify-between gap-2 text-xs font-bold text-gray-600">
                          <span>Update Status:</span>
                          <div className="relative">
                            <select
                              value={order.status}
                              disabled={isUpdating}
                              onChange={(e) => updateStatus(order.id, e.target.value)}
                              className={`rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold outline-none transition focus:border-royal-crimson ${
                                isUpdating ? "opacity-50" : ""
                              }`}
                            >
                              {ORDER_STATUSES.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                            {isUpdating && (
                              <RefreshCw size={12} className="absolute right-2 top-2.5 animate-spin text-royal-crimson" />
                            )}
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Order Items Detail Drawer */}
                  {isExpanded && (
                    <div className="mt-5 rounded-2xl border border-gray-200 bg-gray-50/80 p-4 sm:p-5 animate-fadeIn">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                          Detailed Items List
                        </h4>
                        <span className="text-xs font-semibold text-gray-500">
                          {items.length} unique products
                        </span>
                      </div>

                      <div className="divide-y divide-gray-200 text-xs">
                        {items.map((item, index) => {
                          const u = item.unit || (item.isSweet ? "kg" : "item");
                          const quantity =
                            item.isSweet || item.isMixBox
                              ? `${item.kg || 1} ${u}${item.qty > 1 ? ` x ${item.qty} box` : ""}`
                              : item.isCake && item.pound
                              ? `${item.qty} ${item.qty === 1 ? "cake" : "cakes"} (${item.pound === 0.5 ? "Half" : item.pound} Pound)`
                              : `${item.qty} ${u}`;
                          const lineTotal =
                            item.lineTotal ??
                            (item.isSweet || item.isMixBox
                              ? (item.basePrice * (item.kg || 1) + (item.packingExtra || 0)) * item.qty
                              : item.isCake && item.pound
                              ? (item.basePrice * item.pound) * item.qty
                              : item.basePrice * item.qty);

                          return (
                            <div
                              key={`${item.id || item.name}-${index}`}
                              className="flex items-center justify-between py-2.5"
                            >
                              <div className="flex-1 pr-4">
                                <span className="font-bold text-royal-charcoal">
                                  {item.name}
                                </span>
                                {item.tagline && (
                                  <span className="block text-[11px] text-gray-400">
                                    {item.tagline}
                                  </span>
                                )}
                                <span className="mt-0.5 inline-block text-[11px] text-gray-500">
                                  Qty: <strong className="text-royal-crimson">{quantity}</strong> · Rate: Rs. {Number(item.basePrice).toLocaleString()}
                                  {item.packingExtra ? ` · Packing: +Rs. ${item.packingExtra}` : ""}
                                </span>
                              </div>
                              <span className="font-mono font-bold text-royal-darkRed">
                                Rs. {Number(lineTotal).toLocaleString()}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Pricing Breakdown */}
                      <div className="mt-4 border-t border-gray-200 pt-3 space-y-1 text-xs">
                        <div className="flex justify-between text-gray-500">
                          <span>Delivery Charges</span>
                          <span>Rs. {Number(order.deliveryFee ?? 200).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm font-bold text-royal-darkRed pt-1 border-t border-dashed border-gray-200">
                          <span>Grand Total</span>
                          <span>Rs. {Number(order.totalAmount).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Order Footer Toolbar */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3">
                    <button
                      type="button"
                      onClick={() => toggleOrderExpand(order.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-royal-crimson hover:text-royal-darkRed"
                    >
                      {isExpanded ? (
                        <>
                          Hide Items <ChevronUp size={15} />
                        </>
                      ) : (
                        <>
                          View All Items ({items.length}) <ChevronDown size={15} />
                        </>
                      )}
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* WhatsApp Button */}
                      <a
                        href={getWhatsAppLink(order)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
                      >
                        <MessageCircle size={14} /> WhatsApp
                      </a>

                      {/* Print Slip Button */}
                      <button
                        type="button"
                        onClick={() => setPrintOrder(order)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-gray-700 shadow-sm transition hover:bg-gray-50 hover:border-royal-gold"
                      >
                        <Printer size={14} /> Print Slip
                      </button>

                      {/* Delete Button */}
                      <button
                        type="button"
                        onClick={() => handleDelete(order.id)}
                        disabled={isDeleting}
                        title="Delete order permanently"
                        className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-100 disabled:opacity-40"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 6. Pagination Bar (20 per page by default) */}
      {!loading && totalOrders > 0 && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
          {/* Status info */}
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-600">
            <span>
              Showing <strong className="text-royal-charcoal">{startIndex + 1}</strong> to{" "}
              <strong className="text-royal-charcoal">
                {Math.min(startIndex + pageSize, totalOrders)}
              </strong>{" "}
              of <strong className="text-royal-crimson">{totalOrders}</strong> orders
            </span>

            {/* Page size selector */}
            <span className="text-gray-300">|</span>
            <label className="flex items-center gap-1.5">
              <span className="text-gray-400">Show</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-gray-200 bg-gray-50 px-2 py-1 text-xs font-bold text-gray-700 outline-none focus:border-royal-crimson"
              >
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </label>
          </div>

          {/* Page controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={effectivePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 hover:border-royal-crimson disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Previous Page"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((page) => {
                // Show first, last, and window around current page
                return (
                  page === 1 ||
                  page === totalPages ||
                  (page >= effectivePage - 1 && page <= effectivePage + 1)
                );
              })
              .map((page, idx, arr) => {
                const prev = arr[idx - 1];
                const showEllipsis = prev && page - prev > 1;

                return (
                  <div key={page} className="flex items-center gap-1">
                    {showEllipsis && <span className="px-1 text-xs text-gray-400">...</span>}
                    <button
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`h-9 min-w-9 rounded-xl px-3 text-xs font-bold transition ${
                        effectivePage === page
                          ? "bg-royal-crimson text-white shadow-sm"
                          : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-royal-gold"
                      }`}
                    >
                      {page}
                    </button>
                  </div>
                );
              })}

            <button
              type="button"
              disabled={effectivePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 hover:border-royal-crimson disabled:cursor-not-allowed disabled:opacity-30"
              aria-label="Next Page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* 7. Printable Invoice / Packing Slip Modal */}
      {printOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-royal-darkRed">
                  Packing Slip / Receipt
                </h3>
                <p className="text-xs text-gray-400">Order #EM-{printOrder.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-royal-crimson px-3.5 py-2 text-xs font-bold text-white shadow transition hover:bg-royal-darkRed"
                >
                  <Printer size={14} /> Print Now
                </button>
                <button
                  type="button"
                  onClick={() => setPrintOrder(null)}
                  className="rounded-xl p-2 text-gray-400 hover:bg-gray-100"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Receipt Printable Content */}
            <div id="printable-receipt" className="space-y-4 text-xs text-gray-700 p-2">
              <div className="text-center border-b pb-3">
                <h2 className="font-serif text-lg font-bold text-royal-darkRed">
                  EMINABADI BARFI &amp; BAKERS
                </h2>
                <p className="text-[11px] text-gray-500">
                  Main G.T. Road, Eminabad Mor, Gujranwala
                </p>
                <p className="text-[11px] font-bold text-gray-700 mt-1">
                  ORDER #EM-{printOrder.id} · {printOrder.orderMode || "Home Delivery"}
                </p>
                <p className="text-[10px] text-gray-400">
                  {new Date(printOrder.createdAt).toLocaleString()}
                </p>
              </div>

              {/* Customer Box */}
              <div className="rounded-xl bg-gray-50 p-3 space-y-1">
                <p className="font-bold text-gray-800">Customer: {printOrder.customerName}</p>
                <p className="text-gray-600">Phone: {printOrder.customerPhone}</p>
                <p className="text-gray-600">
                  City: {printOrder.deliveryCity || "Standard"} {printOrder.zoneId ? `(${printOrder.zoneId})` : ""}
                </p>
                <p className="text-gray-600">Address: {printOrder.address || "Self Takeaway"}</p>
                {printOrder.notes && (
                  <p className="text-amber-800 font-semibold mt-1">Note: {printOrder.notes}</p>
                )}
              </div>

              {/* Items List */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b font-bold text-gray-500">
                    <th className="py-1">Item</th>
                    <th className="py-1 text-center">Qty/Size</th>
                    <th className="py-1 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {(Array.isArray(printOrder.items) ? printOrder.items : []).map((item, idx) => {
                    const u = item.unit || (item.isSweet ? "kg" : "item");
                    const quantity =
                      item.isSweet || item.isMixBox
                        ? `${item.kg || 1} ${u}${item.qty > 1 ? ` x ${item.qty}` : ""}`
                        : item.isCake && item.pound
                        ? `${item.qty} ${item.qty === 1 ? "cake" : "cakes"} (${item.pound === 0.5 ? "Half" : item.pound} Pound)`
                        : `${item.qty} ${u}`;
                    const lineTotal =
                      item.lineTotal ??
                      (item.isSweet || item.isMixBox
                        ? (item.basePrice * (item.kg || 1) + (item.packingExtra || 0)) * item.qty
                        : item.isCake && item.pound
                        ? (item.basePrice * item.pound) * item.qty
                        : item.basePrice * item.qty);
                    return (
                      <tr key={idx} className="py-1.5">
                        <td className="py-1.5 font-medium">{item.name}</td>
                        <td className="py-1.5 text-center font-bold text-gray-600">{quantity}</td>
                        <td className="py-1.5 text-right font-bold text-gray-800">
                          Rs. {Number(lineTotal).toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              </div>

              {/* Total Calculation */}
              <div className="border-t pt-2 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span>Rs. {Number(printOrder.deliveryFee ?? 200).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-royal-crimson border-t pt-1">
                  <span>Grand Total</span>
                  <span>Rs. {Number(printOrder.totalAmount).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}