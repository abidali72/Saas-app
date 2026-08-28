"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, CreditCard, Users, TrendingUp, DollarSign, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type PlanName = "free" | "pro" | "enterprise";

interface Subscriber {
  id: string;
  name: string;
  plan: PlanName;
  status: string;
  amount: number;
  startedAt: string;
  renewsAt: string;
}

const planInfo: Record<PlanName, { users: number; revenue: number; price: number }> = {
  free: { users: 405, revenue: 0, price: 0 },
  pro: { users: 320, revenue: 320 * 29, price: 29 },
  enterprise: { users: 125, revenue: 125 * 99, price: 99 },
};

const allSubscribers: Subscriber[] = Array.from({ length: 60 }, (_, i) => ({
  id: `sub-${i + 1}`,
  name: `User ${i + 1}`,
  plan: (i % 3 === 0 ? "free" : i % 3 === 1 ? "pro" : "enterprise") as PlanName,
  status: i % 8 === 0 ? "past_due" : i % 12 === 0 ? "canceled" : "active",
  amount: i % 3 === 0 ? 0 : i % 3 === 1 ? 29 : 99,
  startedAt: new Date(Date.now() - Math.random() * 180 * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
  renewsAt: new Date(Date.now() + Math.random() * 30 * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
}));

const totalMonthly = Object.values(planInfo).reduce((sum, p) => sum + p.revenue, 0);

export default function DevSubscriptionsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [planFilter, setPlanFilter] = useState<string>("all");
  const perPage = 10;

  const filtered = allSubscribers.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesPlan = planFilter === "all" || s.plan === planFilter;
    return matchesSearch && matchesPlan;
  });

  const subscribers = filtered.slice(page * perPage, (page + 1) * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const planColors: Record<PlanName, string> = {
    free: "bg-zinc-500/10 text-zinc-400",
    pro: "bg-blue-500/10 text-blue-400",
    enterprise: "bg-amber-500/10 text-amber-400",
  };

  const statusColors: Record<string, string> = {
    active: "text-emerald-400",
    past_due: "text-amber-400",
    canceled: "text-red-400",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Subscriptions</h1>
        <p className="text-zinc-400 mt-1">Manage plans and billing</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(planInfo).map(([plan, data], i) => (
          <motion.div
            key={plan}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={cn(
              "rounded-2xl p-5 border",
              plan === "free" ? "bg-zinc-900 border-zinc-800" : plan === "pro" ? "bg-zinc-900 border-blue-500/30" : "bg-zinc-900 border-amber-500/30"
            )}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold capitalize text-zinc-200">{plan}</h3>
              <CreditCard className={cn("w-4 h-4", plan === "free" ? "text-zinc-500" : plan === "pro" ? "text-blue-400" : "text-amber-400")} />
            </div>
            <p className="text-3xl font-bold text-zinc-100">${data.price}<span className="text-sm font-normal text-zinc-500">/mo</span></p>
            <div className="mt-3 space-y-1 text-sm text-zinc-400">
              <p className="flex items-center gap-2"><Users className="w-3.5 h-3.5" /> {data.users} users</p>
              <p className="flex items-center gap-2"><DollarSign className="w-3.5 h-3.5" /> ${data.revenue}/mo revenue</p>
            </div>
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl p-5 border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-emerald-600/5"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-emerald-400">Total MRR</h3>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-3xl font-bold text-emerald-400">${totalMonthly.toLocaleString()}</p>
          <p className="mt-3 text-sm text-emerald-400/70">Monthly Recurring Revenue</p>
        </motion.div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            placeholder="Search subscribers..."
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-100 placeholder-zinc-500"
          />
        </div>
        <select
          value={planFilter}
          onChange={(e) => { setPlanFilter(e.target.value); setPage(0); }}
          className="px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-300"
        >
          <option value="all">All Plans</option>
          <option value="free">Free</option>
          <option value="pro">Pro</option>
          <option value="enterprise">Enterprise</option>
        </select>
      </div>

      <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-800/50">
                <th className="text-left py-3 px-4 font-medium text-zinc-400">User</th>
                <th className="text-left py-3 px-4 font-medium text-zinc-400">Plan</th>
                <th className="text-left py-3 px-4 font-medium text-zinc-400">Status</th>
                <th className="text-left py-3 px-4 font-medium text-zinc-400">Amount</th>
                <th className="text-left py-3 px-4 font-medium text-zinc-400">Started</th>
                <th className="text-left py-3 px-4 font-medium text-zinc-400">Renews</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((sub) => (
                <tr key={sub.id} className="border-b border-zinc-800 hover:bg-zinc-800/30 transition-all">
                  <td className="py-3 px-4 font-medium text-zinc-200">{sub.name}</td>
                  <td className="py-3 px-4">
                    <span className={cn("text-xs px-2 py-0.5 rounded-full", planColors[sub.plan])}>{sub.plan}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={cn("capitalize", statusColors[sub.status])}>{sub.status.replace("_", " ")}</span>
                  </td>
                  <td className="py-3 px-4 text-zinc-300">${sub.amount}/mo</td>
                  <td className="py-3 px-4 text-zinc-500">{sub.startedAt}</td>
                  <td className="py-3 px-4 text-zinc-500">{sub.renewsAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 border-t border-zinc-800">
          <span className="text-xs text-zinc-500">Page {page + 1} of {totalPages}</span>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="p-1.5 rounded-lg hover:bg-zinc-800 disabled:opacity-30 text-zinc-400">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page >= totalPages - 1} className="p-1.5 rounded-lg hover:bg-zinc-800 disabled:opacity-30 text-zinc-400">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
