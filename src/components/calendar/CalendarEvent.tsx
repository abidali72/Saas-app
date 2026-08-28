"use client";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { format } from "date-fns";
import { PLATFORMS, PlatformId } from "@/lib/constants";
import { cn, truncate } from "@/lib/utils";

interface CalendarEventProps {
  post: {
    id: string;
    content: string;
    platform: PlatformId;
    scheduledAt: Date;
  };
  compact?: boolean;
}

export default function CalendarEvent({ post, compact }: CalendarEventProps) {
  const platform = PLATFORMS.find((p) => p.id === post.platform);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "group relative cursor-pointer rounded-xl border-l-4 bg-white dark:bg-zinc-800 p-2 hover:shadow-md transition-all",
        compact ? "text-[10px]" : "text-xs"
      )}
      style={{ borderLeftColor: platform?.color || "#888" }}
    >
      <div className="flex items-center gap-1 text-zinc-400 mb-0.5">
        <Clock className="w-3 h-3" />
        <span>{format(post.scheduledAt, "h:mm a")}</span>
        <span className="ml-auto font-medium" style={{ color: platform?.color }}>
          {platform?.name}
        </span>
      </div>
      <p className="text-zinc-700 dark:text-zinc-300 leading-tight">
        {compact ? truncate(post.content, 40) : truncate(post.content, 80)}
      </p>
    </motion.div>
  );
}
