"use client";
import { motion } from "framer-motion";
import { Users, CreditCard, BarChart3, Activity, TrendingUp, Globe } from "lucide-react";
import StatsCard from "@/components/dashboard/StatsCard";
import Link from "next/link";

const stats = [
  { title: "Total Users", value: 1250, trend: 12.5, icon: <Users className="w-5 h-5" />, color: "violet" as const },
  { title: "Active Subscriptions", value: 845, trend: 8.2, icon: <CreditCard className="w-5 h-5" />, color: "blue" as const },
  { title: "Posts Created", value: 12840, trend: 15.3, icon: <BarChart3 className="w-5 h-5" />, color: "green" as const },
  { title: "API Calls (24h)", value: 45230, trend: -2.1, icon: <Activity className="w-5 h-5" />, color: "orange" as const },
];

const quickLinks = [
  { href: "/admin/users", label: "User Management", desc: "View, search, and manage users", icon: Users },
  { href: "/admin/subscriptions", label: "Subscriptions", desc: "Manage plans and billing", icon: CreditCard },
];

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1">System overview and management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <StatsCard {...s} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href}>
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-xl flex items-center justify-center text-white">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{link.label}</h3>
                    <p className="text-sm text-zinc-500 mt-1">{link.desc}</p>
                  </div>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800">
        <h3 className="font-semibold mb-4">System Health</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Server Status", value: "Operational", color: "text-emerald-500" },
            { label: "API Latency", value: "45ms avg", color: "text-emerald-500" },
            { label: "Uptime (30d)", value: "99.97%", color: "text-emerald-500" },
          ].map((item) => (
            <div key={item.label} className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800">
              <p className="text-sm text-zinc-400">{item.label}</p>
              <p className={`text-lg font-bold mt-1 ${item.color}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
