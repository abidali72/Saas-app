"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Save, Bell, Shield, Palette, Globe, Mail, Webhook, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

type DevSetting = {
  category: string;
  icon: any;
  items: { label: string; description: string; type: "toggle" | "select" | "text" | "number"; value: string | boolean; options?: string[] }[];
};

const settings: DevSetting[] = [
  {
    category: "Notifications",
    icon: Bell,
    items: [
      { label: "Error Alerts", description: "Email when system errors occur", type: "toggle", value: true },
      { label: "Deployment Notifications", description: "Notify on new deployments", type: "toggle", value: true },
      { label: "Usage Reports", description: "Weekly usage summary", type: "toggle", value: false },
      { label: "Alert Email", description: "Email for system alerts", type: "text", value: "dev@socialsync.app" },
    ],
  },
  {
    category: "Security",
    icon: Shield,
    items: [
      { label: "Require 2FA for Admins", description: "Enforce two-factor authentication", type: "toggle", value: true },
      { label: "Session Timeout", description: "Auto-logout after inactivity", type: "select", value: "30min", options: ["15min", "30min", "1hr", "4hr", "8hr"] },
      { label: "Max Login Attempts", description: "Lock account after failed attempts", type: "number", value: "5" },
    ],
  },
  {
    category: "Appearance",
    icon: Palette,
    items: [
      { label: "Developer Theme", description: "Use dark mode for developer panel", type: "toggle", value: true },
      { label: "Compact Mode", description: "Show more content per page", type: "toggle", value: false },
      { label: "Items Per Page", description: "Default pagination count", type: "select", value: "25", options: ["10", "25", "50", "100"] },
    ],
  },
  {
    category: "API & Webhooks",
    icon: Webhook,
    items: [
      { label: "Webhook URL", description: "Endpoint for system events", type: "text", value: "https://hooks.socialsync.app/events" },
      { label: "Webhook Secret", description: "HMAC signature verification", type: "text", value: "whsec_********************" },
      { label: "Rate Limit (req/min)", description: "API rate limit per key", type: "number", value: "1000" },
    ],
  },
  {
    category: "Logging",
    icon: Terminal,
    items: [
      { label: "Error Log Level", description: "Minimum level to capture", type: "select", value: "warn", options: ["debug", "info", "warn", "error"] },
      { label: "Log Retention (days)", description: "Keep logs for X days", type: "number", value: "30" },
      { label: "Capture Request Body", description: "Log incoming request payloads", type: "toggle", value: false },
    ],
  },
];

export default function DevSettingsPage() {
  const [values, setValues] = useState<Record<string, string | boolean>>(() => {
    const initial: Record<string, string | boolean> = {};
    settings.forEach((cat) =>
      cat.items.forEach((item) => {
        initial[item.label] = item.value;
      })
    );
    return initial;
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Developer Settings</h1>
          <p className="text-zinc-400 mt-1">Configure developer panel preferences</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-black rounded-xl text-sm font-medium transition-all"
        >
          <Save className="w-4 h-4" />
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      <div className="space-y-4">
        {settings.map((category) => {
          const CatIcon = category.icon;
          return (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-800 bg-zinc-800/30">
                <CatIcon className="w-5 h-5 text-emerald-400" />
                <h3 className="font-semibold text-zinc-200">{category.category}</h3>
              </div>
              <div className="divide-y divide-zinc-800">
                {category.items.map((item) => (
                  <div key={item.label} className="flex items-center justify-between px-5 py-3.5">
                    <div>
                      <p className="text-sm font-medium text-zinc-200">{item.label}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{item.description}</p>
                    </div>
                    {item.type === "toggle" ? (
                      <button
                        onClick={() =>
                          setValues((prev) => ({ ...prev, [item.label]: !prev[item.label] as boolean }))
                        }
                        className={cn(
                          "w-10 h-5.5 rounded-full transition-all relative flex-shrink-0",
                          (values[item.label] as boolean) ? "bg-emerald-500" : "bg-zinc-700"
                        )}
                      >
                        <div
                          className={cn(
                            "w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all",
                            (values[item.label] as boolean) ? "left-5" : "left-0.5"
                          )}
                        />
                      </button>
                    ) : item.type === "select" ? (
                      <select
                        value={values[item.label] as string}
                        onChange={(e) => setValues((prev) => ({ ...prev, [item.label]: e.target.value }))}
                        className="px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-lg text-xs text-zinc-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        {item.options?.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={item.type}
                        value={values[item.label] as string}
                        onChange={(e) => setValues((prev) => ({ ...prev, [item.label]: e.target.value }))}
                        className="px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-lg text-xs text-zinc-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-48 text-right"
                      />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
