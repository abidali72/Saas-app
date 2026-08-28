"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const planData = [
  { name: "Free", users: 405, color: "#8B5CF6" },
  { name: "Pro", users: 320, color: "#10B981" },
  { name: "Enterprise", users: 125, color: "#F59E0B" },
];

const revenueData = Array.from({ length: 12 }, (_, i) => ({
  month: new Date(2026, i).toLocaleDateString("en-US", { month: "short" }),
  revenue: Math.floor(Math.random() * 10000) + 5000,
}));

export default function AdminSubscriptionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Subscriptions</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1">Manage plans and view revenue metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {planData.map((plan) => (
          <div key={plan.name} className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
            <h3 className="font-semibold">{plan.name}</h3>
            <p className="text-3xl font-bold mt-2" style={{ color: plan.color }}>{plan.users}</p>
            <p className="text-sm text-zinc-400 mt-1">active users</p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
        <h3 className="font-semibold mb-4">Monthly Revenue (Projected)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:opacity-20" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", backgroundColor: "white" }} />
              <Bar dataKey="revenue" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
