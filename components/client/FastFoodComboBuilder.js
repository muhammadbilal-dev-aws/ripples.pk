"use client";

import { useState, useEffect, useId } from "react";
import { Check, Crown, Flame, MessageCircle, ShoppingCart, Sparkles } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useStoreSettings } from "../../context/StoreSettingsContext";
import { DEFAULT_FASTFOOD_CONFIG } from "../../lib/store-settings-defaults";

export default function FastFoodComboBuilder({ customConfig }) {
  const { addToCart } = useCart();
  const { settings } = useStoreSettings();

  const config =
    customConfig ||
    settings?.fastfoodConfig ||
    DEFAULT_FASTFOOD_CONFIG;

  const crafter = config.comboCrafter || DEFAULT_FASTFOOD_CONFIG.comboCrafter;
  const deals = crafter.deals && crafter.deals.length > 0 ? crafter.deals : DEFAULT_FASTFOOD_CONFIG.comboCrafter.deals;
  const sides = crafter.sides && crafter.sides.length > 0 ? crafter.sides : DEFAULT_FASTFOOD_CONFIG.comboCrafter.sides;
  const drinks = crafter.drinks && crafter.drinks.length > 0 ? crafter.drinks : DEFAULT_FASTFOOD_CONFIG.comboCrafter.drinks;

  const [selectedDealId, setSelectedDealId] = useState(deals[0]?.id || "deal-1");
  const [selectedSideId, setSelectedSideId] = useState(sides[0]?.id || "side-1");
  const [selectedDrinkId, setSelectedDrinkId] = useState(drinks[0]?.id || "drink-1");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (deals.length > 0 && !deals.some((d) => d.id === selectedDealId)) {
      setSelectedDealId(deals[0].id);
    }
  }, [deals, selectedDealId]);

  useEffect(() => {
    if (sides.length > 0 && !sides.some((s) => s.id === selectedSideId)) {
      setSelectedSideId(sides[0].id);
    }
  }, [sides, selectedSideId]);

  useEffect(() => {
    if (drinks.length > 0 && !drinks.some((dr) => dr.id === selectedDrinkId)) {
      setSelectedDrinkId(drinks[0].id);
    }
  }, [drinks, selectedDrinkId]);

  const selectedDeal = deals.find((d) => d.id === selectedDealId) || deals[0] || {};
  const selectedSide = sides.find((s) => s.id === selectedSideId) || sides[0] || {};
  const selectedDrink = drinks.find((dr) => dr.id === selectedDrinkId) || drinks[0] || {};

  const dealPrice = Number(selectedDeal.basePrice) || 0;
  const sidePrice = Number(selectedSide.price) || 0;
  const drinkPrice = Number(selectedDrink.price) || 0;
  const total = dealPrice + sidePrice + drinkPrice;

  function createOrderMessage() {
    return [
      `*CUSTOM COMBO MEAL ORDER - ${settings.storeName.toUpperCase()}*`,
      `Deal: ${selectedDeal.name}`,
      `Items included: ${selectedDeal.description || "N/A"}`,
      `Side: ${selectedSide.name} (+Rs. ${sidePrice})`,
      `Drink: ${selectedDrink.name} (+Rs. ${drinkPrice})`,
      ...(notes.trim() ? [`Kitchen instructions: ${notes.trim()}`] : []),
      `Combo Total: Rs. ${total.toLocaleString()}`,
    ].join("\n");
  }

  function orderComboOnWhatsApp() {
    window.open(
      `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(createOrderMessage())}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  function addComboToCart() {
    addToCart({
      id: `deal-combo-${Date.now()}`,
      name: `${selectedDeal.name} (with ${selectedSide.name} + ${selectedDrink.name})`,
      tagline: [
        selectedDeal.description ? `Includes: ${selectedDeal.description}` : "",
        notes.trim() ? `Note: ${notes.trim()}` : "",
      ]
        .filter(Boolean)
        .join(" | ") || "Royal Custom Combo Deal",
      basePrice: total,
      qty: 1,
      unit: "deal",
      image: selectedDeal.image || "/images/fast-food-placeholder.jpg",
      isSweet: false,
      isMixBox: false,
    });
  }

  return (
    <section
      id="combo-builder"
      className="relative border-y-2 border-royal-gold/40 bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Crafter Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="rounded-full bg-royal-crimson/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-royal-crimson">
            {crafter.badge || "Gourmet Value Deals"}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-royal-darkRed sm:text-4xl md:text-5xl">
            {crafter.heading || "Royal Combo Meal Crafter"}
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-0.5 w-12 bg-royal-gold" />
            <Crown className="text-royal-gold" size={18} />
            <span className="h-0.5 w-12 bg-royal-gold" />
          </div>
          <p className="mt-4 text-sm font-light text-gray-600">
            {crafter.description ||
              "Pair a signature burger or roll with a crispy side and cold drink."}
          </p>
        </div>

        {/* Builder Box */}
        <div className="mx-auto grid max-w-5xl items-start gap-8 rounded-3xl border-2 border-royal-gold/50 bg-royal-ivory p-5 shadow-xl sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="space-y-6 lg:col-span-7">
            {/* 1. SELECT DEAL / COMBO */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-royal-darkRed">
                {crafter.step1Title || "1. Select Deal / Combo"}
                <select
                  value={selectedDealId}
                  onChange={(event) => setSelectedDealId(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm font-medium normal-case tracking-normal text-gray-800 focus:border-royal-crimson focus:outline-none"
                >
                  {deals.map((deal) => (
                    <option key={deal.id} value={deal.id}>
                      {deal.name} (Rs. {Number(deal.basePrice).toLocaleString()})
                      {deal.description ? ` — ${deal.description}` : ""}
                    </option>
                  ))}
                </select>
              </label>

              {/* Highlight active deal info */}
              {selectedDeal.description && (
                <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-royal-gold/30 bg-royal-gold/10 px-3.5 py-2 text-xs text-royal-darkRed">
                  <Sparkles size={14} className="text-royal-goldDark flex-none" />
                  <span>
                    <strong>Includes:</strong> {selectedDeal.description}
                  </span>
                </div>
              )}
            </div>

            {/* 2. SELECT CRISPY SIDE */}
            <fieldset>
              <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-royal-darkRed">
                {crafter.step2Title || "2. Select crispy side"}
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sides.map((option) => (
                  <label
                    key={option.id || option.name}
                    className={`cursor-pointer rounded-2xl border-2 bg-white p-3 transition ${
                      selectedSideId === option.id
                        ? "border-royal-crimson shadow-sm"
                        : "border-gray-200 hover:border-royal-gold"
                    }`}
                  >
                    <input
                      type="radio"
                      name="fast-food-side"
                      value={option.id}
                      checked={selectedSideId === option.id}
                      onChange={() => setSelectedSideId(option.id)}
                      className="sr-only"
                    />
                    <span className="mb-2 flex items-center justify-between">
                      <Flame className="text-royal-crimson" size={16} />
                      {selectedSideId === option.id ? (
                        <Check className="text-royal-crimson" size={16} />
                      ) : null}
                      <span className="rounded-full bg-royal-crimson/10 px-2 py-0.5 text-[10px] font-bold text-royal-crimson">
                        +Rs. {option.price}
                      </span>
                    </span>
                    <span className="block font-serif text-xs font-bold text-royal-darkRed">
                      {option.name}
                    </span>
                    {option.detail && (
                      <span className="mt-1 block text-[10px] text-gray-400">
                        {option.detail}
                      </span>
                    )}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* 3. SELECT COLD BEVERAGE */}
            <fieldset>
              <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-royal-darkRed">
                {crafter.step3Title || "3. Select cold beverage"}
              </legend>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {drinks.map((option) => (
                  <button
                    key={option.id || option.name}
                    type="button"
                    aria-pressed={selectedDrinkId === option.id}
                    onClick={() => setSelectedDrinkId(option.id)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      selectedDrinkId === option.id
                        ? "border-royal-crimson bg-royal-crimson text-white shadow-sm"
                        : "border-gray-300 bg-white text-royal-charcoal hover:border-royal-gold"
                    }`}
                  >
                    <div>{option.name}</div>
                    <span
                      className={`text-[10px] ${
                        selectedDrinkId === option.id
                          ? "text-white/80"
                          : "text-gray-400"
                      }`}
                    >
                      +Rs. {option.price}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            {/* 4. KITCHEN PREP INSTRUCTIONS */}
            <label className="block text-xs font-bold uppercase tracking-wider text-royal-darkRed">
              {crafter.step4Title || "4. Kitchen prep instructions"}
              <input
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                maxLength={160}
                placeholder="Extra spicy, no onions, extra garlic mayo"
                className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-xs font-normal normal-case tracking-normal text-gray-800 focus:border-royal-crimson focus:outline-none"
              />
            </label>
          </div>

          {/* Crafter Summary Box */}
          <aside className="space-y-5 rounded-3xl border-2 border-royal-gold/60 bg-white p-5 shadow-lg sm:p-6 lg:col-span-5">
            <div className="border-b border-gray-100 pb-3 flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-royal-goldDark">
                  Live crafter
                </span>
                <h3 className="font-serif text-2xl font-bold text-royal-darkRed">
                  Your Combo Meal
                </h3>
              </div>
              {selectedDeal.badge && (
                <span className="rounded-full bg-royal-crimson/10 px-2.5 py-1 text-[10px] font-bold text-royal-crimson">
                  {selectedDeal.badge}
                </span>
              )}
            </div>

            {/* Deal Image Preview */}
            {selectedDeal.image && (
              <div className="h-36 w-full overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-inner">
                <img
                  src={selectedDeal.image}
                  alt={selectedDeal.name || "Deal image"}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <dl className="space-y-3 text-xs">
              <div className="flex justify-between gap-4 text-gray-600">
                <dt>Selected Deal</dt>
                <dd className="text-right font-bold text-royal-charcoal">
                  {selectedDeal.name} (Rs. {dealPrice.toLocaleString()})
                </dd>
              </div>
              {selectedDeal.description && (
                <div className="text-[11px] text-gray-400 bg-gray-50 p-2 rounded-xl">
                  {selectedDeal.description}
                </div>
              )}
              <div className="flex justify-between gap-4 text-gray-600">
                <dt>Crispy side</dt>
                <dd className="text-right font-bold text-royal-charcoal">
                  {selectedSide.name} (+Rs. {sidePrice})
                </dd>
              </div>
              <div className="flex justify-between gap-4 text-gray-600">
                <dt>Cold drink</dt>
                <dd className="text-right font-bold text-royal-charcoal">
                  {selectedDrink.name} (+Rs. {drinkPrice})
                </dd>
              </div>
              <div>
                <dt className="mb-1 text-gray-600">Notes</dt>
                <dd className="border-l-2 border-royal-gold pl-2 text-[11px] italic text-royal-crimson">
                  {notes.trim() || "Standard chef preparation"}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-gray-100 pt-3 text-sm">
                <dt className="font-bold text-royal-charcoal">Combo total</dt>
                <dd className="font-serif text-2xl font-bold text-royal-crimson">
                  Rs. {total.toLocaleString()}
                </dd>
              </div>
            </dl>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={orderComboOnWhatsApp}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3.5 text-xs font-bold text-white shadow-md transition hover:bg-emerald-700"
              >
                <MessageCircle size={18} /> Order combo on WhatsApp
              </button>
              <button
                type="button"
                onClick={addComboToCart}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-royal-gold/40 bg-royal-crimson py-3 text-xs font-bold text-white shadow transition hover:bg-royal-darkRed"
              >
                <ShoppingCart className="text-royal-goldBright" size={16} />
                Add combo to cart
              </button>
            </div>
            <p className="text-center text-[10px] font-light text-gray-400">
              Served hot with signature ketchup, garlic mayo, and wet wipes.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}