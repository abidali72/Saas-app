"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Check, AlertCircle, Loader2, RotateCw, ExternalLink, CheckCircle2, XCircle } from "lucide-react";
import { usePostOnceStore } from "@/store/postonce";
import { POSTONCE_PLATFORMS, getPlatformConfig, PostOncePlatformId } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import {
    InstagramIcon,
    TikTokIcon,
    YoutubeIcon,
    FacebookIcon,
    ThreadsIcon,
} from "@/components/ui/SocialIcons";

const platformIcons: Record<PostOncePlatformId, React.ElementType> = {
    instagram: InstagramIcon,
    tiktok: TikTokIcon,
    youtube: YoutubeIcon,
    facebook: FacebookIcon,
    threads: ThreadsIcon,
};

export default function JobQueue() {
    const { jobs, isPublishing, publishComplete, retryJob, resetJobs } = usePostOnceStore();

    if (jobs.length === 0) return null;

    const publishedCount = jobs.filter((j) => j.status === "published").length;
    const failedCount = jobs.filter((j) => j.status === "failed").length;

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-zinc-200">Background Jobs</h3>
                    {publishComplete && (
                        <span className="text-xs text-zinc-500">
                            {publishedCount} published, {failedCount} failed
                        </span>
                    )}
                </div>
                {publishComplete && (
                    <button
                        onClick={resetJobs}
                        className="text-xs text-violet-400 hover:text-violet-300 font-medium transition-colors"
                    >
                        Clear
                    </button>
                )}
            </div>

            <div className="space-y-2">
                <AnimatePresence>
                    {jobs.map((job) => {
                        const config = getPlatformConfig(job.platform);
                        const Icon = platformIcons[job.platform];
                        const isPublished = job.status === "published";
                        const isFailed = job.status === "failed";
                        const isActive = !isPublished && !isFailed;

                        return (
                            <motion.div
                                key={job.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className={cn(
                                    "rounded-xl border p-3 transition-all",
                                    isPublished
                                        ? "bg-emerald-950/20 border-emerald-800/40"
                                        : isFailed
                                            ? "bg-red-950/20 border-red-800/40"
                                            : "bg-zinc-900 border-zinc-800"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    {/* Platform icon */}
                                    <div
                                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                                        style={{ backgroundColor: config?.color + "15" }}
                                    >
                                        <Icon className="w-4 h-4" style={{ color: config?.color }} />
                                    </div>

                                    {/* Job info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <div className="flex items-center gap-2 min-w-0">
                                                <span className="text-sm font-medium text-zinc-200 truncate">
                                                    {config?.name}
                                                </span>
                                                <span className="text-[10px] text-zinc-500 truncate">
                                                    {job.accountUsername}
                                                </span>
                                            </div>
                                            {/* Status badge */}
                                            <div className="flex items-center gap-1.5 flex-shrink-0">
                                                {isPublished && (
                                                    <span className="flex items-center gap-1 text-xs font-medium text-emerald-400">
                                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                                        Published
                                                    </span>
                                                )}
                                                {isFailed && (
                                                    <span className="flex items-center gap-1 text-xs font-medium text-red-400">
                                                        <XCircle className="w-3.5 h-3.5" />
                                                        Failed
                                                    </span>
                                                )}
                                                {isActive && (
                                                    <span className="flex items-center gap-1 text-xs font-medium text-violet-400">
                                                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                                        {job.stage}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Progress bar */}
                                        {isActive && (
                                            <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                                                <motion.div
                                                    className="h-full rounded-full"
                                                    style={{ backgroundColor: config?.color }}
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${job.progress}%` }}
                                                    transition={{ duration: 0.3 }}
                                                />
                                            </div>
                                        )}

                                        {/* Error message */}
                                        {isFailed && job.errorMessage && (
                                            <p className="text-xs text-red-400 mt-1">{job.errorMessage}</p>
                                        )}

                                        {/* Published link */}
                                        {isPublished && (
                                            <button className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 mt-1 transition-colors">
                                                <ExternalLink className="w-3 h-3" />
                                                View post
                                            </button>
                                        )}
                                    </div>

                                    {/* Retry button for failed jobs */}
                                    {isFailed && (
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => retryJob(job.id)}
                                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-medium hover:bg-violet-500/20 transition-all flex-shrink-0"
                                        >
                                            <RotateCw className="w-3 h-3" />
                                            Retry
                                        </motion.button>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Summary banner when complete */}
            {publishComplete && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                        "rounded-xl p-4 border flex items-center gap-3",
                        failedCount > 0
                            ? "bg-amber-950/20 border-amber-800/40"
                            : "bg-emerald-950/20 border-emerald-800/40"
                    )}
                >
                    {failedCount > 0 ? (
                        <>
                            <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-semibold text-amber-300">
                                    {publishedCount} of {jobs.length} platforms published
                                </p>
                                <p className="text-xs text-amber-400/70">
                                    {failedCount} failed. Click retry to try again.
                                </p>
                            </div>
                        </>
                    ) : (
                        <>
                            <Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-semibold text-emerald-300">
                                    All {jobs.length} platforms published successfully! 🎉
                                </p>
                                <p className="text-xs text-emerald-400/70">
                                    Your video is now live everywhere.
                                </p>
                            </div>
                        </>
                    )}
                </motion.div>
            )}
        </div>
    );
}