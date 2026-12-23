"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Cookie,
  ShoppingCart,
  CheckCircle2,
  LogOut,
  Settings,
  MapPin,
  Flame,
  Megaphone,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { useStoreSettings } from "../../context/StoreSettingsContext";

export default function AdminSidebar({ isOpen = false, onClose = () => {} }) {
  const pathname = usePathname();
  const { settings } = useStoreSettings();

  useEffect(() => {
    onClose();
  }, [pathname]);

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/admin" },
    {
      name: "Manage Products",
      icon: <Cookie size={20} />,
      path: "/admin/products",
    },
    {
      name: "Manage Fast Food",
      icon: <Flame size={20} />,
      path: "/admin/fastfood",
    },
    {
      name: "Pricing Zones",
      icon: <MapPin size={20} />,
      path: "/admin/zones",
    },
    {
      name: "Promotional Campaigns",
      section: "Marketing & Promotions",
      icon: <Megaphone size={20} />,
      path: "/admin/campaigns",
      badge: "New",
    },
    {
      name: "Active Orders",
      icon: <ShoppingCart size={20} />,
      path: "/admin/orders",
      badge: "Pending",
    },
    {
      name: "Delivered / Archive",
      icon: <CheckCircle2 size={20} />,
      path: "/admin/orders?tab=completed",
    },
    { name: "Settings", icon: <Settings size={20} />, path: "/admin/settings" },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#1F1A18] text-white p-6 flex flex-col shadow-2xl overflow-y-auto transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 lg:min-h-screen lg:shrink-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 text-center relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="lg:hidden absolute -top-1 -right-1 rounded-lg p-1.5 text-gray-400 hover:bg-white/10 hover:text-white transition"
          >
            <X size={20} />
          </button>
          <img
            src={settings?.logoUrl || "/images/Logo-02.png"}
            className="h-12 sm:h-14 mx-auto brightness-0 invert"
            alt="Logo"
          />
          <p className="text-[10px] text-royal-gold font-bold uppercase tracking-widest mt-3">
            Control Panel
          </p>
        </div>

        <nav className="flex-1 space-y-1.5">
          {menuItems.map((item) => {
            const basePath = item.path.split("?")[0];
            return (
              <div key={item.path}>
                {item.section && (
                  <p className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-royal-gold/80">
                    {item.section}
                  </p>
                )}
                <Link
                  href={item.path}
                  onClick={onClose}
                  className={`flex items-center justify-between p-3.5 rounded-xl transition-all ${
                    pathname === basePath && !item.path.includes("?")
                      ? "bg-royal-crimson text-white shadow-lg"
                      : "hover:bg-white/5 text-gray-400"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.icon}
                    <span className="text-sm font-medium truncate">{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 text-[10px] font-bold shrink-0">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        <button
          onClick={() => signOut()}
          className="mt-6 flex items-center gap-3 p-4 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all font-bold text-sm"
        >
          <LogOut size={18} /> Logout
        </button>
      </aside>
    </>
  );
}
