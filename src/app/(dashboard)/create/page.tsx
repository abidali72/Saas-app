"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePostStore, WizardStep } from "@/store/post";
import { useMediaUpload } from "@/hooks/useMediaUpload";
import { signal } from "@/lib/reticle";
import MediaUploader from "@/components/create/MediaUploader";
import ContentEditor from "@/components/create/ContentEditor";
import PlatformSelector from "@/components/create/PlatformSelector";
import PostPreview from "@/components/create/PostPreview";
import ScheduleSelector from "@/components/create/ScheduleSelector";
import PublishConfirmation from "@/components/create/PublishConfirmation";

const steps: { id: WizardStep; label: string }[] = [
  { id: "upload", label: "Upload" },
  { id: "edit", label: "Edit" },
  { id: "platforms", label: "Platforms" },
  { id: "preview", label: "Preview" },
  { id: "schedule", label: "Schedule" },
];

export default function CreatePostPage() {
  const router = useRouter();
  const { currentStep, setStep, content, setContent, selectedPlatforms, togglePlatform, scheduleAt, setScheduleAt, postNow, setPostNow, addMedia, reset } = usePostStore();
  const { files, uploading, progress, upload, remove } = useMediaUpload();
  const [showConfirm, setShowConfirm] = useState(false);

  const currentIndex = steps.findIndex((s) => s.id === currentStep);

  const canProceed = () => {
    switch (currentStep) {
      case "upload": return true;
      case "edit": return content.trim().length > 0;
      case "platforms": return selectedPlatforms.length > 0;
      case "preview": return true;
      case "schedule": return postNow || scheduleAt !== null;
      default: return false;
    }
  };

  const nextStep = () => {
    if (currentStep === "schedule") {
      setShowConfirm(true);
      return;
    }
    const nextIndex = Math.min(currentIndex + 1, steps.length - 1);
    setStep(steps[nextIndex].id);
  };

  const prevStep = () => {
    const prevIndex = Math.max(currentIndex - 1, 0);
    setStep(steps[prevIndex].id);
  };

  const handleConfirm = () => {
    setShowConfirm(false);
    reset();
    signal('post:created');
    router.push("/dashboard");
  };

  return (
    <div className="max-w-3xl mx-auto" data-testid="create-post-page">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Create Post</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1">Create and publish content across all your platforms</p>
      </div>

      <div className="flex items-center gap-0 mb-8 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-1 shadow-sm">
        {steps.map((step, i) => {
          const isCompleted = currentIndex > i;
          const isActive = currentIndex === i;
          return (
            <div key={step.id} className="flex items-center flex-1 min-w-0">
              <div className={cn(
                "flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all flex-1",
                isActive || isCompleted
                  ? "text-violet-600 dark:text-violet-400"
                  : "text-zinc-400"
              )}>
                <motion.div
                  animate={{ scale: isActive ? 1.15 : 1 }}
                  className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all flex-shrink-0",
                    isCompleted ? "bg-violet-500 text-white" : isActive ? "border-2 border-violet-500 text-violet-500" : "border-2 border-zinc-300 dark:border-zinc-600 text-zinc-400"
                  )}
                >
                  {isCompleted ? (
                    <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M5 13l4 4L19 7" />
                    </motion.svg>
                  ) : i + 1}
                </motion.div>
                <span className="hidden sm:inline truncate">{step.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className="w-6 h-0.5 rounded-full flex-shrink-0 hidden sm:block mx-1"
                  style={{ backgroundColor: currentIndex > i ? "#8b5cf6" : "#e4e4e7" }}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {currentStep === "upload" && (
              <div>
                <h2 className="text-lg font-semibold mb-1">Upload Media</h2>
                <p className="text-sm text-zinc-500 mb-4">Add images or videos to your post</p>
                <MediaUploader files={files} uploading={uploading} progress={progress} onUpload={upload} onRemove={remove} />
              </div>
            )}
            {currentStep === "edit" && (
              <div>
                <h2 className="text-lg font-semibold mb-1">Edit Content</h2>
                <p className="text-sm text-zinc-500 mb-4">Write your caption and use AI to enhance it</p>
                <ContentEditor content={content} onChange={setContent} selectedPlatforms={selectedPlatforms} />
              </div>
            )}
            {currentStep === "platforms" && (
              <div>
                <h2 className="text-lg font-semibold mb-1">Select Platforms</h2>
                <p className="text-sm text-zinc-500 mb-4">Choose where to publish this content</p>
                <PlatformSelector selected={selectedPlatforms} onToggle={togglePlatform} />
              </div>
            )}
            {currentStep === "preview" && (
              <div>
                <h2 className="text-lg font-semibold mb-1">Preview</h2>
                <p className="text-sm text-zinc-500 mb-4">See how your post looks on each platform</p>
                <PostPreview content={content} mediaUrls={files.map((f) => f.url)} platforms={selectedPlatforms} />
              </div>
            )}
            {currentStep === "schedule" && (
              <div>
                <h2 className="text-lg font-semibold mb-1">Schedule</h2>
                <p className="text-sm text-zinc-500 mb-4">Choose when to publish</p>
                <ScheduleSelector postNow={postNow} scheduleAt={scheduleAt} onPostNowChange={setPostNow} onScheduleChange={setScheduleAt} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800">
           <motion.button
             whileHover={{ scale: 1.02 }}
             whileTap={{ scale: 0.98 }}
             onClick={prevStep}
             disabled={currentIndex === 0}
             data-testid="post-prev-step"
             className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all disabled:opacity-50"
           >
             <ArrowLeft className="w-4 h-4" /> Back
           </motion.button>
           <motion.button
             whileHover={{ scale: 1.02 }}
             whileTap={{ scale: 0.98 }}
             onClick={nextStep}
             disabled={!canProceed()}
             data-testid="post-next-step"
             className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm font-medium hover:from-violet-600 hover:to-indigo-600 transition-all disabled:opacity-50"
           >
             {currentStep === "schedule" ? "Review & Publish" : "Continue"} <ArrowRight className="w-4 h-4" />
           </motion.button>
        </div>
      </div>

      <PublishConfirmation
        open={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleConfirm}
        platforms={selectedPlatforms}
        postNow={postNow}
        scheduleAt={scheduleAt}
        content={content}
        mediaUrls={files.map((file) => file.url)}
      />
    </div>
  );
}
