"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Key, Copy, Eye, EyeOff, Plus, Trash2, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const platforms = [
  "Twitter", "LinkedIn", "Instagram", "Facebook", "YouTube", "TikTok",
  "Pinterest", "Snapchat", "Reddit", "Tumblr", "Medium",
];

const allKeys = Array.from({ length: 15 }, (_, i) => ({
  id: `key-${i + 1}`,
  name: `${platforms[i % platforms.length]} ${i < platforms.length ? "Production" : "Development"}`,
  platform: platforms[i % platforms.length],
  key: `sk_${Math.random().toString(36).substring(2, 34)}`,
  createdBy: `User ${(i % 10) + 1}`,
  createdAt: new Date(Date.now() - Math.random() * 90 * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
  lastUsed: i % 3 === 0 ? "Never" : new Date(Date.now() - Math.random() * 30 * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  active: i % 7 !== 0,
}));

export default function DevApiKeysPage() {
  const [search, setSearch] = useState("");
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set());

  const filtered = allKeys.filter((k) =>
    k.name.toLowerCase().includes(search.toLowerCase()) ||
    k.platform.toLowerCase().includes(search.toLowerCase()) ||
    k.key.includes(search)
  );

  const toggleVisible = (id: string) => {
    setVisibleKeys((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const copyToClipboard = (key: string) => {
    navigator.clipboard.writeText(key);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">API Keys</h1>
          <p className="text-zinc-400 mt-1">{filtered.length} API keys across all users</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-black rounded-xl text-sm font-medium transition-all">
          <Plus className="w-4 h-4" />
          Generate Key
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search API keys..."
          className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-100 placeholder-zinc-500"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((apiKey, i) => (
          <motion.div
            key={apiKey.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className={cn(
              "bg-zinc-900 rounded-2xl border p-4 transition-all",
              apiKey.active ? "border-zinc-800 hover:border-zinc-700" : "border-zinc-800/50 opacity-50"
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Key className="w-4 h-4 text-emerald-400" />
                  <h3 className="font-medium text-zinc-200">{apiKey.name}</h3>
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full",
                    apiKey.active ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                  )}>
                    {apiKey.active ? "Active" : "Revoked"}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <code className="text-xs bg-zinc-800 px-2 py-1 rounded-lg text-zinc-400 font-mono">
                    {visibleKeys.has(apiKey.id) ? apiKey.key : `${apiKey.key.substring(0, 12)}...${apiKey.key.substring(apiKey.key.length - 4)}`}
                  </code>
                  <button onClick={() => toggleVisible(apiKey.id)} className="p-1 rounded hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300 transition-all">
                    {visibleKeys.has(apiKey.id) ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <button onClick={() => copyToClipboard(apiKey.key)} className="p-1 rounded hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300 transition-all">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs text-zinc-500">
                  <span>Platform: {apiKey.platform}</span>
                  <span>Created by: {apiKey.createdBy}</span>
                  <span>Created: {apiKey.createdAt}</span>
                  <span>Last used: {apiKey.lastUsed}</span>
                </div>
              </div>
              <button className="p-2 rounded-lg hover:bg-red-950/30 text-zinc-500 hover:text-red-400 transition-all flex-shrink-0" title="Revoke key">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
