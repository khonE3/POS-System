"use client";

import { useState } from "react";
import { Save, Store, Globe, Moon, Sun, Smartphone } from "lucide-react";

export default function SettingsPage() {
  const [storeProfile, setStoreProfile] = useState({
    name: "My Awesome Coffee Shop",
    address: "123 Main St, Bangkok, Thailand",
    phone: "02-123-4567",
    email: "contact@coffeeshop.com",
  });

  const [generalSettings, setGeneralSettings] = useState({
    currency: "THB",
    language: "en",
  });

  const [theme, setTheme] = useState("system"); // 'light', 'dark', 'system'

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Settings saved successfully! (Mock)");
  };

  return (
    <div className="max-w-4xl space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Settings</h1>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Store Profile Section */}
        <section className="rounded-xl border bg-white p-6 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
          <div className="mb-6 flex items-center gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
              <Store size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Store Profile</h2>
              <p className="text-sm text-zinc-500">Manage your business details.</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="col-span-2">
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Store Name
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                value={storeProfile.name}
                onChange={(e) => setStoreProfile({ ...storeProfile, name: e.target.value })}
              />
            </div>

            <div className="col-span-2">
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Address
              </label>
              <textarea
                rows={3}
                className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                value={storeProfile.address}
                onChange={(e) => setStoreProfile({ ...storeProfile, address: e.target.value })}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Phone Number
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                value={storeProfile.phone}
                onChange={(e) => setStoreProfile({ ...storeProfile, phone: e.target.value })}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Email
              </label>
              <input
                type="email"
                className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                value={storeProfile.email}
                onChange={(e) => setStoreProfile({ ...storeProfile, email: e.target.value })}
              />
            </div>
          </div>
        </section>

        {/* General Settings Section */}
        <section className="rounded-xl border bg-white p-6 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
          <div className="mb-6 flex items-center gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400">
              <Globe size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">General</h2>
              <p className="text-sm text-zinc-500">Currency and language preferences.</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Currency
              </label>
              <select
                className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                value={generalSettings.currency}
                onChange={(e) => setGeneralSettings({ ...generalSettings, currency: e.target.value })}
              >
                <option value="THB">Thai Baht (฿)</option>
                <option value="USD">US Dollar ($)</option>
                <option value="EUR">Euro (€)</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Language
              </label>
              <select
                className="w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                value={generalSettings.language}
                onChange={(e) => setGeneralSettings({ ...generalSettings, language: e.target.value })}
              >
                <option value="en">English</option>
                <option value="th">Thai</option>
              </select>
            </div>
          </div>
        </section>

        {/* Appearance Section */}
        <section className="rounded-xl border bg-white p-6 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
          <div className="mb-6 flex items-center gap-3 border-b border-zinc-100 pb-4 dark:border-zinc-800">
             <div className="rounded-lg bg-violet-50 p-2 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400">
               <Moon size={24} />
             </div>
             <div>
               <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Appearance</h2>
               <p className="text-sm text-zinc-500">Customize the look and feel.</p>
             </div>
          </div>

          <div>
             <label className="mb-3 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
               Theme
             </label>
             <div className="grid grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-all ${
                    theme === "light"
                      ? "border-blue-600 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                      : "border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  }`}
                >
                  <Sun size={18} />
                  Light
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-all ${
                    theme === "dark"
                      ? "border-blue-600 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                      : "border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  }`}
                >
                  <Moon size={18} />
                  Dark
                </button>
                <button
                   type="button"
                   onClick={() => setTheme("system")}
                   className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-all ${
                     theme === "system"
                       ? "border-blue-600 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                       : "border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
                   }`}
                 >
                   <Smartphone size={18} />
                   System
                 </button>
             </div>
          </div>
        </section>
        {/* Save Button */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
