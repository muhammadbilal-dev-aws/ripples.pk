"use client";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useStoreSettings } from "../../context/StoreSettingsContext";
import { useDeliveryLocation } from "../../context/DeliveryLocationContext";
import { formatZoneLabel } from "../../lib/format-zone";
import { X, Trash2, MessageCircle, Minus, Plus, PackageCheck, MapPin, AlertCircle } from "lucide-react";

export default function CartDrawer({ isOpen, onClose }) {
  const {
    cart,
    updateQty,
    updateKg,
    updatePacking,
    removeFromCart,
    clearCart,
    priceNotice,
    dismissPriceNotice,
  } = useCart();
  const { settings } = useStoreSettings();
  const { selectedCity, selectedZone, zoneName, openLocationModal } = useDeliveryLocation();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [orderMode, setOrderMode] = useState("Home Delivery");

  const subtotal = cart.reduce((total, item) => {
    const itemTotal =
      item.isSweet || item.isMixBox
        ? (item.basePrice * (item.kg || 1) + (item.packingExtra || 0)) * item.qty
        : item.isCake && item.pound
        ? (item.basePrice * item.pound) * item.qty
        : item.basePrice * item.qty;
    return total + itemTotal;
  }, 0);
  const deliveryFee = orderMode === "Home Delivery" ? settings.deliveryFee : 0;

  const handleWhatsAppOrder = async (event) => {
    event.preventDefault();
    if (isSubmittingOrder) return;

    let message = `*NEW ORDER - ${settings.storeName.toUpperCase()}*\n`;
    message += `*Customer:* ${customer.name}\n*Phone:* ${customer.phone}\n*Order mode:* ${orderMode}\n`;
    if (orderMode === "Home Delivery") {
      if (selectedCity) {
        message += `*Delivery City:* ${selectedCity} (${zoneName || formatZoneLabel(selectedZone)})\n`;
      }
      message += `*Address:* ${customer.address}\n`;
    }
    if (customer.notes) message += `*Notes:* ${customer.notes}\n`;
    message += "\n*ORDER ITEMS:*\n";
    cart.forEach((item, index) => {
      const itemTotal =
        item.isSweet || item.isMixBox
          ? (item.basePrice * (item.kg || 1) + (item.packingExtra || 0)) * item.qty
          : item.isCake && item.pound
          ? (item.basePrice * item.pound) * item.qty
          : item.basePrice * item.qty;
      const u = item.unit || (item.isSweet ? "kg" : "item");
      const quantity =
        item.isSweet && !item.packetSize && !item.isMixBox
          ? `${item.kg || 1} ${u}${item.qty > 1 ? ` x ${item.qty}` : ""}`
          : item.isCake && item.pound
          ? `${item.qty} ${item.qty === 1 ? "cake" : "cakes"} (${item.pound === 0.5 ? "Half" : item.pound} Pound)`
          : item.packetSize
          ? `${item.qty} ${item.qty === 1 ? "packet" : "packets"} (${item.packetSize})`
          : item.isMixBox
          ? `${item.kg || 1} kg box${item.qty > 1 ? ` x ${item.qty}` : ""}`
          : `${item.qty} ${u}`;
      message += `${index + 1}. ${item.name} (${quantity})`;
      if (item.packing) message += `, ${item.packing} packing`;
      message += ` - Rs. ${itemTotal.toLocaleString()}\n`;
      if (item.isMixBox && item.sweets?.length) {
        message += `   Includes: ${item.sweets.join(", ")}\n`;
        if (item.message) message += `   Card note: ${item.message}\n`;
      }
    });
    message += `\n*Subtotal:* Rs. ${subtotal.toLocaleString()}`;
    message += `\n*Delivery:* Rs. ${deliveryFee}`;
    message += `\n*Total:* Rs. ${(subtotal + deliveryFee).toLocaleString()}`;

    const url = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    setIsSubmittingOrder(true);
    setCheckoutError("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customer.name.trim(),
          customerPhone: customer.phone.trim(),
          address: orderMode === "Home Delivery" ? customer.address.trim() : "",
          deliveryCity: selectedCity || null,
          zoneId: selectedZone || null,
          orderMode,
          notes: customer.notes.trim(),
          items: cart,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Order could not be saved");

      clearCart();
      setIsCheckoutOpen(false);
      onClose();
    } catch (error) {
      setCheckoutError(
        `WhatsApp opened, but the order could not be saved to the dashboard. Keep this cart and contact support. ${error.message || ""}`,
      );
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col">
        <div className="p-6 border-b flex justify-between items-center bg-[#FCFBF7]">
          <h2 className="font-serif text-2xl font-bold text-[#5A0A11]">
            Your Order
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-full"
          >
            <X />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {priceNotice && (
            <div className="flex items-center justify-between rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 shadow-sm">
              <div className="flex items-center gap-2">
                <AlertCircle size={15} className="text-amber-600 flex-shrink-0" />
                <span>{priceNotice}</span>
              </div>
              <button
                type="button"
                onClick={dismissPriceNotice}
                className="text-amber-700 hover:text-amber-900 font-bold ml-2 text-sm leading-none"
                aria-label="Dismiss price notice"
              >
                ×
              </button>
            </div>
          )}

          {cart.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg font-medium">Cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <article
                key={item.cartKey || item.id}
                className="space-y-3 border-b pb-4"
              >
                <div className="flex gap-4">
                  <img
                    src={item.image || "/images/rippleslogo.png"}
                    className="h-16 w-16 rounded-xl object-cover"
                    alt={item.name}
                  />
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-[#5A0A11]">
                      {item.name}
                    </h4>
                    <p className="text-xs text-gray-500">
                      {item.isCake && item.pound ? (
                        <>
                          <span className="font-semibold text-royal-crimson">
                            Rs. {(item.basePrice * item.pound).toLocaleString()} / cake
                          </span>{" "}
                          <span className="text-[10px] text-gray-400">
                            (Rs. {item.basePrice.toLocaleString()} / Pound)
                          </span>
                        </>
                      ) : (
                        <>
                          Rs. {item.basePrice.toLocaleString()} /{" "}
                          {item.unit || (item.isSweet ? "kg" : "item")}
                        </>
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeFromCart(item.cartKey || item.id)}
                    className="text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {item.isMixBox && item.sweets?.length > 0 && (
                  <p className="rounded-xl bg-royal-ivory p-2 text-xs text-gray-600">
                    Includes: {item.sweets.join(", ")}
                    {item.message && (
                      <span className="block italic">Card: {item.message}</span>
                    )}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center overflow-hidden rounded-lg border">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() =>
                        item.isSweet && !item.isMixBox && !item.packetSize
                          ? updateKg(item.cartKey, -1)
                          : updateQty(item.cartKey || item.id, -1)
                      }
                      className="bg-gray-50 px-2 py-1"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="px-3 text-xs font-semibold">
                      {item.isSweet && !item.isMixBox && !item.packetSize
                        ? `${item.kg} ${item.unit || "kg"}`
                        : item.isCake && item.pound
                        ? `${item.qty} ${item.qty === 1 ? "cake" : "cakes"}`
                        : item.packetSize
                        ? `${item.qty} ${item.qty === 1 ? "packet" : "packets"} (${item.packetSize})`
                        : `${item.qty} ${item.isMixBox ? "box" : item.unit || "item"}`}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() =>
                        item.isSweet && !item.isMixBox && !item.packetSize
                          ? updateKg(item.cartKey, 1)
                          : updateQty(item.cartKey || item.id, 1)
                      }
                      className="bg-gray-50 px-2 py-1"
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  {(item.isSweet || item.isMixBox) && (
                    <label className="flex items-center gap-2 text-xs text-gray-500">
                      Packing
                      <select
                        value={item.packing || "Normal"}
                        onChange={(event) =>
                          updatePacking(item.cartKey, event.target.value)
                        }
                        className="rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs text-gray-700"
                      >
                        <option value="Normal">Normal · Free</option>
                        <option value="Fancy">Fancy · Extra</option>
                        <option value="Tin">Tin · Free</option>
                      </select>
                    </label>
                  )}
                </div>

                <p className="text-right text-sm font-bold text-royal-crimson">
                  Rs. {(
                    (item.isSweet || item.isMixBox
                      ? item.basePrice * item.kg + (item.packingExtra || 0)
                      : item.basePrice) * item.qty
                  ).toLocaleString()}
                </p>
              </article>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="space-y-4 border-t bg-gray-50 p-6">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>{orderMode === "Home Delivery" ? "Standard delivery" : "Pickup"}</span>
                <span>Rs. {deliveryFee}</span>
              </div>
              <div className="flex justify-between border-t pt-2 text-base font-bold">
                <span>Estimated total</span>
                <span className="text-[#800E17]">
                  Rs. {(subtotal + deliveryFee).toLocaleString()}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setCheckoutError("");
                setIsCheckoutOpen(true);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-4 font-bold text-white shadow-lg hover:bg-emerald-700"
            >
              <MessageCircle /> Continue to WhatsApp checkout
            </button>
            <p className="text-center text-[11px] text-gray-400">
              Cash on delivery and online bank transfer supported.
            </p>
          </div>
        )}
      </div>
    </div>

    {isCheckoutOpen && (
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
        <form
          onSubmit={handleWhatsAppOrder}
          className="relative max-h-[90vh] w-full max-w-md space-y-4 overflow-y-auto rounded-3xl border-2 border-royal-gold bg-white p-6 shadow-2xl sm:p-8"
        >
          <button
            type="button"
            onClick={() => setIsCheckoutOpen(false)}
            aria-label="Close checkout"
            className="absolute right-4 top-4 rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={20} />
          </button>
          <div className="pr-8">
            <PackageCheck className="mb-3 text-royal-crimson" size={30} />
            <h3 className="font-serif text-2xl font-bold text-royal-darkRed">
              Complete your order
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              We will send these details to our WhatsApp order desk.
            </p>
          </div>
          {checkoutError && (
            <p role="alert" className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
              {checkoutError}
            </p>
          )}
          <label className="block text-xs font-semibold text-gray-700">
            Full name *
            <input
              required
              value={customer.name}
              onChange={(event) =>
                setCustomer((previous) => ({ ...previous, name: event.target.value }))
              }
              className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-royal-crimson focus:outline-none"
              placeholder="Your name"
            />
          </label>
          <label className="block text-xs font-semibold text-gray-700">
            Phone number *
            <input
              required
              type="tel"
              value={customer.phone}
              onChange={(event) =>
                setCustomer((previous) => ({ ...previous, phone: event.target.value }))
              }
              className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-royal-crimson focus:outline-none"
              placeholder="0300 1234567"
            />
          </label>
          <fieldset>
            <legend className="mb-2 block text-xs font-semibold text-gray-700">
              Order mode *
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {["Home Delivery", "Self Takeaway"].map((mode) => (
                <label
                  key={mode}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border p-2.5 text-xs font-semibold transition ${
                    orderMode === mode
                      ? "border-royal-crimson bg-royal-crimson/5 text-royal-crimson"
                      : "border-gray-300 text-gray-700 hover:border-royal-gold"
                  }`}
                >
                  <input
                    type="radio"
                    name="orderMode"
                    value={mode}
                    checked={orderMode === mode}
                    onChange={() => setOrderMode(mode)}
                    className="accent-royal-crimson"
                  />
                  {mode}
                </label>
              ))}
            </div>
          </fieldset>
          {orderMode === "Home Delivery" ? (
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-gray-700">
                Delivery address *
                <textarea
                  required
                  rows={2}
                  value={customer.address}
                  onChange={(event) =>
                    setCustomer((previous) => ({ ...previous, address: event.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-royal-crimson focus:outline-none"
                  placeholder="Street, area, house number"
                />
              </label>
            </div>
          ) : (
            <p className="rounded-xl bg-royal-ivory p-3 text-xs text-gray-600">
              Pickup from Main GT Road / Eminabad Chowk, Gujranwala.
            </p>
          )}
          <label className="block text-xs font-semibold text-gray-700">
            Special instructions
            <input
              value={customer.notes}
              onChange={(event) =>
                setCustomer((previous) => ({ ...previous, notes: event.target.value }))
              }
              className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-royal-crimson focus:outline-none"
              placeholder="Gift packing, delivery notes"
            />
          </label>
          <button
            type="submit"
            disabled={isSubmittingOrder}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-emerald-700 disabled:cursor-wait disabled:opacity-60"
          >
            <MessageCircle size={18} />
            {isSubmittingOrder ? "Saving order..." : "Send order to WhatsApp"}
          </button>
        </form>
      </div>
    )}
    </>
  );
}
