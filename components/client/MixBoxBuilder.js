"use client";

import { useMemo, useState } from "react";
import { Check, Gift, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useStoreSettings } from "../../context/StoreSettingsContext";
import { useProducts } from "../../context/ProductsContext";
import { FANCY_PACKING_RATES, SWEETS_CATALOG } from "../../lib/sweets";

const weights = [1, 2, 5];
const packingOptions = ["Normal", "Fancy", "Tin"];

export default function MixBoxBuilder() {
  const [weight, setWeight] = useState(1);
  const [packing, setPacking] = useState("Normal");
  const { sweetsProducts } = useProducts();
  const { addToCart } = useCart();
  const { settings } = useStoreSettings();

  const availableSweets = useMemo(() => {
    return sweetsProducts && sweetsProducts.length > 0 ? sweetsProducts : SWEETS_CATALOG;
  }, [sweetsProducts]);

  const [selectedIds, setSelectedIds] = useState(() => {
    return availableSweets.slice(0, 2).map((s) => s.id);
  });
  const [message, setMessage] = useState("");
  const [selectionError, setSelectionError] = useState("");

  const baseMixPrice = Number(settings?.mixMithaiPrice) || 1400;

  const selectedSweets = useMemo(() => {
    const matched = availableSweets.filter((sweet) => selectedIds.includes(sweet.id));
    if (matched.length === 0 && availableSweets.length > 0) {
      return [availableSweets[0]];
    }
    return matched;
  }, [availableSweets, selectedIds]);
  const packingExtra =
    packing === "Fancy" ? FANCY_PACKING_RATES[weight] || 350 : 0;
  const totalPrice = baseMixPrice * weight + packingExtra;

  function toggleSweet(id) {
    setSelectedIds((current) => {
      if (current.includes(id)) {
        if (current.length === 1) {
          setSelectionError("Choose at least one sweet for your box.");
          return current;
        }
        setSelectionError("");
        return current.filter((sweetId) => sweetId !== id);
      }
      setSelectionError("");
      return [...current, id];
    });
  }

  function addMixBox() {
    if (selectedSweets.length === 0) {
      setSelectionError("Choose at least one sweet for your box.");
      return;
    }

    addToCart({
      id: `mix-${Date.now()}`,
      name: "Custom Mix Mithai Box",
      basePrice: baseMixPrice,
      kg: weight,
      qty: 1,
      unit: "box",
      isSweet: true,
      isMixBox: true,
      packing,
      packingExtra,
      sweets: selectedSweets.map((sweet) => sweet.name),
      message: message.trim(),
      image: availableSweets[0]?.image || SWEETS_CATALOG[0].image,
    });
  }

  function orderMixBoxOnWhatsApp() {
    const packingLabel = packingExtra
      ? `${packing} (+Rs. ${packingExtra.toLocaleString()})`
      : `${packing} (Free)`;
    const orderDetails = [
      `*NEW CUSTOM MIX BOX ORDER - ${settings.storeName.toUpperCase()}*`,
      `Weight: ${weight} kg`,
      `Packing: ${packingLabel}`,
      `Sweets: ${selectedSweets.map((sweet) => sweet.name).join(", ")}`,
      ...(message.trim() ? [`Greeting card: ${message.trim()}`] : []),
      `Total: Rs. ${totalPrice.toLocaleString()}`,
    ].join("\n");

    window.open(
      `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(orderDetails)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <section
      id="mix-box-builder"
      className="border-y border-royal-gold/30 bg-white py-16 md:py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-royal-crimson">
            <Gift size={16} /> Made for sharing
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold text-royal-darkRed sm:text-4xl">
            Custom Mix Mithai Box Builder
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-600">
            Choose a box size, select your favorite sweets, and add a note for a
            personal touch. (Rs. {baseMixPrice.toLocaleString()} / kg)
          </p>

          <fieldset className="mt-7">
            <legend className="mb-3 text-sm font-semibold text-royal-charcoal">
              Box weight
            </legend>
            <div className="inline-flex gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1">
              {weights.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={weight === option}
                  onClick={() => setWeight(option)}
                  className={`min-w-16 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    weight === option
                      ? "bg-royal-crimson text-white shadow"
                      : "text-gray-600 hover:bg-white"
                  }`}
                >
                  {option} kg
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="mb-3 text-sm font-semibold text-royal-charcoal">
              Packing
            </legend>
            <div className="grid grid-cols-3 gap-2 sm:max-w-lg">
              {packingOptions.map((option) => {
                const extra =
                  option === "Fancy"
                    ? FANCY_PACKING_RATES[weight] || 350
                    : 0;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={packing === option}
                    onClick={() => setPacking(option)}
                    className={`rounded-xl border p-3 text-left transition sm:text-center ${
                      packing === option
                        ? "border-2 border-royal-gold bg-amber-50 text-royal-darkRed shadow-sm"
                        : "border-gray-200 bg-white text-gray-600 hover:border-royal-gold"
                    }`}
                  >
                    <span className="block text-xs font-semibold">{option}</span>
                    <span className="mt-1 block text-[10px] text-gray-500">
                      {extra ? `+Rs. ${extra.toLocaleString()}` : "Free"}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="mt-6 block text-sm font-semibold text-royal-charcoal">
            Greeting card note
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={120}
              placeholder="Write a short message"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal focus:border-royal-crimson focus:outline-none sm:max-w-lg"
            />
          </label>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-royal-charcoal">
              Select sweets
            </h3>
            <span className="text-xs font-semibold text-royal-crimson bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-full">
              {selectedIds.length} {selectedIds.length === 1 ? "sweet" : "sweets"} selected
            </span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {availableSweets.map((sweet) => {
              const selected = selectedIds.includes(sweet.id);
              return (
                <button
                  key={sweet.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleSweet(sweet.id)}
                  className={`flex min-w-0 items-center justify-between gap-2 rounded-xl p-2.5 text-left transition ${
                    selected
                      ? "border-2 border-royal-crimson bg-red-50/70 shadow-sm"
                      : "border border-gray-200 bg-white hover:border-royal-gold"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <img
                      src={sweet.image}
                      alt=""
                      className="h-10 w-10 flex-none rounded-lg object-cover"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-serif text-xs font-bold text-royal-darkRed">
                        {sweet.name}
                      </span>
                      <span className="block truncate text-[10px] text-gray-400">
                        {sweet.badge}
                      </span>
                    </span>
                  </span>
                  <span
                    className={`flex h-6 w-6 flex-none items-center justify-center rounded-full ${
                      selected
                        ? "bg-royal-crimson text-white"
                        : "border border-gray-300 text-gray-400"
                    }`}
                  >
                    {selected ? <Check size={13} /> : <Plus size={13} />}
                  </span>
                </button>
              );
            })}
          </div>
          {selectionError && (
            <p role="status" className="mt-2 text-xs text-red-700">
              {selectionError}
            </p>
          )}

          <div className="mt-5 flex flex-col justify-between gap-4 border-t border-gray-100 pt-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs text-gray-500">
                {weight} kg box · {packing} packing
              </p>
              <p className="mt-1 font-serif text-2xl font-bold text-royal-crimson">
                Rs. {totalPrice.toLocaleString()}
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:min-w-52">
              <button
                type="button"
                onClick={addMixBox}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-royal-crimson px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-royal-darkRed"
              >
                Add box to cart <ShoppingBag size={17} />
              </button>
              <button
                type="button"
                onClick={orderMixBoxOnWhatsApp}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow transition hover:bg-emerald-700"
              >
                Fast-track via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}