"use client";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const data = [
  { name: "Facebook", value: 15200, color: "#1877F2" },
  { name: "Instagram", value: 18900, color: "#E4405F" },
  { name: "Twitter", value: 8900, color: "#000000" },
  { name: "LinkedIn", value: 6500, color: "#0A66C2" },
  { name: "TikTok", value: 34500, color: "#000000" },
  { name: "YouTube", value: 8900, color: "#FF0000" },
];

export default function PlatformBreakdown() {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
      <h3 className="font-semibold mb-1">Platform Breakdown</h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">Reach distribution by platform</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
