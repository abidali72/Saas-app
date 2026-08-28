"use client";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AgentStatsCardProps {
  title: string;
  value: string | number;
  suffix?: string;
  icon: React.ReactNode;
  trend?: number;
  color: "violet" | "blue" | "green" | "emerald" | "orange" | "red";
}

const colorMap: Record<string, string> = {
  violet: "from-violet-500/10 to-indigo-500/10 border-violet-200/50 dark:border-violet-800/50",
  blue: "from-blue-500/10 to-cyan-500/10 border-blue-200/50 dark:border-blue-800/50",
  green: "from-emerald-500/10 to-teal-500/10 border-emerald-200/50 dark:border-emerald-800/50",
  emerald: "from-emerald-500/10 to-green-500/10 border-emerald-200/50 dark:border-emerald-800/50",
  orange: "from-orange-500/10 to-amber-500/10 border-orange-200/50 dark:border-orange-800/50",
  red: "from-red-500/10 to-rose-500/10 border-red-200/50 dark:border-red-800/50",
};

const iconColorMap: Record<string, string> = {
  violet: "text-violet-600 dark:text-violet-400",
  blue: "text-blue-600 dark:text-blue-400",
  green: "text-emerald-600 dark:text-emerald-400",
  emerald: "text-emerald-600 dark:text-emerald-400",
  orange: "text-orange-600 dark:text-orange-400",
  red: "text-red-600 dark:text-red-400",
};

export default function AgentStatsCard({ title, value, suffix, icon, trend, color }: AgentStatsCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={cn("bg-white dark:bg-zinc-900 rounded-2xl p-5 border bg-gradient-to-br shadow-sm", colorMap[color])}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">{title}</span>
        <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center bg-white dark:bg-zinc-800 shadow-sm", iconColorMap[color])}>
          {icon}
        </div>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-2xl font-bold">{value}{suffix}</span>
        {trend !== undefined && trend !== 0 && (
          <div className={cn("flex items-center gap-0.5 text-xs font-medium mb-1", trend > 0 ? "text-emerald-500" : "text-red-500")}>
            {trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
    </motion.div>
  );
}
