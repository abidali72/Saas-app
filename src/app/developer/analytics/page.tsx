"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Users, BarChart3, Globe } from "lucide-react";

const monthlyUsers = Array.from({ length: 12 }, (_, i) => ({
  month: new Date(2025, i).toLocaleDateString("en-US", { month: "short" }),
  users: Math.floor(Math.random() * 500) + 200,
  posts: Math.floor(Math.random() * 3000) + 500,
}));

const platformBreakdown = [
  { name: "Twitter", value: 28, color: "#1DA1F2" },
  { name: "LinkedIn", value: 18, color: "#0A66C2" },
  { name: "Instagram", value: 22, color: "#E4405F" },
  { name: "Facebook", value: 15, color: "#1877F2" },
  { name: "YouTube", value: 10, color: "#FF0000" },
  { name: "Others", value: 7, color: "#8B5CF6" },
];

const planRevenue = Array.from({ length: 12 }, (_, i) => ({
  month: new Date(2025, i).toLocaleDateString("en-US", { month: "short" }),
  revenue: Math.floor(Math.random() * 15000) + 5000,
}));

export default function DevAnalyticsPage() {
  const [chartView, setChartView] = useState<"users" | "posts">("users");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Platform Analytics</h1>
        <p className="text-zinc-400 mt-1">High-level metrics across the entire platform</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: "1,250", change: "+12.5%", icon: Users, color: "emerald" },
          { label: "Total Posts", value: "12,840", change: "+15.3%", icon: BarChart3, color: "blue" },
          { label: "Platforms Connected", value: "1,890", change: "+8.2%", icon: Globe, color: "violet" },
          { label: "Avg Engagement", value: "4.2%", change: "+0.8%", icon: TrendingUp, color: "amber" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-zinc-900 rounded-2xl p-4 border border-zinc-800"
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-5 h-5 text-zinc-400" />
                <span className="text-xs text-emerald-400">{stat.change}</span>
              </div>
              <p className="text-2xl font-bold text-zinc-100">{stat.value}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-zinc-200">Growth Trends</h3>
            <div className="flex items-center gap-1 bg-zinc-800 rounded-lg p-0.5">
              <button
                onClick={() => setChartView("users")}
                className={`px-3 py-1 text-xs rounded-md transition-all ${chartView === "users" ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-zinc-200"}`}
              >
                Users
              </button>
              <button
                onClick={() => setChartView("posts")}
                className={`px-3 py-1 text-xs rounded-md transition-all ${chartView === "posts" ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-zinc-200"}`}
              >
                Posts
              </button>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyUsers}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#71717a" }} />
                <YAxis tick={{ fontSize: 11, fill: "#71717a" }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a", borderRadius: 12, color: "#e4e4e7" }}
                />
                <Line
                  type="monotone"
                  dataKey={chartView}
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: "#10b981", r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-5">
          <h3 className="font-semibold mb-4 text-zinc-200">Platform Distribution</h3>
          <div className="h-72 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={platformBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {platformBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a", borderRadius: 12, color: "#e4e4e7" }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 flex-shrink-0">
              {platformBreakdown.map((p) => (
                <div key={p.name} className="flex items-center gap-2 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="text-zinc-400">{p.name}</span>
                  <span className="text-zinc-200">{p.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-5">
        <h3 className="font-semibold mb-4 text-zinc-200">Revenue Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={planRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#71717a" }} />
              <YAxis tick={{ fontSize: 11, fill: "#71717a" }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a", borderRadius: 12, color: "#e4e4e7" }}
              />
              <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
