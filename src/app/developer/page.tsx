"use client";
import { motion } from "framer-motion";
import { Users, FileText, Globe, CreditCard, Key, Activity, TrendingUp, Server } from "lucide-react";

const stats = [
  { title: "Total Users", value: "1,250", trend: "+12.5%", icon: Users, color: "emerald" },
  { title: "Total Posts", value: "12,840", trend: "+15.3%", icon: FileText, color: "blue" },
  { title: "Connected Platforms", value: "1,890", trend: "+8.2%", icon: Globe, color: "violet" },
  { title: "Active Subs", value: "845", trend: "+5.1%", icon: CreditCard, color: "amber" },
  { title: "API Calls (24h)", value: "45.2K", trend: "-2.1%", icon: Key, color: "rose" },
  { title: "Uptime", value: "99.97%", trend: "+0.02%", icon: Server, color: "emerald" },
];

const recentActivity = [
  { action: "New user registered", user: "alex@example.com", time: "2 min ago" },
  { action: "Post published to Twitter", user: "User #842", time: "15 min ago" },
  { action: "Platform disconnected", user: "Instagram - User #421", time: "1 hour ago" },
  { action: "Subscription upgraded to Pro", user: "sarah@example.com", time: "3 hours ago" },
  { action: "API key generated", user: "dev@example.com", time: "5 hours ago" },
  { action: "Bulk post scheduled", user: "User #156", time: "8 hours ago" },
];

export default function DeveloperOverview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Developer Overview</h1>
        <p className="text-zinc-400 mt-1">Full system control and monitoring</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          const colorMap: Record<string, string> = {
            emerald: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-400",
            blue: "from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-400",
            violet: "from-violet-500/20 to-violet-600/10 border-violet-500/30 text-violet-400",
            amber: "from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-400",
            rose: "from-rose-500/20 to-rose-600/10 border-rose-500/30 text-rose-400",
          };
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-2xl p-4 border bg-gradient-to-br ${colorMap[s.color]} ${s.color === "emerald" || s.color === "blue" ? "" : ""}`}
            >
              <div className="flex items-center justify-between mb-3">
                <Icon className="w-5 h-5" />
                <span className={`text-xs font-medium ${s.trend.startsWith("+") ? "text-emerald-400" : "text-rose-400"}`}>{s.trend}</span>
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{s.title}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-5">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Recent Activity
          </h3>
          <div className="space-y-0">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3 py-2.5 border-b border-zinc-800 last:border-0">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-200">{item.action}</p>
                  <p className="text-xs text-zinc-500 truncate">{item.user}</p>
                </div>
                <span className="text-xs text-zinc-500 flex-shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-5">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Manage Users", href: "/developer/users", desc: "View, search, suspend" },
              { label: "View Posts", href: "/developer/posts", desc: "All user content" },
              { label: "Platforms", href: "/developer/platforms", desc: "Connected accounts" },
              { label: "Subscriptions", href: "/developer/subscriptions", desc: "Plans & billing" },
              { label: "API Keys", href: "/developer/api-keys", desc: "Manage credentials" },
              { label: "System Health", href: "/developer/system", desc: "Monitor & logs" },
            ].map((a) => (
              <a key={a.label} href={a.href}>
                <div className="p-3 rounded-xl bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-all cursor-pointer">
                  <p className="text-sm font-medium text-zinc-200">{a.label}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{a.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
