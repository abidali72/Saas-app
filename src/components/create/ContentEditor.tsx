"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Hash, Wand2, Smile, Loader2 } from "lucide-react";
import { PLATFORM_CHAR_LIMITS } from "@/lib/constants";
import { PlatformId } from "@/types/platforms";

interface ContentEditorProps {
  content: string;
  onChange: (content: string) => void;
  selectedPlatforms: PlatformId[];
}

export default function ContentEditor({ content, onChange, selectedPlatforms }: ContentEditorProps) {
  const [aiLoading, setAiLoading] = useState<"caption" | "hashtags" | "optimize" | null>(null);

  const minLimit = selectedPlatforms.length > 0
    ? Math.min(...selectedPlatforms.map((p) => PLATFORM_CHAR_LIMITS[p]))
    : 5000;

  const handleAICaption = async () => {
    setAiLoading("caption");
    try {
      const res = await fetch("/api/ai/caption", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: content || "Share something interesting" }),
      });
      const data = await res.json();
      onChange(data.caption);
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading(null);
    }
  };

  const handleAIHashtags = async () => {
    setAiLoading("hashtags");
    try {
      const res = await fetch("/api/ai/hashtags", { method: "POST" });
      const data = await res.json();
      onChange(content + "\n\n" + data.hashtags.map((t: string) => `#${t}`).join(" "));
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading(null);
    }
  };

  const handleAIOptimize = async () => {
    if (selectedPlatforms.length === 0) return;
    setAiLoading("optimize");
    try {
      const platform = selectedPlatforms[0];
      const res = await fetch("/api/ai/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, platform }),
      });
      const data = await res.json();
      onChange(data.content);
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading(null);
    }
  };

  const getLoadingMessage = () => {
    switch (aiLoading) {
      case "caption": return "AI is writing your caption...";
      case "hashtags": return "AI is brainstorming hashtags...";
      case "optimize": return "AI is optimizing tone for platform...";
      default: return "AI is working...";
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <textarea
          value={content}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write your post content here..."
          rows={6}
          disabled={aiLoading !== null}
          className="w-full px-4 py-3 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all text-sm text-zinc-800 dark:text-zinc-100 placeholder-zinc-400"
        />

        {/* Skeleton Loading Overlay */}
        <AnimatePresence>
          {aiLoading && (
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(4px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-white/80 dark:bg-zinc-900/80 flex flex-col justify-center p-6 space-y-4 rounded-xl border border-violet-200 dark:border-violet-800/50"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-2.5 text-sm text-violet-600 dark:text-violet-400 font-semibold"
              >
                <span className="relative flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-violet-500" />
                </span>
                <span>{getLoadingMessage()}</span>
              </motion.div>
              <div className="space-y-3 pl-8">
                {[3/4, 5/6, 2/3, 1/2].map((width, i) => (
                  <motion.div
                    key={i}
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: `${width * 100}%`, opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.3 }}
                    className="h-3 bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-200 dark:from-zinc-700 dark:via-zinc-600 dark:to-zinc-700 rounded-md animate-pulse"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <span className={`text-xs ${content.length > minLimit ? "text-red-500 font-semibold" : "text-zinc-400"}`}>
            {content.length}/{minLimit}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAICaption}
          disabled={aiLoading !== null}
          className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-xs font-semibold rounded-xl hover:from-violet-600 hover:to-indigo-600 transition-all disabled:opacity-50 cursor-pointer shadow-sm shadow-violet-500/10 hover:shadow-violet-500/20"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Generate Caption
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAIHashtags}
          disabled={aiLoading !== null}
          className="flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-xs font-semibold rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all disabled:opacity-50 border border-zinc-200 dark:border-zinc-800 cursor-pointer"
        >
          <Hash className="w-3.5 h-3.5 text-zinc-500" />
          Generate Hashtags
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAIOptimize}
          disabled={aiLoading !== null || selectedPlatforms.length === 0}
          className="flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-xs font-semibold rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all disabled:opacity-50 border border-zinc-200 dark:border-zinc-800 cursor-pointer"
        >
          <Wand2 className="w-3.5 h-3.5 text-zinc-500" />
          Optimize for Platform
        </motion.button>

        <button className="flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-xs font-semibold rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all border border-zinc-200 dark:border-zinc-800 cursor-pointer">
          <Smile className="w-3.5 h-3.5 text-zinc-500" />
          Emoji
        </button>
      </div>

      {selectedPlatforms.map((platform) => (
        <div key={platform} className="text-[11px] text-zinc-400 flex items-center gap-2">
          <span className="capitalize font-medium">{platform} limit:</span>
          <span className={content.length > PLATFORM_CHAR_LIMITS[platform] ? "text-red-500 font-semibold" : ""}>
            {PLATFORM_CHAR_LIMITS[platform].toLocaleString()} chars
          </span>
        </div>
      ))}
    </div>
  );
}
