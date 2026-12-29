export const DEFAULT_SPECIALTIES = [
  {
    id: "sweets",
    title: "Royal Sweets & Barfi",
    description: "Eminabadi Barfi, Kaju Katli, Gulab Jamun, and Sohan Halwa.",
    detail:
      "Prepared with pure condensed milk, saffron, and desi ghee. Recipes that have delighted families for generations.",
    badge: "Main Specialty",
    count: "25+ varieties",
    href: "/sweets",
    image:
      "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=900&q=85",
    button: "View Sweets Menu",
    featured: true,
  },
  {
    id: "bakery",
    title: "Artisanal Bakery",
    description: "Cakes, puff pastries, crispy biscuits, and artisan breads.",
    detail:
      "Fresh from our ovens each morning, from traditional tea rusks to celebration cakes.",
    badge: "Freshly baked daily",
    count: "40+ items",
    href: "/bakery",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
    button: "View Bakery Menu",
    featured: false,
  },
  {
    id: "fastfood",
    title: "Gourmet Fast Food",
    description: "Crispy burgers, loaded fries, shawarma, and pizzas.",
    detail:
      "Crispy batter, premium meats, homemade sauces, and cheesy creations made to order.",
    badge: "Hot & sizzling",
    count: "30+ items",
    href: "/fastfood",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85",
    button: "View Fast Food",
    featured: false,
  },
];

export const DEFAULT_FASTFOOD_CONFIG = {
  hero: {
    breadcrumb: "Royal Fast Food Delights",
    badge: "Crispy Batter, Gourmet Sauces & Flame Grilled",
    title: "Royal Sizzle & Fast Food Delights",
    subtitle: "Fresh, Piping Hot & Crafted with 100% Halal Ingredients",
    description:
      "From crispy buttermilk Zingers and charcoal-smoked Malai Boti rolls to loaded fries and cheesy pizzas, discover fast food made to royal perfection.",
    hotlineButtonText: "WhatsApp Order Hotline",
    bgImage: "",
  },
  comboCrafter: {
    badge: "Gourmet Value Deals",
    heading: "Royal Combo Meal Crafter",
    description:
      "Pair a signature burger or roll with a crispy side and cold drink.",
    step1Title: "1. Select Deal / Combo",
    step2Title: "2. Select crispy side",
    step3Title: "3. Select cold beverage",
    step4Title: "4. Kitchen prep instructions",
    deals: [
      {
        id: "deal-zinger-feast",
        name: "Zinger Burger Feast Deal",
        description: "1x Signature Zinger Burger + 1x Crispy Chicken Piece",
        basePrice: 650,
        badge: "Most Popular",
        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "deal-double-crunch",
        name: "Double Crunch Duo Deal",
        description: "2x Classic Crispy Chicken Burgers + Signature Garlic Dip",
        basePrice: 850,
        badge: "Chef Choice",
        image:
          "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "deal-malai-boti-roll",
        name: "Smoky Malai Boti Roll Deal",
        description: "1x Jumbo Charcoal Malai Boti Paratha Roll + Mint Chutney",
        basePrice: 520,
        badge: "Desi Gourmet",
        image:
          "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "deal-royal-beef-tower",
        name: "Royal Beef Tower Deal",
        description: "1x Double Smash Beef Patty Burger + Caramelized Onions",
        basePrice: 790,
        badge: "Premium Beef",
        image:
          "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "deal-family-fiesta",
        name: "Royal Family Fiesta Deal",
        description: "2x Zinger Burgers + 4x Crispy Nuggets + Large Loaded Dip",
        basePrice: 1250,
        badge: "Family Saver",
        image:
          "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=800&q=80",
      },
    ],
    sides: [
      {
        id: "side-1",
        name: "Regular Salted Fries",
        price: 120,
        detail: "Crispy crinkle cuts",
      },
      {
        id: "side-2",
        name: "Cheesy Loaded Fries",
        price: 270,
        detail: "Cheddar & ranch drizzle",
      },
      {
        id: "side-3",
        name: "4 Pcs Crispy Wings",
        price: 300,
        detail: "Hot buffalo glaze dip",
      },
      {
        id: "side-4",
        name: "6 Pcs Crispy Nuggets",
        price: 280,
        detail: "Golden tender bites",
      },
    ],
    drinks: [
      { id: "drink-1", name: "Pepsi Can 345ml", price: 100 },
      { id: "drink-2", name: "7Up Can 345ml", price: 100 },
      { id: "drink-3", name: "Mirinda Can 345ml", price: 100 },
      { id: "drink-4", name: "Mint Margarita Lemonade", price: 180 },
      { id: "drink-5", name: "Mineral Water 500ml", price: 70 },
    ],
  },
  trustIndicators: [
    {
      title: "100% Halal Chicken",
      detail: "Fresh breast & thigh cuts",
      iconType: "beef",
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Pure Cooking Oil",
      detail: "Fresh, crisp, and golden",
      iconType: "droplet",
      color: "bg-royal-crimson/10 text-royal-crimson",
    },
    {
      title: "35-Minute Delivery",
      detail: "Insulated thermal boxes",
      iconType: "truck",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Secret House Sauces",
      detail: "Homemade spicy & garlic mayo",
      iconType: "shield",
      color: "bg-royal-gold/15 text-royal-goldDark",
    },
  ],
};

export const DEFAULT_STORE_SETTINGS = {
  id: 1,
  storeName: "ripples.pk",
  phone: "+92 300 1234567",
  secondaryPhone: "+92 321 7654321",
  whatsappNumber: "923001234567",
  email: "concierge@ripples.pk",
  address: "Gulberg III, Lahore, Pakistan",
  openingHours: "Mon - Sun: 10:00 AM - 10:00 PM",
  facebookUrl: "https://facebook.com",
  instagramUrl: "https://instagram.com",
  tiktokUrl: "https://tiktok.com",
  deliveryFee: 250,
  announcement: "Complimentary Delivery on Orders Above Rs. 5,000",
  heroBadge: "New Season • Home Fragrance & Lifestyle",
  heroTitle: "Quiet Luxury for Everyday Sanctuaries",
  heroSubtitle: "Hand-poured botanical candles, artisanal reed diffusers, and timeless home accents.",
  heroDescription:
    "Clean-burning soy & coconut wax blends infused with pure essential oils for an effortless, lingering aroma.",
  heroBadge1: "100% Soy & Botanicals",
  heroBadge2: "Small-Batch Poured",
  heroBadge3: "Nationwide Delivery",
  heroProductId: null,
  specialties: DEFAULT_SPECIALTIES,
  logoUrl: "/images/rippleslogo.png",
  faviconUrl: "/favicon.ico",
  adminPassword: null,
  fastfoodConfig: DEFAULT_FASTFOOD_CONFIG,
  prideBgImage: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=1400&q=85",
  prideBadge: "Heritage in every crumb",
  prideTitle: "Welcome to Eminabadi Sweets & Bakers",
  prideDescription:
    "Where every sweet and bakery item is crafted to spread celebration and happiness. We take pride in carrying forward the timeless culinary heritage of Eminabad.",
  prideButtonText: "Taste the legacy",
  prideSubtext: "Made with 100% buffalo khoya",
  prideRibbonHeading: "Our Pride, Your Delight",
  trustStats: [
    { value: "100%", label: "Pure Desi Ghee", detail: "Zero vegetable fats" },
    { value: "50+", label: "Years of Tradition", detail: "Generations of master Halwais" },
    { value: "25k+", label: "Happy Customers", detail: "Across major cities" },
    { value: "Fresh", label: "Daily Production", detail: "Vacuum seal available" },
  ],

  // Barfi Page Hero
  barfiHeroBadge: "Our Flagship Culinary Pride · Reg# 598092",
  barfiHeroTitle: "The Eminabadi Barfi",
  barfiHeroSubtitle: "Pure Condensed Buffalo Khoya, Simmered in 100% Desi Ghee.",
  barfiHeroDescription: "For generations, the authentic recipe of Eminabadi Barfi has stood unmatched. Slow-cooked in traditional pans with handpicked pistachios and cardamom.",
  barfiHeroImage: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=900&q=85",
  barfiHeroBgImage: "",
  barfiSecretBadge: "Artisanal Process",
  barfiSecretTitle: "Our Secret to the Royal Taste",

  // Sweets Page Hero
  sweetsHeroBadge: "100% Desi Ghee & Buffalo Khoya",
  sweetsHeroTitle: "Shahi Sweets Collection",
  sweetsHeroSubtitle: "Handcrafted every morning with time-tested recipes and the finest ingredients.",
  sweetsHeroBgImage: "",

  // Bakery Page Hero
  bakeryHeroBadge: "Heritage Oven & Daily Morning Bake",
  bakeryHeroTitle: "Artisanal Bakery & Royal Confectionery",
  bakeryHeroSubtitle: "Freshly Baked with Pure Butter & Desi Ghee",
  bakeryHeroDescription: "From fragrant Nan Khatai baked with cardamom and almonds to rich Belgian chocolate celebration cakes, our bakers bring fresh golden delights from the oven every morning.",
  bakeryHeroBgImage: "",

  // Cake & Pastry Page Hero
  cakesHeroBadge: "Freshly Baked & Handcrafted Celebration Delights",
  cakesHeroTitle: "Royal Cakes & Fresh Pastries",
  cakesHeroSubtitle: "From rich Belgian dark chocolate cakes to melt-in-mouth cream pastries, freshly baked daily.",
  cakesHeroBgImage: "",

  // Collection Page Banners
  shopHeroBgImage: "",
  candlesHeroBgImage: "",
  floralHeroBgImage: "",
  carHeroBgImage: "",
  diffusersHeroBgImage: "",
  giftsHeroBgImage: "",

  // Fast Food Page Hero
  fastfoodHeroBgImage: "",

  // Contact Page Hero
  contactHeroBadge: "Helpline & Shadi Orders",
  contactHeroTitle: "Get In Touch",
  contactHeroSubtitle: "Planning an event or bulk sweet order? Our team is ready to help seven days a week.",

  // Footer Settings
  footerDescription: "Curated home fragrances, hand-poured botanical candles, artisan diffusers, and refined lifestyle accessories designed to bring quiet luxury into everyday living.",
  footerNavTitle: "Collections",
  footerDelicaciesTitle: "Signature Scents",
  footerDelicacies: [
    "Warm Amber & Cedarwood",
    "White Tea & Fig Leaf",
    "Neroli Blossom Mist",
    "Smoked Vetiver Diffuser",
    "Travertine Candle Tray",
    "Bespoke Gift Coffrets",
  ],
  footerStoreTitle: "Boutique & Concierge",
  categoryOrderMap: {},
  mixMithaiPrice: 1400,
};