"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Sparkles,
  Star,
} from "lucide-react";
import BoutiqueProductCard from "../../components/client/BoutiqueProductCard";
import ProductCardSkeleton from "../../components/client/ProductCardSkeleton";
import { useProducts } from "../../context/ProductsContext";
import { SWEETS_CATALOG } from "../../lib/sweets";
import { BAKERY_CATALOG } from "../../lib/bakery";

/* -------------------------------------------------------------------------- */
/* 3. HERO SLIDER DATA                                                        */
/* -------------------------------------------------------------------------- */
const HERO_SLIDES = [
  {
    eyebrow: "New Season • Home Fragrance & Lifestyle",
    title: "Quiet Luxury for Everyday Sanctuaries",
    subtitle:
      "Hand-poured botanical candles, artisanal reed diffusers, and timeless home accents crafted to transform your space.",
    ctaPrimary: "Shop Now",
    hrefPrimary: "#featured-products",
    ctaSecondary: "Explore Collections",
    hrefSecondary: "#collections-overview",
    image:
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1800&q=85",
  },
  {
    eyebrow: "Signature Collection • Small-Batch Poured",
    title: "Warm Amber, Cedarwood & White Tea",
    subtitle:
      "Clean-burning soy & coconut wax blends infused with pure essential oils for an effortless, lingering aroma.",
    ctaPrimary: "Shop Candles",
    hrefPrimary: "#scented-candles",
    ctaSecondary: "Our Story",
    hrefSecondary: "#brand-story",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1800&q=85",
  },
  {
    eyebrow: "Curated Gifting • Bespoke Presentation",
    title: "Thoughtful Gifts, Beautifully Boxed",
    subtitle:
      "Elevate housewarmings, weddings, and personal rituals with our signature fragrance coffrets and home decor.",
    ctaPrimary: "Shop Gifts",
    hrefPrimary: "#gifts-accessories",
    ctaSecondary: "View Best Sellers",
    hrefSecondary: "#featured-products",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=85",
  },
];

/* -------------------------------------------------------------------------- */
/* 5. OUR 6 PRODUCT CATEGORIES                                                */
/* -------------------------------------------------------------------------- */
const CATEGORY_SHOWCASE = [
  {
    id: "scented-candles",
    title: "Scented Candles",
    subtitle: "Hand-poured botanical soy blends",
    image:
      "https://images.unsplash.com/photo-1608181831718-c9ffd868514e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "home-fragrance",
    title: "Home Fragrance",
    subtitle: "Room mists & linen sprays",
    image:
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "diffusers-oils",
    title: "Diffusers & Essential Oils",
    subtitle: "Continuous botanical scenting",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "personal-fragrance",
    title: "Personal Fragrance",
    subtitle: "Skin mists & fine roll-on oils",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "lifestyle-decor",
    title: "Lifestyle & Home Decor",
    subtitle: "Ceramic vessels & travertine trays",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "gifts-accessories",
    title: "Gifts & Accessories",
    subtitle: "Curated gift sets & wick care",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
  },
];

/* -------------------------------------------------------------------------- */
/* 8. CUSTOMER TESTIMONIALS                                                   */
/* -------------------------------------------------------------------------- */
const TESTIMONIALS = [
  {
    quote:
      "The packaging alone feels like unboxing a Parisian boutique. The scent throw fills our entire living room within minutes without ever feeling overpowering.",
    author: "Ayesha K.",
    location: "Lahore",
    product: "Signature Collection",
  },
  {
    quote:
      "Ordered three gift boxes for a housewarming in Islamabad. Every detail—from the ribbon to the warm neutral vessels—exudes understated elegance.",
    author: "Zainab M.",
    location: "Islamabad",
    product: "Bespoke Gift Coffret",
  },
  {
    quote:
      "Finally a Pakistani home fragrance brand that understands minimalist luxury. My go-to for weekend relaxation and thoughtful client gifting.",
    author: "Hamza R.",
    location: "Karachi",
    product: "Artisan Diffuser Set",
  },
];

/* -------------------------------------------------------------------------- */
/* 9. INSTAGRAM GALLERY                                                       */
/* -------------------------------------------------------------------------- */
const SOCIAL_GALLERY = [
  {
    image:
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=700&q=80",
    caption: "Evening rituals in warm candlelight",
  },
  {
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=80",
    caption: "Neutral corners & calm textures",
  },
  {
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80",
    caption: "Pure botanical essential oil blends",
  },
  {
    image:
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=700&q=80",
    caption: "Fine glass vessels & linen mists",
  },
  {
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=80",
    caption: "Spa-inspired home serenity",
  },
  {
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80",
    caption: "Curated gifting for every occasion",
  },
];

export default function HomePage() {
  const {
    products,
    candlesProducts,
    homeFragranceProducts,
    diffusersProducts,
    personalFragranceProducts,
    lifestyleDecorProducts,
    giftsProducts,
    barfiProducts,
    sweetsProducts,
    bakeryProducts,
    cakesProducts,
    loading,
  } = useProducts();

  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCollectionTab, setActiveCollectionTab] = useState("all");
  const sliderRef = useRef(null);

  // Auto-advance hero slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  // Merge live DB products with static sample catalog fallback so homepage is always populated
  const catalogProducts = useMemo(() => {
    if (products && products.length > 0) return products;
    return [...SWEETS_CATALOG, ...BAKERY_CATALOG];
  }, [products]);

  const featuredProducts = useMemo(() => {
    const combined = [
      ...(candlesProducts || []),
      ...(homeFragranceProducts || []),
      ...(diffusersProducts || []),
      ...(giftsProducts || []),
      ...(barfiProducts || []),
      ...(sweetsProducts || []),
      ...(bakeryProducts || []),
      ...(cakesProducts || []),
    ];
    const source = combined.length > 0 ? combined : catalogProducts;
    const seen = new Set();
    return source
      .filter((item) => {
        if (seen.has(item.id)) return false;
        seen.add(item.id);
        return true;
      })
      .slice(0, 4);
  }, [
    candlesProducts,
    homeFragranceProducts,
    diffusersProducts,
    giftsProducts,
    barfiProducts,
    sweetsProducts,
    bakeryProducts,
    cakesProducts,
    catalogProducts,
  ]);

  // Separate collection slices (using sample backend products until ripples.pk catalog is uploaded)
  const signatureCollection = useMemo(
    () => catalogProducts.slice(0, 4),
    [catalogProducts]
  );

  const seasonalCollection = useMemo(
    () =>
      catalogProducts.length > 4
        ? catalogProducts.slice(4, 8)
        : catalogProducts.slice(0, 4),
    [catalogProducts]
  );

  const filteredTabProducts = useMemo(() => {
    if (activeCollectionTab === "all") return catalogProducts.slice(0, 8);
    if (activeCollectionTab === "candles") {
      return candlesProducts.length > 0
        ? candlesProducts.slice(0, 4)
        : catalogProducts.slice(0, 4);
    }
    if (activeCollectionTab === "diffusers") {
      const diff = [...diffusersProducts, ...homeFragranceProducts];
      return diff.length > 0 ? diff.slice(0, 4) : catalogProducts.slice(2, 6);
    }
    if (activeCollectionTab === "decor") {
      const decor = [...lifestyleDecorProducts, ...giftsProducts, ...personalFragranceProducts];
      return decor.length > 0 ? decor.slice(0, 4) : catalogProducts.slice(4, 8);
    }
    return catalogProducts.slice(0, 4);
  }, [
    activeCollectionTab,
    catalogProducts,
    candlesProducts,
    diffusersProducts,
    homeFragranceProducts,
    lifestyleDecorProducts,
    giftsProducts,
    personalFragranceProducts,
  ]);

  function scrollFeatured(direction) {
    if (!sliderRef.current) return;
    const scrollAmount = sliderRef.current.clientWidth * 0.75;
    sliderRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  }

  return (
    <main className="min-h-screen bg-ripple-ivory text-ripple-espresso">
      {/* ================================================================== */}
      {/* 3. LARGE FULL-WIDTH HERO IMAGE SLIDER                              */}
      {/* ================================================================== */}
      <section
        aria-label="Hero showcase"
        className="relative h-[70vh] min-h-[460px] max-h-[600px] sm:h-[78vh] sm:min-h-[540px] sm:max-h-[820px] w-full overflow-hidden bg-ripple-espresso"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className={`h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />
              {/* Warm Editorial Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/85 via-[#1A1614]/45 to-[#1A1614]/20 sm:bg-gradient-to-r sm:from-[#1A1614]/80 sm:via-[#1A1614]/45 sm:to-transparent" />

              <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end pb-14 sm:items-center sm:pb-0 px-5 sm:px-10 lg:px-12">
                <div className="max-w-2xl space-y-4 sm:space-y-6 text-white">
                  <span className="inline-block border-b border-ripple-bronzeLight/70 pb-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] text-ripple-beige">
                    {slide.eyebrow}
                  </span>

                  <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal leading-[1.15] tracking-normal text-white">
                    {slide.title}
                  </h1>

                  <p className="max-w-xl text-[14px] sm:text-[15px] font-normal leading-[1.7] tracking-[0.025em] text-ripple-cream/90">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
                    <a
                      href={slide.hrefPrimary}
                      className="inline-flex items-center gap-2 rounded-full bg-ripple-ivory px-6 py-3 sm:px-8 sm:py-3.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-ripple-espresso shadow-lg transition-all hover:bg-ripple-beige"
                    >
                      {slide.ctaPrimary}
                      <ArrowRight size={14} />
                    </a>
                    <a
                      href={slide.hrefSecondary}
                      className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-5 py-3 sm:px-7 sm:py-3.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-all hover:bg-white/20"
                    >
                      {slide.ctaSecondary}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Slider Controls */}
        <button
          type="button"
          onClick={() =>
            setActiveSlide(
              (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
            )
          }
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2 hidden sm:flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-sm hover:bg-white hover:text-ripple-espresso transition-all"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          onClick={() =>
            setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
          }
          aria-label="Next slide"
          className="absolute right-4 top-1/2 z-20 -translate-y-1/2 hidden sm:flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-sm hover:bg-white hover:text-ripple-espresso transition-all"
        >
          <ChevronRight size={20} />
        </button>

        {/* Slide Dots */}
        <div className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeSlide
                  ? "w-8 bg-ripple-ivory"
                  : "w-2 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 4. FEATURED PRODUCTS / BEST SELLERS (4 PRODUCTS)                   */}
      {/* ================================================================== */}
      <section
        id="featured-products"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-10">
          <div>
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-ripple-bronze">
              Most Loved Rituals
            </span>
            <h2 className="mt-1.5 sm:mt-2 font-serif text-[28px] sm:text-[42px] font-normal leading-[1.2] tracking-normal text-ripple-espresso">
              Best Sellers &amp; Featured Pieces
            </h2>
          </div>

          <a
            href="#collection-products"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ripple-bronze hover:text-ripple-espresso transition-colors self-start sm:self-auto"
          >
            View All Pieces <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
          {loading && featuredProducts.length === 0
            ? Array.from({ length: 4 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))
            : featuredProducts.map((product, idx) => (
                <BoutiqueProductCard
                  key={product.id || idx}
                  product={product}
                  categoryLabel="Best Seller"
                />
              ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 5A. SHOP BY CATEGORY (6 REQUESTED CATEGORIES)                      */}
      {/* ================================================================== */}
      <section
        id="collections-overview"
        className="bg-ripple-cream border-y border-ripple-beige/70 py-12 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-9 sm:mb-14">
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-ripple-bronze">
              Curated Departments
            </span>
            <h2 className="mt-1.5 sm:mt-2 font-serif text-[28px] sm:text-[42px] font-normal leading-[1.2] tracking-normal text-ripple-espresso">
              Explore Our Collections
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-base font-light text-ripple-charcoal">
              Home fragrance, personal care, and lifestyle accessories thoughtfully composed for serene living.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3">
            {CATEGORY_SHOWCASE.map((cat) => (
              <a
                key={cat.id}
                id={cat.id}
                href="#collection-products"
                className="group relative aspect-[3/4] sm:aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl bg-ripple-beige shadow-royal"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/85 via-[#1A1614]/25 to-transparent" />
                <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-6 sm:bottom-6 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-ripple-beige">
                      {cat.subtitle}
                    </p>
                    <h3 className="mt-0.5 sm:mt-1 font-serif text-lg sm:text-2xl font-medium leading-tight">
                      {cat.title}
                    </h3>
                  </div>
                  <span className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight size={15} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 5B. SEPARATE PRODUCT COLLECTION SECTIONS WITH PRODUCT CARDS        */}
      {/* ================================================================== */}
      <section
        id="collection-products"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7 sm:mb-10 border-b border-ripple-beige pb-5 sm:pb-6">
          <div>
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-ripple-bronze">
              The Atelier Edit
            </span>
            <h2 className="mt-1.5 sm:mt-2 font-serif text-[28px] sm:text-[42px] font-normal leading-[1.2] tracking-normal text-ripple-espresso">
              Signature Fragrance &amp; Lifestyle
            </h2>
          </div>

          {/* Interactive Collection Filter Tabs (Scrollable on Mobile) */}
          <div className="hide-scrollbar flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 pb-1">
            {[
              { id: "all", label: "All Pieces" },
              { id: "candles", label: "Scented Candles" },
              { id: "diffusers", label: "Diffusers & Oils" },
              { id: "decor", label: "Home & Gifts" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCollectionTab(tab.id)}
                className={`shrink-0 rounded-full px-4 sm:px-5 py-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] transition-all ${
                  activeCollectionTab === tab.id
                    ? "bg-ripple-espresso text-white"
                    : "border border-ripple-beige bg-white text-ripple-charcoal hover:border-ripple-bronze"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
          {filteredTabProducts.map((product, idx) => (
            <BoutiqueProductCard
              key={`${product.id}-${idx}`}
              product={product}
              categoryLabel="Signature Edit"
            />
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 6. LARGE PROMOTIONAL BANNERS (NEW ARRIVALS & SPECIAL COLLECTIONS)  */}
      {/* ================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8 space-y-8">
        {/* Full-Width New Arrivals Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-ripple-espresso text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 space-y-5">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-ripple-bronzeLight">
                <Sparkles size={14} />
                New Arrivals • Limited Edition
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight">
                The Botanical Sanctuary Collection
              </h2>
              <p className="text-sm sm:text-base font-light leading-relaxed text-ripple-beige/90 max-w-lg">
                Inspired by quiet mornings and sunlit courtyards—featuring fig leaf, smoked vetiver, neroli blossom, and hand-thrown stoneware vessels.
              </p>
              <div className="pt-2">
                <a
                  href="#featured-products"
                  className="inline-flex items-center gap-2.5 rounded-full bg-ripple-ivory px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ripple-espresso hover:bg-ripple-beige transition-colors"
                >
                  Discover New Arrivals
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 h-72 sm:h-96 lg:h-[460px]">
              <img
                src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=85"
                alt="The Botanical Sanctuary Collection"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Dual Promotional Banners */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="group relative h-80 sm:h-96 overflow-hidden rounded-3xl bg-ripple-beige">
            <img
              src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=80"
              alt="Bespoke Gift Coffrets"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/80 via-[#1A1614]/30 to-transparent" />
            <div className="absolute inset-x-8 bottom-8 text-white space-y-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ripple-beige">
                Curated Gifting
              </span>
              <h3 className="font-serif text-3xl font-normal">
                Bespoke Gift Coffrets
              </h3>
              <p className="text-xs sm:text-sm font-light text-ripple-cream/85 max-w-sm">
                Hand-wrapped keepsake boxes for weddings, Eid, and corporate appreciation.
              </p>
              <a
                href="#gifts-accessories"
                className="inline-flex items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-[0.18em] text-white border-b border-white/60 pb-1 hover:text-ripple-beige"
              >
                Shop Gifts <ArrowRight size={13} />
              </a>
            </div>
          </div>

          <div className="group relative h-80 sm:h-96 overflow-hidden rounded-3xl bg-ripple-beige">
            <img
              src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=80"
              alt="Pure Essential Oils & Diffusers"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/80 via-[#1A1614]/30 to-transparent" />
            <div className="absolute inset-x-8 bottom-8 text-white space-y-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ripple-beige">
                Aromatherapy
              </span>
              <h3 className="font-serif text-3xl font-normal">
                Pure Essential Oils &amp; Diffusers
              </h3>
              <p className="text-xs sm:text-sm font-light text-ripple-cream/85 max-w-sm">
                Botanical extracts and reed diffusers crafted for continuous ambient calm.
              </p>
              <a
                href="#diffusers-oils"
                className="inline-flex items-center gap-2 pt-2 text-xs font-semibold uppercase tracking-[0.18em] text-white border-b border-white/60 pb-1 hover:text-ripple-beige"
              >
                Explore Diffusers <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Product Collection Row */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-24 lg:px-8">
        <div className="flex items-end justify-between mb-7 sm:mb-10">
          <div>
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-ripple-bronze">
              Home &amp; Personal Care
            </span>
            <h2 className="mt-1.5 sm:mt-2 font-serif text-[28px] sm:text-[42px] font-normal leading-[1.2] tracking-normal text-ripple-espresso">
              Artisanal Favorites
            </h2>
          </div>
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ripple-bronze hover:text-ripple-espresso transition-colors"
          >
            Bespoke Orders <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
          {seasonalCollection.map((product, idx) => (
            <BoutiqueProductCard
              key={`seasonal-${product.id}-${idx}`}
              product={product}
              categoryLabel="Artisanal Edit"
            />
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 7. BRAND STORY / ABOUT US SECTION                                  */}
      {/* ================================================================== */}
      <section
        id="brand-story"
        className="bg-ripple-cream border-y border-ripple-beige/70 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl aspect-[4/5] max-h-[560px] w-full shadow-royal">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85"
                  alt="ripples.pk Brand Story"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6 lg:pl-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-ripple-bronze">
                Our Philosophy
              </span>
              <h2 className="font-serif text-[28px] sm:text-[42px] font-normal leading-[1.2] tracking-normal text-ripple-espresso">
                Crafted to Slow Down Time
              </h2>
              <p className="text-base font-light leading-relaxed text-ripple-charcoal">
                At <strong className="font-medium text-ripple-espresso">ripples.pk</strong>, we believe fragrance is the quietest yet most memorable architecture of a home. Every candle, room mist, and lifestyle object is thoughtfully composed in small batches using clean botanical waxes, phthalate-free perfume oils, and tactile natural vessels.
              </p>
              <p className="text-sm font-light leading-relaxed text-ripple-taupe">
                Rooted in mindful craftsmanship, our collections are designed to turn fleeting everyday moments—a morning coffee, an evening unwind, a warm gathering—into lasting sensory rituals.
              </p>

              <div className="grid grid-cols-3 gap-4 border-t border-ripple-beige pt-6">
                <div>
                  <p className="font-serif text-2xl font-medium text-ripple-espresso">
                    100%
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-ripple-taupe">
                    Clean Soy &amp; Botanicals
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-medium text-ripple-espresso">
                    Small Batch
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-ripple-taupe">
                    Hand-Poured Craft
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-medium text-ripple-espresso">
                    Nationwide
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-ripple-taupe">
                    Boutique Delivery
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 8. CUSTOMER REVIEWS AND TESTIMONIALS                               */}
      {/* ================================================================== */}
      <section
        id="testimonials"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-2xl text-center mb-9 sm:mb-14">
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-ripple-bronze">
            Kind Words
          </span>
          <h2 className="mt-1.5 sm:mt-2 font-serif text-[28px] sm:text-[42px] font-normal leading-[1.2] tracking-normal text-ripple-espresso">
            Loved Across Homes in Pakistan
          </h2>
        </div>

        <div className="hide-scrollbar flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="min-w-[82vw] sm:min-w-[340px] md:min-w-0 snap-start flex flex-col justify-between rounded-2xl border border-ripple-beige bg-white p-6 sm:p-8 shadow-royal"
            >
              <div>
                <div className="flex items-center gap-1 text-ripple-bronze mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="font-serif text-base sm:text-lg font-normal leading-[1.6] tracking-normal text-ripple-espresso">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-6 border-t border-ripple-cream pt-4 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-ripple-espresso">
                    {item.author}
                  </span>
                  <span className="text-ripple-taupe"> • {item.location}</span>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-ripple-bronze">
                  {item.product}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 9. INSTAGRAM / SOCIAL MEDIA GALLERY                                */}
      {/* ================================================================== */}
      <section
        id="social-gallery"
        className="bg-ripple-cream border-t border-ripple-beige/70 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-ripple-bronze">
                In Your Space
              </span>
              <h2 className="mt-2 font-serif text-[28px] sm:text-[42px] font-normal leading-[1.2] tracking-normal text-ripple-espresso">
                Follow @ripples.pk
              </h2>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ripple-espresso hover:text-ripple-bronze transition-colors"
            >
              <Instagram size={15} />
              Join Us on Instagram
            </a>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:grid-cols-6">
            {SOCIAL_GALLERY.map((post, idx) => (
              <a
                key={idx}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl bg-ripple-beige"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-ripple-espresso/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Instagram size={22} className="text-white" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
