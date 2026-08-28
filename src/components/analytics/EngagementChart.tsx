"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = Array.from({ length: 14 }, (_, i) => ({
  date: new Date(Date.now() - (13 - i) * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  likes: Math.floor(Math.random() * 200) + 50,
  comments: Math.floor(Math.random() * 50) + 10,
  shares: Math.floor(Math.random() * 40) + 5,
}));

export default function EngagementChart() {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
      <h3 className="font-semibold mb-1">Engagement Overview</h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">Daily likes, comments, and shares</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:opacity-20" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9ca3af" />
            <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", backgroundColor: "white" }} />
            <Legend />
            <Bar dataKey="likes" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="comments" fill="#10B981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="shares" fill="#F59E0B" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
