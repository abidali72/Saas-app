"use client";
import { useMemo } from "react";
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth, isToday } from "date-fns";
import { cn } from "@/lib/utils";
import CalendarEvent from "./CalendarEvent";
import { PlatformId } from "@/lib/constants";

interface Post {
  id: string;
  content: string;
  platform: PlatformId;
  scheduledAt: Date;
}

interface CalendarGridProps {
  currentDate: Date;
  posts: Post[];
  onDateClick: (date: Date) => void;
}

export default function CalendarGrid({ currentDate, posts }: CalendarGridProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calStart = startOfWeek(monthStart);
  const calEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calStart, end: calEnd });

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Bolt Optimization: Pre-group posts by date string (yyyy-MM-dd) using a Map.
  // This reduces day lookups from O(N * M) down to O(N + M), avoiding repeated array filter scans across calendar cells.
  const postsByDate = useMemo(() => {
    const map = new Map<string, Post[]>();
    for (const post of posts) {
      const key = format(new Date(post.scheduledAt), "yyyy-MM-dd");
      const list = map.get(key);
      if (list) {
        list.push(post);
      } else {
        map.set(key, [post]);
      }
    }
    return map;
  }, [posts]);

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
      <div className="grid grid-cols-7 border-b border-zinc-200 dark:border-zinc-800">
        {dayNames.map((day) => (
          <div key={day} className="p-3 text-center text-xs font-medium text-zinc-400">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((day) => {
          const dateKey = format(day, "yyyy-MM-dd");
          const dayPosts = postsByDate.get(dateKey) || [];
          return (
            <div
              key={day.toISOString()}
              className={cn(
                "min-h-[100px] p-2 border-b border-r border-zinc-100 dark:border-zinc-800 transition-all",
                !isSameMonth(day, currentDate) && "bg-zinc-50/50 dark:bg-zinc-800/30",
                isToday(day) && "bg-violet-50/50 dark:bg-violet-950/20"
              )}
            >
              <div className={cn(
                "text-xs font-medium mb-1 w-6 h-6 flex items-center justify-center rounded-full",
                isToday(day) && "bg-violet-500 text-white"
              )}>
                {format(day, "d")}
              </div>
              <div className="space-y-1">
                {dayPosts.slice(0, 3).map((post) => (
                  <CalendarEvent key={post.id} post={post} compact />
                ))}
                {dayPosts.length > 3 && (
                  <div className="text-[10px] text-zinc-400 font-medium px-1">
                    +{dayPosts.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
