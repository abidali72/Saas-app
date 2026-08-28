"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Globe, CheckCircle, XCircle, ExternalLink, Trash2, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const platforms = [
  "Twitter", "LinkedIn", "Instagram", "Facebook", "YouTube", "TikTok",
  "Pinterest", "Snapchat", "Threads", "Reddit", "Tumblr", "Vimeo",
  "Dailymotion", "Behance", "Dribbble", "Medium", "Imgur", "Flickr",
];

const allConnections = Array.from({ length: 60 }, (_, i) => ({
  id: `conn-${i + 1}`,
  platform: platforms[i % platforms.length],
  username: `user_${(i % 20) + 1}_${platforms[i % platforms.length].toLowerCase()}`,
  displayName: `User ${(i % 20) + 1}`,
  userId: `user-${(i % 20) + 1}`,
  status: i % 7 === 0 ? "expired" : i % 11 === 0 ? "error" : "connected",
  connectedAt: new Date(Date.now() - Math.random() * 120 * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
  postsPublished: Math.floor(Math.random() * 150),
  lastActive: new Date(Date.now() - Math.random() * 30 * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
}));

const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
  connected: { icon: CheckCircle, color: "text-emerald-400 bg-emerald-500/10", label: "Connected" },
  expired: { icon: XCircle, color: "text-amber-400 bg-amber-500/10", label: "Expired" },
  error: { icon: XCircle, color: "text-red-400 bg-red-500/10", label: "Error" },
};

export default function DevPlatformsPage() {
  const [search, setSearch] = useState("");
  const [platformFilter, setPlatformFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = allConnections.filter((c) => {
    const matchesSearch = c.username.toLowerCase().includes(search.toLowerCase()) || c.displayName.toLowerCase().includes(search.toLowerCase());
    const matchesPlatform = platformFilter === "all" || c.platform === platformFilter;
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    return matchesSearch && matchesPlatform && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Platform Connections</h1>
        <p className="text-zinc-400 mt-1">{filtered.length} connected accounts across all users</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by username or display name..."
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-100 placeholder-zinc-500"
          />
        </div>
        <select
          value={platformFilter}
          onChange={(e) => setPlatformFilter(e.target.value)}
          className="px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-300"
        >
          <option value="all">All Platforms</option>
          {platforms.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-300"
        >
          <option value="all">All Status</option>
          <option value="connected">Connected</option>
          <option value="expired">Expired</option>
          <option value="error">Error</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((conn, i) => {
          const st = statusConfig[conn.status];
          const StIcon = st.icon;
          return (
            <motion.div
              key={conn.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              className="bg-zinc-900 rounded-2xl border border-zinc-800 p-4 hover:border-zinc-700 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-400">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-200">{conn.platform}</p>
                    <p className="text-xs text-zinc-500">@{conn.username}</p>
                  </div>
                </div>
                <span className={cn("text-xs px-2 py-0.5 rounded-full flex items-center gap-1", st.color)}>
                  <StIcon className="w-3 h-3" />
                  {st.label}
                </span>
              </div>
              <div className="space-y-1 text-xs text-zinc-500">
                <p>User: {conn.displayName}</p>
                <p>Posts: {conn.postsPublished}</p>
                <p>Connected: {conn.connectedAt}</p>
                <p>Last active: {conn.lastActive}</p>
              </div>
              <div className="flex items-center gap-1 mt-3 pt-3 border-t border-zinc-800">
                <button className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-emerald-400 transition-all" title="View analytics">
                  <BarChart3 className="w-3.5 h-3.5" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-blue-400 transition-all" title="View user">
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-red-950/30 text-zinc-500 hover:text-red-400 transition-all ml-auto" title="Disconnect">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
