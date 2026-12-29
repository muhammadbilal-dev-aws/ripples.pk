"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useStoreSettings } from "../../context/StoreSettingsContext";

const shopCategories = [
  { label: "Scented Candles", href: "/#scented-candles" },
  { label: "Home Fragrance", href: "/#home-fragrance" },
  { label: "Diffusers & Essential Oils", href: "/#diffusers-oils" },
  { label: "Personal Fragrance", href: "/#personal-fragrance" },
  { label: "Lifestyle & Home Decor", href: "/#lifestyle-decor" },
  { label: "Gifts & Accessories", href: "/#gifts-accessories" },
];

const quickLinks = [
  { label: "Our Story", href: "/#brand-story" },
  { label: "Best Sellers", href: "/#featured-products" },
  { label: "Customer Reviews", href: "/#testimonials" },
  { label: "Social Gallery", href: "/#social-gallery" },
  { label: "Contact Us", href: "/contact" },
  { label: "Account / Admin", href: "/login" },
];

const socialLinks = [
  ["Instagram", "instagramUrl", "fa-instagram"],
  ["Facebook", "facebookUrl", "fa-facebook-f"],
  ["TikTok", "tiktokUrl", "fa-tiktok"],
];

export default function Footer() {
  const { settings } = useStoreSettings();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="bg-ripple-espresso text-ripple-cream/85 border-t border-ripple-bronze/30">
      {/* 10. NEWSLETTER SUBSCRIPTION BAND */}
      <div className="border-b border-white/10 bg-[#1B1816]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="text-center lg:text-left max-w-xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-ripple-bronzeLight">
                Join The Private List
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-white">
                Notes of Calm, Delivered to Your Inbox
              </h2>
              <p className="mt-2 text-sm text-ripple-taupe font-light">
                Receive early access to seasonal scent launches, limited-edition candle collections, and private boutique invitations.
              </p>
            </div>

            <div className="w-full max-w-md">
              {subscribed ? (
                <div className="flex items-center justify-center lg:justify-start gap-3 rounded-full border border-ripple-bronze/50 bg-white/5 px-6 py-4 text-sm text-ripple-beige">
                  <CheckCircle2 size={18} className="text-ripple-bronzeLight shrink-0" />
                  <span>Thank you for subscribing to ripples.pk.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-sm text-white placeholder:text-ripple-taupe focus:border-ripple-bronzeLight focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-ripple-bronze px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-ripple-bronzeLight transition-colors shrink-0"
                  >
                    Subscribe
                    <ArrowRight size={14} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* COMPREHENSIVE FOOTER COLUMNS */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={settings?.logoUrl || "/images/rippleslogo.png"}
                alt="ripples.pk"
                className="h-14 w-auto object-contain brightness-110"
              />
              <div>
                <span className="block font-serif text-2xl tracking-wider text-white">
                  ripples.pk
                </span>
                <span className="block text-[10px] uppercase tracking-[0.25em] text-ripple-bronzeLight">
                  Home Fragrance &amp; Lifestyle
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-ripple-taupe font-light">
              Curated home fragrances, hand-poured botanical candles, artisan diffusers, and refined lifestyle accessories designed to bring quiet luxury into everyday living.
            </p>

            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map(([name, key, icon]) => (
                <a
                  key={name}
                  href={settings?.[key] || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:border-ripple-bronzeLight hover:bg-ripple-bronze hover:text-white transition-all"
                >
                  <i className={`fa-brands ${icon} text-sm`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-medium text-white tracking-wide mb-4 pb-2 border-b border-white/10">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm font-light text-ripple-taupe">
              {shopCategories.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-ripple-beige transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-white tracking-wide mb-4 pb-2 border-b border-white/10">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm font-light text-ripple-taupe">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-ripple-beige transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Boutique Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-medium text-white tracking-wide mb-4 pb-2 border-b border-white/10">
              Boutique &amp; Concierge
            </h3>
            <ul className="space-y-3.5 text-sm font-light text-ripple-taupe">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-ripple-bronzeLight shrink-0 mt-0.5" />
                <span>
                  {settings?.address ||
                    "Gulberg III, Lahore, Pakistan"}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-ripple-bronzeLight shrink-0" />
                <a
                  href={`tel:${(settings?.phone || "+923001234567").replace(/[^\d+]/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {settings?.phone || "+92 300 1234567"}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-ripple-bronzeLight shrink-0" />
                <a
                  href={`mailto:${settings?.email || "concierge@ripples.pk"}`}
                  className="hover:text-white transition-colors"
                >
                  {settings?.email || "concierge@ripples.pk"}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock3 size={16} className="text-ripple-bronzeLight shrink-0" />
                <span>{settings?.openingHours || "Mon – Sun: 10:00 AM – 10:00 PM"}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ripple-taupe sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} ripples.pk — Home Fragrance &amp; Lifestyle Boutique. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Shipping &amp; Returns
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
