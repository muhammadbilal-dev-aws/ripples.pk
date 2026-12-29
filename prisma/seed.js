const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const productsToSeed = [
  // --- SCENTED CANDLES ---
  {
    name: "Warm Amber & Cedarwood Candle",
    category: "scented-candles",
    tagline: "Hand-poured soy & coconut wax with warm amber resin and atlas cedar.",
    basePrice: 3200,
    unit: "Jar",
    image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=800&q=80",
    badge: "Best Seller",
    sortOrder: 1,
  },
  {
    name: "White Tea & Fig Leaf Candle",
    category: "scented-candles",
    tagline: "Crisp botanical white tea layered with sunlit Mediterranean fig leaf.",
    basePrice: 3400,
    unit: "Jar",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
    badge: "Signature",
    sortOrder: 2,
  },
  {
    name: "Damask Rose & Oud Candle",
    category: "scented-candles",
    tagline: "Velvety rose petals balanced with smoky agarwood and warm vanilla.",
    basePrice: 3800,
    unit: "Jar",
    image: "https://images.unsplash.com/photo-1608181831718-c9ffd868514e?auto=format&fit=crop&w=800&q=80",
    badge: "Limited Edition",
    sortOrder: 3,
  },

  // --- HOME FRAGRANCE ---
  {
    name: "Neroli Blossom Linen & Room Mist",
    category: "home-fragrance",
    tagline: "Fine botanical mist for curtains, bedding, and serene living spaces.",
    basePrice: 2400,
    unit: "Bottle",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=800&q=80",
    badge: "Fresh Arrival",
    sortOrder: 4,
  },
  {
    name: "Sandalwood & Linen Room Spray",
    category: "home-fragrance",
    tagline: "Creamy Mysore sandalwood and clean cotton for calm evenings.",
    basePrice: 2600,
    unit: "Bottle",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    badge: "Popular",
    sortOrder: 5,
  },

  // --- DIFFUSERS & ESSENTIAL OILS ---
  {
    name: "Smoked Vetiver Reed Diffuser",
    category: "diffusers-oils",
    tagline: "Continuous 12-week botanical scenting in an amber apothecary vessel.",
    basePrice: 4200,
    unit: "Bottle",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
    badge: "Best Seller",
    sortOrder: 6,
  },
  {
    name: "Bergamot & Eucalyptus Essential Oil",
    category: "diffusers-oils",
    tagline: "100% pure steam-distilled essential oil blend for ultrasonic diffusers.",
    basePrice: 1950,
    unit: "Bottle",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
    badge: "Pure Botanical",
    sortOrder: 7,
  },

  // --- PERSONAL FRAGRANCE ---
  {
    name: "Velvet Musk Body & Hair Mist",
    category: "personal-fragrance",
    tagline: "Weightless alcohol-free skin mist with white musk and iris.",
    basePrice: 2850,
    unit: "Bottle",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
    badge: "Everyday Ritual",
    sortOrder: 8,
  },

  // --- LIFESTYLE & HOME DECOR ---
  {
    name: "Sculpted Travertine Candle Tray",
    category: "lifestyle-decor",
    tagline: "Hand-finished natural stone plinth for candles and diffusers.",
    basePrice: 3600,
    unit: "Piece",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    badge: "Artisan Craft",
    sortOrder: 9,
  },

  // --- GIFTS & ACCESSORIES ---
  {
    name: "The Sanctuary Bespoke Gift Coffret",
    category: "gifts-accessories",
    tagline: "Signature candle, reed diffuser, and matte brass wick trimmer in a keepsake box.",
    basePrice: 6800,
    unit: "Set",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
    badge: "Gift Favorite",
    sortOrder: 10,
  },
];

async function main() {
  console.log("🌱 Starting ripples.pk database seeding...");

  // 1. Seed or ensure StoreSettings
  console.log("⚙️  Checking StoreSettings...");
  await prisma.storeSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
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
      heroSubtitle:
        "Hand-poured botanical candles, artisanal reed diffusers, and timeless home accents.",
      logoUrl: "/images/rippleslogo.png",
    },
  });
  console.log("✅ StoreSettings ready.");

  // 2. Seed Products
  console.log(`📦 Seeding ${productsToSeed.length} ripples.pk products...`);
  let addedCount = 0;
  let skippedCount = 0;

  for (const item of productsToSeed) {
    const existing = await prisma.product.findFirst({
      where: { name: item.name },
    });

    if (existing) {
      skippedCount++;
    } else {
      await prisma.product.create({
        data: {
          name: item.name,
          category: item.category,
          tagline: item.tagline,
          basePrice: item.basePrice,
          unit: item.unit,
          image: item.image,
          badge: item.badge || null,
          isAvailable: true,
          sortOrder: item.sortOrder || 0,
        },
      });
      addedCount++;
    }
  }

  console.log(`✅ Seeded ${addedCount} new products (${skippedCount} already existed).`);
  console.log("🚀 Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
