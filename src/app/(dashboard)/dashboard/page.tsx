"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Send, Loader2, Film, Sparkles } from "lucide-react";
import { usePostOnceStore } from "@/store/postonce";
import { cn } from "@/lib/utils";
import VideoUploader from "@/components/postonce/VideoUploader";
import CaptionEditor from "@/components/postonce/CaptionEditor";
import PlatformToggles from "@/components/postonce/PlatformToggles";
import ThumbnailSelector from "@/components/postonce/ThumbnailSelector";
import CompressionPanel from "@/components/postonce/CompressionPanel";
import SchedulePanel from "@/components/postonce/SchedulePanel";
import JobQueue from "@/components/postonce/JobQueue";

export default function DashboardPage() {
    const {
        video,
        enabledPlatforms,
        scheduleMode,
        scheduledDate,
        isPublishing,
        jobs,
        startPublishing,
        reset,
    } = usePostOnceStore();

    const canPublish = video !== null && enabledPlatforms.size > 0 && (scheduleMode === "now" || scheduledDate !== null);
    const hasJobs = jobs.length > 0;

    const handlePublish = () => {
        if (!canPublish) return;
        startPublishing();
    };

    const handleNewPost = () => {
        if (video) {
            URL.revokeObjectURL(video.url);
        }
        reset();
    };

    return (
        <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-zinc-100 flex items-center gap-2">
                        <Zap className="w-6 h-6 text-violet-400" />
                        PostOnce
                    </h1>
                    <p className="text-sm text-zinc-500 mt-1">One upload, post everywhere.</p>
                </div>
                {hasJobs && (
                    <button onClick={handleNewPost} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm font-medium hover:bg-zinc-800 transition-all">
                        <Film className="w-4 h-4" /> New Post
                    </button>
                )}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <div className="bg-zinc-950 rounded-2xl border border-zinc-800/50 p-5">
                        <div className="flex items-center gap-2 mb-4"><Film className="w-5 h-5 text-violet-400" /><h2 className="text-base font-semibold text-zinc-100">Upload Video</h2></div>
                        <VideoUploader />
                    </div>
                    <AnimatePresence>{video && (<motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="bg-zinc-950 rounded-2xl border border-zinc-800/50 p-5 overflow-hidden"><ThumbnailSelector /></motion.div>)}</AnimatePresence>
                    <AnimatePresence>{video && (<motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="bg-zinc-950 rounded-2xl border border-zinc-800/50 p-5 overflow-hidden"><CompressionPanel /></motion.div>)}</AnimatePresence>
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <div className="bg-zinc-950 rounded-2xl border border-zinc-800/50 p-5"><div className="flex items-center gap-2 mb-4"><Sparkles className="w-5 h-5 text-violet-400" /><h2 className="text-base font-semibold text-zinc-100">Caption</h2></div><CaptionEditor /></div>
                    <div className="bg-zinc-950 rounded-2xl border border-zinc-800/50 p-5"><PlatformToggles /></div>
                    <div className="bg-zinc-950 rounded-2xl border border-zinc-800/50 p-5"><SchedulePanel /></div>
                </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="sticky bottom-4 z-30">
                <div className="bg-zinc-950/90 backdrop-blur-xl rounded-2xl border border-zinc-800 p-4 shadow-2xl">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                                {Array.from(enabledPlatforms).slice(0, 5).map((p) => {
                                    const colors = { instagram: "from-purple-500 to-pink-500", tiktok: "from-cyan-400 to-zinc-800", youtube: "from-red-500 to-red-700", facebook: "from-blue-500 to-blue-700", threads: "from-zinc-600 to-zinc-800" };
                                    return <div key={p} className={cn("w-8 h-8 rounded-full bg-gradient-to-br border-2 border-zinc-950 flex items-center justify-center", colors[p])}><span className="text-[10px] font-bold text-white uppercase">{p[0]}</span></div>;
                                })}
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-zinc-200">{enabledPlatforms.size > 0 ? "Posting to " + enabledPlatforms.size + " platform" + (enabledPlatforms.size !== 1 ? "s" : "") : "Select platforms to post"}</p>
                                <p className="text-xs text-zinc-500">{scheduleMode === "now" ? "Will post immediately" : scheduledDate ? "Scheduled for " + scheduledDate.toLocaleString() : "Select a date"}</p>
                            </div>
                        </div>
                        <motion.button whileHover={{ scale: canPublish && !isPublishing ? 1.02 : 1 }} whileTap={{ scale: canPublish && !isPublishing ? 0.98 : 1 }} onClick={handlePublish} disabled={!canPublish || isPublishing} className={cn("flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all", canPublish && !isPublishing ? "bg-gradient-to-r from-violet-500 to-indigo-500 text-white hover:from-violet-600 hover:to-indigo-600 shadow-lg shadow-violet-500/30 cursor-pointer" : "bg-zinc-800 text-zinc-500 cursor-not-allowed")}>
                            {isPublishing ? (<><Loader2 className="w-4 h-4 animate-spin" /> Publishing...</>) : (<><Send className="w-4 h-4" /> {scheduleMode === "now" ? "Post Everywhere" : "Schedule Post"}</>)}
                        </motion.button>
                    </div>
                </div>
            </motion.div>

            <AnimatePresence>{hasJobs && (<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="bg-zinc-950 rounded-2xl border border-zinc-800/50 p-5"><JobQueue /></motion.div>)}</AnimatePresence>
        </div>
    );
}
