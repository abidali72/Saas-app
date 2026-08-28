"use client";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { format } from "date-fns";
import { PLATFORMS, PlatformId } from "@/lib/constants";
import Link from "next/link";

interface CalendarToolbarProps {
  currentDate: Date;
  view: "month" | "week" | "day";
  onViewChange: (view: "month" | "week" | "day") => void;
  onPrev: () => void;
  onNext: () => void;
  platformFilter: PlatformId | "all";
  onPlatformFilterChange: (platform: PlatformId | "all") => void;
}

export default function CalendarToolbar({ currentDate, view, onViewChange, onPrev, onNext, platformFilter, onPlatformFilterChange }: CalendarToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-3">
        <button onClick={onPrev} className="p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-semibold min-w-[180px] text-center">
          {format(currentDate, "MMMM yyyy")}
        </h2>
        <button onClick={onNext} className="p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex bg-zinc-100 dark:bg-zinc-800 rounded-xl p-1">
          {(["month", "week", "day"] as const).map((v) => (
            <button
              key={v}
              onClick={() => onViewChange(v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${view === v ? "bg-white dark:bg-zinc-700 shadow-sm" : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"}`}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>

        <select
          value={platformFilter}
          onChange={(e) => onPlatformFilterChange(e.target.value as PlatformId | "all")}
          className="px-3 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-xs font-medium border-0 focus:outline-none focus:ring-2 focus:ring-violet-500"
        >
          <option value="all">All Platforms</option>
          {PLATFORMS.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>

        <Link
          href="/create"
          className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-violet-500 to-indigo-500 text-white rounded-xl text-xs font-medium hover:from-violet-600 hover:to-indigo-600 transition-all"
        >
          <Plus className="w-4 h-4" /> New Post
        </Link>
      </div>
    </div>
  );
}
