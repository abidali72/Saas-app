"use client";
import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, Target, Clock } from "lucide-react";

const suggestions = [
  { icon: Clock, title: "Best Time to Post", description: "Your audience is most active on Tuesdays at 6 PM", color: "text-violet-500", bg: "bg-violet-50 dark:bg-violet-950/30" },
  { icon: TrendingUp, title: "Content Strategy", description: "Videos get 3x more engagement than images on Instagram", color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  { icon: Target, title: "Growth Opportunity", description: "Your LinkedIn reach is growing 40% — increase posting frequency", color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/30" },
  { icon: Lightbulb, title: "Hashtag Performance", description: "Posts with 3-5 hashtags perform 2x better on Twitter", color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-950/30" },
];

export default function AISuggestions() {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
      <h3 className="font-semibold mb-4">AI Insights</h3>
      <div className="space-y-3">
        {suggestions.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`flex items-start gap-3 p-3 rounded-xl ${s.bg}`}
          >
            <div className={`p-2 rounded-lg ${s.bg}`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{s.title}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{s.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
