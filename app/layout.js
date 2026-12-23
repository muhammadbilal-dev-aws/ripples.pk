"use client";
import "./globals.css";
import { CartProvider } from "../context/CartContext";
import { DeliveryLocationProvider } from "../context/DeliveryLocationContext";
import { ProductsProvider } from "../context/ProductsContext";
import Navbar from "../components/client/Navbar";
import Footer from "../components/client/Footer";
import { useEffect } from "react";
import { StoreSettingsProvider, useStoreSettings } from "../context/StoreSettingsContext";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";

const PromotionalCampaignManager = dynamic(
  () => import("../components/client/PromotionalCampaignManager"),
  { ssr: false }
);

function FaviconManager() {
  const { settings } = useStoreSettings();
  const faviconUrl = settings?.faviconUrl || "/favicon.ico";

  useEffect(() => {
    if (typeof document === "undefined" || !faviconUrl) return;
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = faviconUrl;
  }, [faviconUrl]);

  return null;
}

export default function RootLayout({ children }) {
  const pathname = usePathname();

  // URL check karne ke liye taake admin pages par Navbar/Footer na dikhayein
  const isAdminPage =
    pathname.startsWith("/admin") || pathname.startsWith("/login");

  return (
    <html lang="en">
      <head>
        <title>ripples.pk — Home Fragrance &amp; Lifestyle Boutique</title>
        <meta
          name="description"
          content="Discover luxury scented candles, home fragrances, diffusers, essential oils, personal fragrance, and curated lifestyle decor at ripples.pk."
        />
        {/* Font Awesome CDN */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased font-sans bg-ripple-ivory text-ripple-espresso">
        <StoreSettingsProvider>
          <FaviconManager />
          <DeliveryLocationProvider>
            <ProductsProvider>
              <CartProvider>
                {!isAdminPage && <PromotionalCampaignManager />}
                {!isAdminPage && <Navbar />}
                {children}
                {!isAdminPage && <Footer />}
              </CartProvider>
            </ProductsProvider>
          </DeliveryLocationProvider>
        </StoreSettingsProvider>
      </body>
    </html>
  );
}
