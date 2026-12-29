import Link from "next/link";
import { ArrowRight, Flame, Leaf, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Leaf,
    title: "Clean Botanical Blends",
    description:
      "We pour exclusively with natural soy and coconut waxes paired with phthalate-free fine fragrance and pure essential oils.",
  },
  {
    icon: Flame,
    title: "Small-Batch Craftsmanship",
    description:
      "Every vessel is hand-wicked, poured, and cured in small batches to ensure an even burn and a refined, lasting scent throw.",
  },
  {
    icon: Sparkles,
    title: "Designed for Sanctuaries",
    description:
      "Minimalist neutral vessels, warm linen textures, and thoughtful packaging crafted to complement modern interiors.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-ripple-ivory text-ripple-espresso">
      {/* Editorial Hero */}
      <section className="relative h-[44vh] min-h-[320px] max-h-[480px] w-full overflow-hidden bg-ripple-espresso">
        <img
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85"
          alt="About ripples.pk"
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/85 via-[#1A1614]/45 to-[#1A1614]/25" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-12 sm:px-6 lg:px-8">
          <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-ripple-bronzeLight">
            Our Philosophy
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl lg:text-[52px] font-normal text-white">
            About ripples.pk
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-[15px] font-normal leading-[1.7] text-ripple-cream/90">
            Quiet luxury for everyday sanctuaries—crafted to slow down time through scent, warmth, and tactile form.
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl aspect-[4/5] max-h-[540px] shadow-royal">
              <img
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85"
                alt="ripples.pk Craftsmanship"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6 lg:pl-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-ripple-bronze">
              The Atelier
            </span>
            <h2 className="font-serif text-3xl sm:text-[42px] font-normal leading-[1.2] text-ripple-espresso">
              Architecture of Scent &amp; Calm
            </h2>
            <p className="text-[15px] font-normal leading-[1.7] text-ripple-charcoal">
              At <strong className="font-medium text-ripple-espresso">ripples.pk</strong>, we believe fragrance is the quietest yet most memorable architecture of a home. Every candle, reed diffuser, linen mist, and lifestyle piece is composed to evoke warmth, stillness, and understated elegance.
            </p>
            <p className="text-[15px] font-normal leading-[1.7] text-ripple-taupe">
              From hand-poured botanical candles to bespoke gift coffrets, our collections are thoughtfully designed for modern Pakistani homes—bringing boutique-grade craftsmanship to everyday rituals.
            </p>

            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2.5 rounded-full bg-ripple-espresso px-8 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white hover:bg-ripple-bronze transition-colors"
              >
                Explore Shop All <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="bg-ripple-cream border-y border-ripple-beige/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-ripple-beige bg-white p-8 shadow-royal space-y-4"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ripple-cream text-ripple-bronze">
                  <Icon size={20} strokeWidth={1.6} />
                </div>
                <h3 className="font-serif text-2xl font-normal text-ripple-espresso">
                  {title}
                </h3>
                <p className="text-sm font-normal leading-[1.7] text-ripple-charcoal">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
