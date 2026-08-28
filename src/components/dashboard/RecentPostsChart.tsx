"use client";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = Array.from({ length: 14 }, (_, i) => ({
  date: new Date(Date.now() - (13 - i) * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  facebook: Math.floor(Math.random() * 400) + 100,
  instagram: Math.floor(Math.random() * 600) + 200,
  twitter: Math.floor(Math.random() * 300) + 50,
  linkedin: Math.floor(Math.random() * 200) + 50,
}));

export default function RecentPostsChart() {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
      <h3 className="font-semibold mb-1">Post Performance</h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">Engagement over the last 14 days</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="facebook" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#1877F2" stopOpacity={0.3}/><stop offset="95%" stopColor="#1877F2" stopOpacity={0}/></linearGradient>
              <linearGradient id="instagram" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#E4405F" stopOpacity={0.3}/><stop offset="95%" stopColor="#E4405F" stopOpacity={0}/></linearGradient>
              <linearGradient id="twitter" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#000000" stopOpacity={0.3}/><stop offset="95%" stopColor="#000000" stopOpacity={0}/></linearGradient>
              <linearGradient id="linkedin" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0A66C2" stopOpacity={0.3}/><stop offset="95%" stopColor="#0A66C2" stopOpacity={0}/></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:opacity-20" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9ca3af" />
            <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", backgroundColor: "white" }} />
            <Legend />
            <Area type="monotone" dataKey="facebook" stroke="#1877F2" fill="url(#facebook)" strokeWidth={2} />
            <Area type="monotone" dataKey="instagram" stroke="#E4405F" fill="url(#instagram)" strokeWidth={2} />
            <Area type="monotone" dataKey="twitter" stroke="#000000" fill="url(#twitter)" strokeWidth={2} />
            <Area type="monotone" dataKey="linkedin" stroke="#0A66C2" fill="url(#linkedin)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
