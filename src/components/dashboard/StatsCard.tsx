"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  trend?: number;
  icon: React.ReactNode;
  color?: string;
}

export default function StatsCard({ title, value, prefix = "", suffix = "", trend, icon, color = "violet" }: StatsCardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  const colorMap: Record<string, string> = {
    violet: "from-violet-500 to-purple-500",
    blue: "from-blue-500 to-cyan-500",
    green: "from-emerald-500 to-teal-500",
    orange: "from-orange-500 to-amber-500",
    pink: "from-pink-500 to-rose-500",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="relative overflow-hidden bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all"
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-zinc-400">{prefix}</span>
            <span className="text-2xl font-bold">{displayValue.toLocaleString()}</span>
            <span className="text-xs text-zinc-400">{suffix}</span>
          </div>
          {trend !== undefined && (
            <div className={cn("flex items-center gap-1 text-xs font-medium", trend >= 0 ? "text-emerald-500" : "text-red-500")}>
              {trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {Math.abs(trend)}% vs last month
            </div>
          )}
        </div>
        <div className={cn("w-10 h-10 bg-gradient-to-br rounded-xl flex items-center justify-center text-white", colorMap[color] || colorMap.violet)}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
}
