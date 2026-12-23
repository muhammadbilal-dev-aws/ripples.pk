"use client";

import { useState } from "react";
import { Cake, Check, Crown, MessageCircle, ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useStoreSettings } from "../../context/StoreSettingsContext";

const cakeFlavors = [
  { id: "chocolate", name: "Belgian Royal Chocolate Fudge", price: 850 },
  { id: "red-velvet", name: "Red Velvet with Cream Cheese", price: 900 },
  { id: "vanilla-berry", name: "Vanilla Berry Bliss & Fresh Cream", price: 800 },
  { id: "biscoff", name: "Lotus Biscoff Caramel Crunch", price: 950 },
];

const cakeWeights = [2, 3, 5, 8];

const cakeFinishes = [
  {
    id: "classic",
    name: "Classic Royal Piping",
    detail: "Floral rosettes & gold pearls",
    price: 0,
  },
  {
    id: "fondant",
    name: "Fondant Artwork Decor",
    detail: "Theme cutouts & figures",
    price: 400,
  },
  {
    id: "tiered",
    name: "Luxury 2-Tier Stack",
    detail: "Dual height banquet tier",
    price: 800,
  },
];

const cakeImage =
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85";

export default function CustomCakeBuilder() {
  const [flavorId, setFlavorId] = useState(cakeFlavors[0].id);
  const [weight, setWeight] = useState(2);
  const [finishId, setFinishId] = useState(cakeFinishes[0].id);
  const [message, setMessage] = useState("");
  const { addToCart } = useCart();
  const { settings } = useStoreSettings();

  const flavor = cakeFlavors.find((item) => item.id === flavorId);
  const finish = cakeFinishes.find((item) => item.id === finishId);
  const total = flavor.price * weight + finish.price;

  function createOrderMessage() {
    return [
      `*CUSTOM CELEBRATION CAKE BOOKING - ${settings.storeName.toUpperCase()}*`,
      `Flavor: ${flavor.name}`,
      `Weight: ${weight} Pounds`,
      `Finish: ${finish.name}${finish.price ? ` (+Rs. ${finish.price})` : " (Included)"}`,
      ...(message.trim() ? [`Piping message: ${message.trim()}`] : []),
      `Estimated price: Rs. ${total.toLocaleString()}`,
      "Please confirm my custom cake booking.",
    ].join("\n");
  }

  function bookOnWhatsApp() {
    window.open(
      `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(createOrderMessage())}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  function addCakeToCart() {
    addToCart({
      id: `custom-cake-${Date.now()}`,
      name: `Custom Cake: ${flavor.name} (${weight} Pounds, ${finish.name})`,
      tagline: message.trim() ? `Piping message: ${message.trim()}` : "Custom celebration cake",
      basePrice: total,
      qty: 1,
      unit: "cake",
      image: cakeImage,
      isSweet: false,
      isMixBox: false,
    });
  }

  return (
    <section
      className="relative border-y-2 border-royal-gold/40 bg-white py-16 md:py-24"
      id="custom-cake-builder"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="rounded-full bg-royal-crimson/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-royal-crimson">
            Master Confectionery
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-royal-darkRed sm:text-4xl md:text-5xl">
            Custom Celebration Cake Studio
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-0.5 w-12 bg-royal-gold" />
            <Cake className="text-royal-gold" size={18} />
            <span className="h-0.5 w-12 bg-royal-gold" />
          </div>
          <p className="mt-4 text-sm font-light text-gray-600">
            Personalize a celebration cake with your preferred flavor, size,
            finish, and piping message.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl items-start gap-8 rounded-3xl border-2 border-royal-gold/50 bg-royal-ivory p-5 shadow-xl sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="space-y-6 lg:col-span-7">
            <label className="block text-xs font-bold uppercase tracking-wider text-royal-darkRed">
              1. Select cake flavor &amp; sponge
              <select
                value={flavorId}
                onChange={(event) => setFlavorId(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm font-medium normal-case tracking-normal text-gray-800 focus:border-royal-crimson focus:outline-none"
              >
                {cakeFlavors.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name} (Rs. {option.price} / Pound)
                  </option>
                ))}
              </select>
            </label>

            <fieldset>
              <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-royal-darkRed">
                2. Select cake weight
              </legend>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {cakeWeights.map((size) => (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={weight === size}
                    onClick={() => setWeight(size)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      weight === size
                        ? "border-royal-crimson bg-royal-crimson text-white"
                        : "border-gray-300 bg-white text-royal-charcoal hover:border-royal-gold"
                    }`}
                  >
                    {size} Pounds
                    <span className="mt-0.5 block text-[10px] font-normal opacity-80">
                      {size === 2
                        ? "Family"
                        : size === 3
                          ? "Gathering"
                          : size === 5
                            ? "Party"
                            : "Event"}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-royal-darkRed">
                3. Select cake finish &amp; tiering
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {cakeFinishes.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={finishId === option.id}
                    onClick={() => setFinishId(option.id)}
                    className={`rounded-2xl border-2 bg-white p-3 text-left transition ${
                      finishId === option.id
                        ? "border-royal-crimson shadow-sm"
                        : "border-gray-200 hover:border-royal-gold"
                    }`}
                  >
                    <span className="mb-2 flex items-center justify-between">
                      <Crown className="text-royal-gold" size={16} />
                      {finishId === option.id && (
                        <Check className="text-royal-crimson" size={15} />
                      )}
                      <span className="rounded-full bg-royal-crimson/10 px-2 py-0.5 text-[10px] font-bold text-royal-crimson">
                        {option.price ? `+Rs. ${option.price}` : "Included"}
                      </span>
                    </span>
                    <span className="block font-serif text-xs font-bold text-royal-darkRed">
                      {option.name}
                    </span>
                    <span className="mt-1 block text-[10px] text-gray-400">
                      {option.detail}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="block text-xs font-bold uppercase tracking-wider text-royal-darkRed">
              4. Cake piping message
              <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                maxLength={80}
                placeholder="e.g. Happy Anniversary!"
                className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-xs font-normal normal-case tracking-normal text-gray-800 focus:border-royal-crimson focus:outline-none"
              />
            </label>
          </div>

          <aside className="space-y-5 rounded-3xl border-2 border-royal-gold/60 bg-white p-5 shadow-lg sm:p-6 lg:col-span-5">
            <div className="border-b border-gray-100 pb-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-royal-goldDark">
                Bespoke bakery studio
              </span>
              <h3 className="font-serif text-2xl font-bold text-royal-darkRed">
                Your Cake Order
              </h3>
            </div>
            <dl className="space-y-3 text-xs">
              <div className="flex justify-between gap-4 text-gray-600">
                <dt>Selected flavor</dt>
                <dd className="text-right font-bold text-royal-charcoal">
                  {flavor.name}
                </dd>
              </div>
              <div className="flex justify-between text-gray-600">
                <dt>Size / weight</dt>
                <dd className="font-bold text-royal-charcoal">{weight} Pounds</dd>
              </div>
              <div className="flex justify-between gap-4 text-gray-600">
                <dt>Design style</dt>
                <dd className="text-right font-bold text-royal-charcoal">
                  {finish.name} (+Rs. {finish.price})
                </dd>
              </div>
              <div>
                <dt className="mb-1 text-gray-600">Piping message</dt>
                <dd className="border-l-2 border-royal-gold pl-2 text-[11px] italic text-royal-crimson">
                  {message.trim() || "No message specified"}
                </dd>
              </div>
              <div className="flex justify-between border-t border-gray-100 pt-3 text-sm">
                <dt className="font-bold text-royal-charcoal">Estimated total</dt>
                <dd className="font-serif text-2xl font-bold text-royal-crimson">
                  Rs. {total.toLocaleString()}
                </dd>
              </div>
            </dl>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={bookOnWhatsApp}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3.5 text-xs font-bold text-white shadow-md transition hover:bg-emerald-700"
              >
                <MessageCircle size={18} /> Book cake on WhatsApp
              </button>
              <button
                type="button"
                onClick={addCakeToCart}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-royal-gold/40 bg-royal-crimson py-3 text-xs font-bold text-white shadow transition hover:bg-royal-darkRed"
              >
                <ShoppingCart className="text-royal-goldBright" size={16} />
                Add custom cake to cart
              </button>
            </div>
            <p className="text-center text-[10px] font-light text-gray-400">
              Please order custom fondant cakes at least 6 hours in advance.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}