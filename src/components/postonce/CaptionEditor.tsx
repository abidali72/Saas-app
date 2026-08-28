"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Hash, Loader2, X } from "lucide-react";
import { usePostOnceStore } from "@/store/postonce";
import { mockAIRewrite, mockGenerateHashtags, POSTONCE_PLATFORMS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function CaptionEditor() {
    const { caption, setCaption, hashtags, setHashtags, enabledPlatforms } = usePostOnceStore();
    const [aiLoading, setAiLoading] = useState<"rewrite" | "hashtags" | null>(null);

    const minCharLimit = Array.from(enabledPlatforms).length > 0
        ? Math.min(...Array.from(enabledPlatforms).map((p) => POSTONCE_PLATFORMS.find((pl) => pl.id === p)?.charLimit || 5000))
        : 5000;

    const handleAIRewrite = async () => {
        setAiLoading("rewrite");
        await new Promise((r) => setTimeout(r, 1200));
        const rewritten = mockAIRewrite(caption);
        setCaption(rewritten);
        setAiLoading(null);
    };

    const handleGenerateHashtags = async () => {
        setAiLoading("hashtags");
        await new Promise((r) => setTimeout(r, 1000));
        const tags = mockGenerateHashtags(caption);
        setHashtags(tags);
        setAiLoading(null);
    };

    const removeHashtag = (tag: string) => {
        setHashtags(hashtags.filter((t) => t !== tag));
    };

    return (
        <div className="space-y-3">
            <div className="relative">
                <textarea
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Write your caption once... We'll post it everywhere ✨"
                    rows={5}
                    disabled={aiLoading !== null}
                    className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all text-sm text-zinc-100 placeholder-zinc-600"
                />

                <AnimatePresence>
                    {aiLoading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-zinc-900/90 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl gap-3"
                        >
                            <div className="flex items-center gap-2 text-sm text-violet-400 font-semibold">
                                <span className="relative flex h-4 w-4">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-4 w-4 bg-violet-500" />
                                </span>
                                {aiLoading === "rewrite" ? "AI is rewriting your caption..." : "AI is generating hashtags..."}
                            </div>
                            <div className="w-3/4 space-y-2">
                                {[0.75, 0.5, 0.65].map((w, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ width: 0, opacity: 0 }}
                                        animate={{ width: `${w * 100}%`, opacity: 1 }}
                                        transition={{ delay: i * 0.15 }}
                                        className="h-2 bg-zinc-800 rounded-md animate-pulse"
                                    />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                    <span className={cn(
                        "text-xs font-medium",
                        caption.length > minCharLimit ? "text-red-400" : "text-zinc-600"
                    )}>
                        {caption.length}/{minCharLimit}
                    </span>
                </div>
            </div>

            <div className="flex flex-wrap gap-2">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAIRewrite}
                    disabled={aiLoading !== null}
                    className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-xs font-semibold rounded-xl hover:from-violet-600 hover:to-indigo-600 transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-violet-500/20"
                >
                    {aiLoading === "rewrite" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                    AI Rewrite
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleGenerateHashtags}
                    disabled={aiLoading !== null}
                    className="flex items-center gap-1.5 px-3 py-2 bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-semibold rounded-xl hover:bg-zinc-800 transition-all disabled:opacity-50 cursor-pointer"
                >
                    {aiLoading === "hashtags" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Hash className="w-3.5 h-3.5 text-violet-400" />}
                    Generate Hashtags
                </motion.button>
            </div>

            <AnimatePresence>
                {hashtags.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-wrap gap-2 pt-1"
                    >
                        {hashtags.map((tag) => (
                            <motion.span
                                key={tag}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-950/40 border border-violet-800/50 text-xs font-medium text-violet-300"
                            >
                                #{tag}
                                <button
                                    onClick={() => removeHashtag(tag)}
                                    className="hover:text-red-400 transition-colors"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </motion.span>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {enabledPlatforms.size > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                    {Array.from(enabledPlatforms).map((platformId) => {
                        const config = POSTONCE_PLATFORMS.find((p) => p.id === platformId);
                        if (!config) return null;
                        const over = caption.length > config.charLimit;
                        return (
                            <div key={platformId} className="flex items-center gap-1.5 text-[10px]">
                                <span className="text-zinc-600">{config.name}:</span>
                                <span className={over ? "text-red-400 font-semibold" : "text-zinc-500"}>
                                    {config.charLimit.toLocaleString()}
                                </span>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}