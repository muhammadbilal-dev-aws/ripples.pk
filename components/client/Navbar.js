"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useStoreSettings } from "../../context/StoreSettingsContext";
import CartDrawer from "./CartDrawer";
import ProductSearchModal from "./ProductSearchModal";

const desktopNavLinks = [
  { name: "Home", href: "/" },
  { name: "Shop All", href: "/#featured-products" },
  { name: "Scented Candles", href: "/#scented-candles" },
  { name: "Floral Candles", href: "/#collection-products" },
  { name: "Car Aromatherapy", href: "/#diffusers-oils" },
  { name: "Reed Diffusers", href: "/#home-fragrance" },
  { name: "Gift Sets", href: "/#gifts-accessories" },
  { name: "About Us", href: "/#brand-story" },
  { name: "Contact Us", href: "/contact" },
];

const mobileNavLinks = desktopNavLinks;

export default function Navbar() {
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const touchStartX = useRef(null);
  const { cart } = useCart();
  const { settings } = useStoreSettings();

  const totalItems = cart.reduce(
    (total, item) =>
      total + (item.isSweet && !item.isMixBox ? (item.kg || 1) * item.qty : item.qty),
    0
  );

  function openDrawer() {
    setDrawerMounted(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setDrawerVisible(true);
      });
    });
  }

  function closeDrawer() {
    setDrawerVisible(false);
    setTimeout(() => {
      setDrawerMounted(false);
    }, 280);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerMounted) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [drawerMounted]);

  function handleTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e) {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX < -60) {
      closeDrawer();
    }
    touchStartX.current = null;
  }

  return (
    <>
      {/* 1. SLIM ANNOUNCEMENT BAR */}
      <div className="bg-ripple-espresso text-ripple-cream px-3 sm:px-4 py-2 text-[10px] sm:text-[11px] tracking-[0.16em] uppercase">
        <div className="mx-auto flex max-w-7xl items-center justify-center">
          <p className="text-center font-normal tracking-[0.14em] sm:tracking-[0.2em] text-ripple-cream/95 truncate">
            {settings?.announcement ||
              "Complimentary Delivery on Orders Above Rs. 5,000"}
          </p>
        </div>
      </div>

      {/* 2. STICKY LUXURY BOUTIQUE HEADER */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? "bg-ripple-ivory/95 backdrop-blur-md border-ripple-beige shadow-royal"
            : "bg-ripple-ivory border-ripple-beige/70"
        }`}
      >
        {/* Top Row: Left (Hamburger / Search) | Center (Logo) | Right (Icons) */}
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 h-[76px] lg:h-24 items-center">
            {/* Left */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={openDrawer}
                className="lg:hidden inline-flex items-center justify-center p-2 -ml-2 text-ripple-espresso hover:text-ripple-bronze transition-colors"
                aria-label="Open navigation menu"
                aria-expanded={drawerVisible}
                aria-controls="mobile-nav-drawer"
              >
                <Menu size={22} strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="hidden lg:inline-flex items-center gap-2.5 py-2 text-ripple-espresso/80 hover:text-ripple-espresso transition-colors"
                aria-label="Search products"
              >
                <Search size={17} strokeWidth={1.5} />
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em]">
                  Search
                </span>
              </button>
            </div>

            {/* Center: Perfectly Centered Logo */}
            <Link
              href="/"
              className="flex flex-col items-center justify-center justify-self-center shrink-0 group"
              aria-label="Home"
            >
              <img
                src={settings?.logoUrl || "/images/rippleslogo.png"}
                alt="ripples.pk"
                className="h-12 sm:h-14 lg:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="mt-0.5 font-serif text-[10px] tracking-[0.34em] uppercase text-ripple-bronze">
                ripples.pk
              </span>
            </Link>

            {/* Right: Utility Icons */}
            <div className="flex items-center justify-end gap-1 sm:gap-3">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="lg:hidden p-2 text-ripple-espresso hover:text-ripple-bronze transition-colors"
                aria-label="Search products"
                title="Search"
              >
                <Search size={19} strokeWidth={1.5} />
              </button>

              <Link
                href="/login"
                className="p-2 text-ripple-espresso hover:text-ripple-bronze transition-colors"
                aria-label="Account"
                title="Account"
              >
                <User size={19} strokeWidth={1.5} />
              </Link>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex items-center gap-2 p-2 -mr-1 sm:mr-0 text-ripple-espresso hover:text-ripple-bronze transition-colors"
                aria-label="Shopping bag"
                title="Shopping Bag"
              >
                <ShoppingBag size={19} strokeWidth={1.5} />
                {totalItems > 0 && (
                  <span className="absolute top-0.5 right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-ripple-espresso px-1 text-[10px] font-medium text-white">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Centered Navigation Bar */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:block border-t border-ripple-beige/60 bg-ripple-ivory/80"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-5 xl:gap-7 px-6 py-3">
            {desktopNavLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="nav-menu-link whitespace-nowrap"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* 3. FULL-HEIGHT LEFT SLIDE-OUT MOBILE NAVIGATION DRAWER */}
      {drawerMounted && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          {/* Subtle Dark Overlay */}
          <div
            onClick={closeDrawer}
            className={`fixed inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
              drawerVisible ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Slide-Out Drawer Panel */}
          <aside
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`relative z-10 flex h-full w-[82vw] max-w-[340px] flex-col justify-between bg-ripple-ivory shadow-2xl transition-transform duration-300 ease-out ${
              drawerVisible ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-ripple-beige/80 px-6 py-4">
              <Link
                href="/"
                onClick={closeDrawer}
                className="flex items-center gap-2.5"
              >
                <img
                  src={settings?.logoUrl || "/images/rippleslogo.png"}
                  alt="ripples.pk"
                  className="h-11 w-auto object-contain"
                />
                <span className="font-serif text-sm tracking-[0.22em] uppercase text-ripple-espresso">
                  ripples.pk
                </span>
              </Link>

              <button
                type="button"
                onClick={closeDrawer}
                className="p-2 -mr-2 text-ripple-espresso hover:text-ripple-bronze transition-colors"
                aria-label="Close navigation menu"
              >
                <X size={21} strokeWidth={1.5} />
              </button>
            </div>

            {/* Editorial Navigation Links */}
            <nav
              aria-label="Mobile navigation"
              className="flex-1 overflow-y-auto px-6 py-4"
            >
              <ul className="divide-y divide-ripple-beige/55">
                {mobileNavLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={closeDrawer}
                      className="nav-menu-link flex items-center justify-between py-3.5"
                    >
                      <span>{link.name}</span>
                      <ChevronRight
                        size={15}
                        strokeWidth={1.4}
                        className="text-ripple-taupe"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Drawer Footer Utility */}
            <div className="border-t border-ripple-beige/80 bg-ripple-cream/60 px-6 py-4">
              <Link
                href="/login"
                onClick={closeDrawer}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ripple-espresso py-3 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-white hover:bg-ripple-bronze transition-colors"
              >
                <User size={14} strokeWidth={1.5} />
                My Account
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Search & Cart Modals */}
      <ProductSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
