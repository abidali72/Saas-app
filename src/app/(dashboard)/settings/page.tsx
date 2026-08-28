"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { User, Shield, Bell, CreditCard, Key, Save, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "security", label: "Security", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "api-keys", label: "API Keys", icon: Key },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSaving(false);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white text-xl font-bold">
                JD
              </div>
              <div>
                <h3 className="font-semibold">John Doe</h3>
                <p className="text-sm text-zinc-400">john@example.com</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Full Name</label>
                <input type="text" defaultValue="John Doe" className="w-full px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input type="email" defaultValue="john@example.com" className="w-full px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Username</label>
                <input type="text" defaultValue="@johndoe" className="w-full px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Bio</label>
                <input type="text" defaultValue="Social media manager & content creator" className="w-full px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
            </div>
          </div>
        );
      case "security":
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Current Password</label>
              <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">New Password</label>
                <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Confirm Password</label>
                <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
            </div>
            <div className="pt-4">
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-zinc-300 text-violet-500 focus:ring-violet-500" />
                <span className="text-sm">Enable two-factor authentication</span>
              </label>
            </div>
          </div>
        );
      case "notifications":
        return (
          <div className="space-y-4">
            {["Post published successfully", "New comment received", "Scheduled post failed", "Account connection expired", "Weekly analytics report"].map((item) => (
              <label key={item} className="flex items-center justify-between p-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all">
                <span className="text-sm">{item}</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-zinc-300 text-violet-500 focus:ring-violet-500" />
              </label>
            ))}
          </div>
        );
      case "billing":
        return (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-violet-500 to-indigo-500 rounded-2xl p-6 text-white">
              <p className="text-sm opacity-80">Current Plan</p>
              <h2 className="text-2xl font-bold mt-1">Free</h2>
              <p className="text-sm opacity-80 mt-1">All features included — no limits</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800">
                <p className="text-sm text-zinc-400">Posts this month</p>
                <p className="text-xl font-bold">128 / Unlimited</p>
              </div>
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800">
                <p className="text-sm text-zinc-400">Connected accounts</p>
                <p className="text-xl font-bold">3 / Unlimited</p>
              </div>
            </div>
          </div>
        );
      case "api-keys":
        return (
          <div className="space-y-4">
            <p className="text-sm text-zinc-500">Manage your API keys for platform integrations</p>
            {["Facebook", "Instagram", "X (Twitter)", "LinkedIn"].map((platform) => (
              <div key={platform} className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800">
                <span className="text-sm font-medium">{platform}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-400 font-mono">sk-••••••••••••••••</span>
                  <button className="text-xs text-violet-500 hover:text-violet-600">Rotate</button>
                </div>
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1">Manage your account settings and preferences</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
                activeTab === tab.id ? "bg-violet-50 dark:bg-violet-950/50 text-violet-600 dark:text-violet-400" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              )}
            >
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800"
      >
        {renderTabContent()}
        <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm font-medium hover:from-violet-600 hover:to-indigo-600 transition-all disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
