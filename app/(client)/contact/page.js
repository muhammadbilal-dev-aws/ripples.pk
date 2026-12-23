"use client";

import { useState } from "react";
import {
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useStoreSettings } from "../../../context/StoreSettingsContext";

const socialLinks = [
  ["Facebook", "facebookUrl", "fa-facebook-f"],
  ["Instagram", "instagramUrl", "fa-instagram"],
  ["TikTok", "tiktokUrl", "fa-tiktok"],
];

export default function ContactPage() {
  const { settings } = useStoreSettings();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    message: "",
  });

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function sendInquiry(event) {
    event.preventDefault();
    const message = [
      `*NEW INQUIRY - ${settings.storeName.toUpperCase()}*`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `City: ${form.city.trim()}`,
      `Details: ${form.message.trim()}`,
    ].join("\n");

    window.open(
      `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <main className="min-h-screen bg-royal-ivory">
      <section className="border-b-4 border-royal-gold bg-gradient-to-r from-royal-charcoal via-royal-darkRed to-royal-crimson py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-royal-gold/30 bg-black/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-royal-goldBright">
            {settings?.contactHeroBadge || "Helpline & Shadi Orders"}
          </span>
          <h1 className="mt-4 font-script text-6xl text-royal-goldLight drop-shadow-md md:text-8xl">
            {settings?.contactHeroTitle || "Get In Touch"}
          </h1>
          <p className="mx-auto mt-2 max-w-2xl font-serif text-lg font-light text-royal-cream/90 md:text-xl">
            {settings?.contactHeroSubtitle ||
              "Planning an event or bulk sweet order? Our team is ready to help seven days a week."}
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col overflow-hidden rounded-3xl border-t-8 border-royal-gold bg-white shadow-2xl lg:flex-row">
            <section className="flex flex-col justify-between bg-royal-darkRed p-8 text-white sm:p-12 lg:w-2/5">
              <div>
                <h2 className="mb-6 font-serif text-3xl font-bold text-royal-goldBright">
                  Store Info
                </h2>
                <div className="space-y-6 text-sm">
                  <div className="flex items-start gap-4">
                    <MapPin
                      className="mt-1 flex-none text-royal-gold"
                      size={20}
                    />
                    <div>
                      <h3 className="text-base font-bold text-white">
                        Head Office &amp; Kitchen
                      </h3>
                      <p className="mt-1 leading-relaxed text-royal-cream/80">
                        {settings.address}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone
                      className="mt-1 flex-none text-royal-gold"
                      size={19}
                    />
                    <div>
                      <h3 className="text-base font-bold text-white">
                        Helpline &amp; WhatsApp
                      </h3>
                      <p className="mt-1 space-y-1 text-royal-cream/80">
                        <a
                          className="block hover:text-white"
                          href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
                        >
                          {settings.phone}
                        </a>
                        <a
                          className="block hover:text-white"
                          href={`tel:${settings.secondaryPhone.replace(/[^\d+]/g, "")}`}
                        >
                          {settings.secondaryPhone}
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock3
                      className="mt-1 flex-none text-royal-gold"
                      size={19}
                    />
                    <div>
                      <h3 className="text-base font-bold text-white">
                        Store Timings
                      </h3>
                      <p className="mt-1 text-royal-cream/80">
                        {settings.openingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/20 pt-7">
                <span className="mb-3 block text-xs font-bold uppercase tracking-wider text-royal-goldBright">
                  Follow Us
                </span>
                <div className="flex gap-3">
                  {socialLinks.map(([name, settingsKey, icon]) => (
                    <a
                      key={name}
                      href={settings[settingsKey]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-royal-crimson"
                    >
                      <i className={`fa-brands ${icon} text-xs`} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </section>

            <section className="p-8 sm:p-12 lg:w-3/5">
              <h2 className="mb-2 font-serif text-2xl font-bold text-royal-darkRed sm:text-3xl">
                Send Direct Inquiry
              </h2>
              <p className="mb-8 text-xs text-gray-500 sm:text-sm">
                Ask about bulk sweet orders, custom packaging, events, or any
                other request.
              </p>

              <form onSubmit={sendInquiry} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-semibold text-gray-700">
                    Your name *
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={updateField}
                      required
                      autoComplete="name"
                      placeholder="e.g. Asad Khan"
                      className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal focus:border-royal-crimson focus:outline-none"
                    />
                  </label>
                  <label className="block text-xs font-semibold text-gray-700">
                    Phone number *
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={updateField}
                      required
                      autoComplete="tel"
                      placeholder="e.g. 0300 1234567"
                      className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal focus:border-royal-crimson focus:outline-none"
                    />
                  </label>
                </div>
                <label className="block text-xs font-semibold text-gray-700">
                  City *
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={updateField}
                    required
                    autoComplete="address-level2"
                    placeholder="e.g. Gujranwala, Lahore, Islamabad"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal focus:border-royal-crimson focus:outline-none"
                  />
                </label>
                <label className="block text-xs font-semibold text-gray-700">
                  Inquiry / event details *
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={updateField}
                    required
                    rows={4}
                    placeholder="Mention sweet box quantities, event date, or packaging preferences..."
                    className="mt-1 w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm font-normal focus:border-royal-crimson focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-royal-crimson py-4 text-sm font-bold text-white shadow-md transition hover:bg-royal-darkRed"
                >
                  <MessageCircle size={18} /> Send via WhatsApp
                  <Send size={15} />
                </button>
              </form>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}