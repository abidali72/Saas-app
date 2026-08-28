"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Image as ImageIcon, Check, Loader2 } from "lucide-react";
import { usePostOnceStore } from "@/store/postonce";
import { cn } from "@/lib/utils";

export default function ThumbnailSelector() {
    const { video, setVideo } = usePostOnceStore();
    const [thumbnails, setThumbnails] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!video) {
            setThumbnails([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        const videoEl = document.createElement("video");
        videoEl.crossOrigin = "anonymous";
        videoEl.preload = "metadata";
        videoEl.muted = true;
        videoEl.playsInline = true;
        videoEl.src = video.url;

        const canvas = canvasRef.current || document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        const captureFrames = async () => {
            const frames: string[] = [];
            const timecodes = video.thumbnailTimecodes;

            for (let i = 0; i < timecodes.length; i++) {
                try {
                    await new Promise<void>((resolve) => {
                        videoEl.currentTime = timecodes[i];
                        videoEl.onseeked = () => {
                            if (ctx) {
                                canvas.width = videoEl.videoWidth || 360;
                                canvas.height = videoEl.videoHeight || 640;
                                ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
                                try {
                                    frames.push(canvas.toDataURL("image/jpeg", 0.7));
                                } catch {
                                    frames.push("");
                                }
                            }
                            resolve();
                        };
                        setTimeout(resolve, 1000);
                    });
                } catch {
                    frames.push("");
                }
            }

            setThumbnails(frames);
            setLoading(false);
        };

        videoEl.onloadeddata = () => {
            captureFrames();
        };

        const timeout = setTimeout(() => {
            if (loading) {
                setThumbnails(["", "", ""]);
                setLoading(false);
            }
        }, 3000);

        return () => clearTimeout(timeout);
    }, [video?.url]);

    if (!video) return null;

    const handleSelect = (index: number) => {
        setVideo({ ...video, selectedThumbnail: index });
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-violet-400" />
                <p className="text-sm font-semibold text-zinc-200">Auto Thumbnail</p>
            </div>

            <canvas ref={canvasRef} className="hidden" />

            {loading ? (
                <div className="flex items-center gap-2 p-4 rounded-xl bg-zinc-900 border border-zinc-800">
                    <Loader2 className="w-4 h-4 animate-spin text-violet-400" />
                    <span className="text-xs text-zinc-500">Extracting frames from video...</span>
                </div>
            ) : (
                <div className="grid grid-cols-3 gap-2">
                    {thumbnails.map((thumb, index) => {
                        const isSelected = video.selectedThumbnail === index;
                        return (
                            <motion.button
                                key={index}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleSelect(index)}
                                className={cn(
                                    "relative aspect-video rounded-lg overflow-hidden border-2 transition-all",
                                    isSelected
                                        ? "border-violet-500 ring-2 ring-violet-500/30"
                                        : "border-zinc-800 hover:border-zinc-600"
                                )}
                            >
                                {thumb ? (
                                    <img src={thumb} alt={`Frame ${index + 1}`} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-zinc-800 flex items-center justify-center">
                                        <ImageIcon className="w-5 h-5 text-zinc-600" />
                                    </div>
                                )}
                                {isSelected && (
                                    <div className="absolute inset-0 bg-violet-500/20 flex items-center justify-center">
                                        <div className="w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center">
                                            <Check className="w-3.5 h-3.5 text-white" />
                                        </div>
                                    </div>
                                )}
                                <div className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/60 text-white text-[9px] font-medium">
                                    Frame {index + 1}
                                </div>
                            </motion.button>
                        );
                    })}
                </div>
            )}

            <p className="text-[10px] text-zinc-600">
                We automatically picked 3 frames from your video. Select the one to use as thumbnail.
            </p>
        </div>
    );
}