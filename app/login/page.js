"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStoreSettings } from "../../context/StoreSettingsContext";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { settings } = useStoreSettings();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await signIn("credentials", {
      username,
      password,
      redirect: false,
    });

    if (res.error) {
      setError("Ghalat Username ya Password!");
      setLoading(false);
    } else {
      router.push("/admin");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-royal-ivory px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-2xl border-t-8 border-royal-gold">
        <div className="text-center mb-8">
          <img
            src={settings?.logoUrl || "/images/Logo-02.png"}
            alt={settings?.storeName || "Logo"}
            className="h-20 mx-auto mb-4 object-contain"
          />
          <h2 className="font-serif text-2xl font-bold text-royal-darkRed">
            Admin Login
          </h2>
          <p className="text-gray-500 text-sm italic">
            {settings?.storeName || "Eminabadi Barfi & Bakers"} Portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <p className="text-red-600 text-sm text-center font-bold bg-red-50 p-2 rounded-lg">
              {error}
            </p>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1 ml-1">
              Username
            </label>
            <input
              type="text"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-royal-crimson outline-none transition-all"
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1 ml-1">
              Password
            </label>
            <input
              type="password"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-royal-crimson outline-none transition-all"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full py-4 bg-royal-crimson hover:bg-royal-darkRed text-white rounded-2xl font-bold shadow-lg transform active:scale-95 transition-all"
          >
            {loading ? "Checking..." : "Sign In to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}
