"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, AlertCircle } from "lucide-react";
import { PLATFORMS, PlatformId } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { signal } from "@/lib/reticle";

interface PublishConfirmationProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  platforms: PlatformId[];
  postNow: boolean;
  scheduleAt: Date | null;
  content: string;
  mediaUrls: string[];
}

export default function PublishConfirmation({ open, onClose, onConfirm, platforms, postNow, scheduleAt, content, mediaUrls }: PublishConfirmationProps) {
  const [publishing, setPublishing] = useState(false);
  const [published, setPublished] = useState<PlatformId[]>([]);
  const [failed, setFailed] = useState<PlatformId[]>([]);

  const handlePublish = async () => {
    setPublishing(true);
    signal('post:publish');
    try {
      const postResponse = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content,
          mediaUrls,
          status: postNow ? "published" : "scheduled",
          scheduledAt: scheduleAt?.toISOString() ?? null,
          postPlatforms: platforms.map((platformId) => ({
            platform: platformId,
            status: postNow ? "published" : "scheduled",
          })),
        }),
      });

      if (!postResponse.ok) {
        throw new Error("Failed to create post");
      }

      const post = await postResponse.json();
      const dispatchResponse = await fetch("/api/agent/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postId: post.id,
          platforms,
          mediaUrls,
          caption: content,
          scheduledAt: scheduleAt?.toISOString() ?? null,
        }),
      });

      if (!dispatchResponse.ok) {
        throw new Error("Failed to queue agent jobs");
      }

      const dispatchResult = await dispatchResponse.json();
      const successPlatforms: PlatformId[] = [];
      const failedPlatforms: PlatformId[] = [];
      if (Array.isArray(dispatchResult.jobs)) {
        for (const job of dispatchResult.jobs) {
          if (job.success) {
            successPlatforms.push(job.platform);
          } else {
            failedPlatforms.push(job.platform);
          }
        }
      }
      setPublished(successPlatforms);
      setFailed(failedPlatforms);
      signal('post:publish:success', { platforms: successPlatforms, failed: failedPlatforms });
    } catch (err) {
      signal('post:publish:error', { error: err instanceof Error ? err.message : String(err) });
      setFailed(platforms);
    } finally {
      setPublishing(false);
      setTimeout(onConfirm, 1200);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white dark:bg-zinc-900 rounded-2xl p-6 max-w-md w-full shadow-xl"
          >
            <h3 className="text-lg font-bold mb-2">
              {postNow ? "Publish Post" : "Schedule Post"}
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
              {postNow ? "This will be published immediately to:" : `Scheduled for ${scheduleAt?.toLocaleString()}:`}
            </p>

            <div className="space-y-3 mb-6">
              {platforms.map((platformId) => {
                const platform = PLATFORMS.find((p) => p.id === platformId);
                const isPublished = published.includes(platformId);
                const isFailed = failed.includes(platformId);
                return (
                  <div
                    key={platformId}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl border transition-all",
                      isPublished ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30" :
                      isFailed ? "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30" :
                      "border-zinc-200 dark:border-zinc-700"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: platform?.color + "20" }}>
                        <div className="w-full h-full flex items-center justify-center" style={{ color: platform?.color }}>
                          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: platform?.color }} />
                        </div>
                      </div>
                      <span className="text-sm font-medium">{platform?.name}</span>
                    </div>
                    {publishing ? (
                      isPublished ? <Check className="w-5 h-5 text-emerald-500" /> :
                      isFailed ? <AlertCircle className="w-5 h-5 text-red-500" /> :
                      <Loader2 className="w-5 h-5 animate-spin text-zinc-400" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-zinc-300 dark:border-zinc-600" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                disabled={publishing}
                data-testid="post-cancel"
                className="flex-1 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handlePublish}
                disabled={publishing}
                data-testid="post-publish"
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm font-medium hover:from-violet-600 hover:to-indigo-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {publishing ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Publishing...</>
                ) : (
                  postNow ? "Publish" : "Schedule"
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
