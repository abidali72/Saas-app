"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CalendarDays, Clock, Sparkles } from "lucide-react";
import { usePostOnceStore } from "@/store/postonce";
import { cn } from "@/lib/utils";

export default function SchedulePanel() {
    const { scheduleMode, setScheduleMode, scheduledDate, setScheduledDate } = usePostOnceStore();

    const bestTimes = [
        { platform: "Instagram", time: "Tue 11 AM - 1 PM" },
        { platform: "TikTok", time: "Tue-Thu 1-3 PM" },
        { platform: "YouTube", time: "Thu-Fri 2-4 PM" },
        { platform: "Facebook", time: "Wed 1-3 PM" },
        { platform: "Threads", time: "Mon-Wed 9-11 AM" },
    ];

    return (
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-violet-400" />
                <p className="text-sm font-semibold text-zinc-200">Schedule</p>
            </div>
            <div className="flex gap-2">
                <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={() => { setScheduleMode("now"); setScheduledDate(null); }} className={cn("flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all", scheduleMode === "now" ? "border-violet-500 bg-violet-950/30" : "border-zinc-800 hover:border-zinc-700")}>
                    <Send className={cn("w-4 h-4", scheduleMode === "now" ? "text-violet-400" : "text-zinc-500")} />
                    <span className={cn("text-xs font-medium", scheduleMode === "now" ? "text-violet-300" : "text-zinc-400")}>Post Now</span>
                </motion.button>
                <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={() => setScheduleMode("later")} className={cn("flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all", scheduleMode === "later" ? "border-violet-500 bg-violet-950/30" : "border-zinc-800 hover:border-zinc-700")}>
                    <CalendarDays className={cn("w-4 h-4", scheduleMode === "later" ? "text-violet-400" : "text-zinc-500")} />
                    <span className={cn("text-xs font-medium", scheduleMode === "later" ? "text-violet-300" : "text-zinc-400")}>Schedule</span>
                </motion.button>
            </div>
            <AnimatePresence>{scheduleMode === "later" && (<motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="space-y-2 overflow-hidden"><input type="datetime-local" value={scheduledDate ? new Date(scheduledDate.getTime() - scheduledDate.getTimezoneOffset() * 60000).toISOString().slice(0, 16) : ""} onChange={(e) => setScheduledDate(e.target.value ? new Date(e.target.value) : null)} className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 text-sm text-zinc-100 transition-all" /><div className="flex items-center gap-1.5 text-xs text-violet-400"><Sparkles className="w-3 h-3" /><span>Best times to post:</span></div><div className="grid grid-cols-1 gap-1.5">{bestTimes.map((bt) => (<div key={bt.platform} className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800/50"><span className="text-xs text-zinc-400">{bt.platform}</span><span className="text-xs font-medium text-zinc-300">{bt.time}</span></div>))}</div></motion.div>)}</AnimatePresence>
        </div>
    );
}
