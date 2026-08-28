"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Send, CalendarDays, Sparkles } from "lucide-react";

interface ScheduleSelectorProps {
  postNow: boolean;
  scheduleAt: Date | null;
  onPostNowChange: (now: boolean) => void;
  onScheduleChange: (date: Date | null) => void;
}

export default function ScheduleSelector({ postNow, scheduleAt, onPostNowChange, onScheduleChange }: ScheduleSelectorProps) {
  const [showBestTimes, setShowBestTimes] = useState(false);

  const bestTimes = [
    { platform: "Facebook", time: "Wed 1-3 PM" },
    { platform: "Instagram", time: "Tue 11 AM-12 PM" },
    { platform: "Twitter", time: "Mon-Fri 8-10 AM" },
    { platform: "LinkedIn", time: "Tue-Thu 10 AM-12 PM" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => { onPostNowChange(true); onScheduleChange(null); }}
          className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${postNow ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30" : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300"}`}
        >
          <Send className={`w-5 h-5 ${postNow ? "text-violet-500" : "text-zinc-400"}`} />
          <span className="text-sm font-medium">Post Now</span>
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onPostNowChange(false)}
          className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${!postNow ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30" : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300"}`}
        >
          <CalendarDays className={`w-5 h-5 ${!postNow ? "text-violet-500" : "text-zinc-400"}`} />
          <span className="text-sm font-medium">Schedule</span>
        </motion.button>
      </div>

      {!postNow && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <input
            type="datetime-local"
            value={scheduleAt ? new Date(scheduleAt.getTime() - scheduleAt.getTimezoneOffset() * 60000).toISOString().slice(0, 16) : ""}
            onChange={(e) => onScheduleChange(new Date(e.target.value))}
            className="w-full px-4 py-3 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
          />

          <div>
            <button
              onClick={() => setShowBestTimes(!showBestTimes)}
              className="flex items-center gap-2 text-xs text-violet-500 hover:text-violet-600 font-medium"
            >
              <Sparkles className="w-3 h-3" />
              Show best times to post
            </button>
            {showBestTimes && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-2 grid grid-cols-2 gap-2"
              >
                {bestTimes.map((bt) => (
                  <div key={bt.platform} className="px-3 py-2 bg-zinc-50 dark:bg-zinc-800 rounded-lg text-xs">
                    <span className="font-medium">{bt.platform}</span>
                    <span className="text-zinc-400 ml-1">{bt.time}</span>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
