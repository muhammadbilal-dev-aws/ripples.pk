"use client";

import { useCallback, useEffect, useState } from "react";
import { Clock3, RefreshCw, ShoppingBag, WalletCards } from "lucide-react";

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    setError("");
    try {
      const response = await fetch("/api/orders", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok || !Array.isArray(data)) {
        throw new Error(data.error || "Unable to load dashboard statistics");
      }
      setOrders(data);
    } catch (fetchError) {
      setError(fetchError.message || "Unable to load dashboard statistics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const pendingCount = orders.filter((order) => order.status === "Pending").length;
  const preparingCount = orders.filter((order) => order.status === "Preparing").length;
  const totalRevenue = orders.reduce(
    (total, order) => total + Number(order.totalAmount || 0),
    0,
  );

  const cards = [
    {
      name: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "bg-blue-500",
    },
    {
      name: "Pending / Preparing",
      value: pendingCount + preparingCount,
      icon: Clock3,
      color: "bg-amber-500",
    },
    {
      name: "Recorded Revenue",
      value: `Rs. ${totalRevenue.toLocaleString()}`,
      icon: WalletCards,
      color: "bg-emerald-600",
    },
  ];

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-royal-darkRed">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Store activity from saved customer orders.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchOrders}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-royal-gold"
        >
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && (
        <p role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {cards.map(({ name, value, icon: Icon, color }) => (
          <article
            key={name}
            className="flex items-center gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
          >
            <span className={`${color} rounded-xl p-3.5 text-white shadow-sm`}>
              <Icon size={22} />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-wider text-gray-400">
                {name}
              </span>
              <span className="mt-1 block text-2xl font-bold text-royal-charcoal">
                {loading ? "—" : value}
              </span>
            </span>
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-royal-crimson/20 bg-royal-crimson/5 p-6 sm:p-8">
        <h2 className="font-serif text-xl font-bold text-royal-darkRed">
          Welcome to the admin dashboard
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Manage the live product catalog, combo offers, store contact settings,
          delivery fee, and customer order statuses from the sidebar.
        </p>
      </div>
    </div>
  );
}