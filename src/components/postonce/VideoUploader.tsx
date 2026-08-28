"use client";
import { useCallback, useState, useRef } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, Film, X, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePostOnceStore } from "@/store/postonce";
import { formatFileSize, formatDuration } from "@/lib/mock-data";

const MAX_SIZE = 500 * 1024 * 1024; // 500MB
const ACCEPTED_TYPES = ["video/mp4", "video/quicktime"];

export default function VideoUploader() {
    const { video, setVideo } = usePostOnceStore();
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            if (acceptedFiles.length === 0) return;

            const file = acceptedFiles[0];
            setError(null);
            setUploading(true);
            setProgress(0);

            // Simulate upload progress
            const interval = setInterval(() => {
                setProgress((prev) => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        return 100;
                    }
                    return prev + 10;
                });
            }, 80);

            // Create object URL and extract metadata
            const url = URL.createObjectURL(file);
            const videoEl = document.createElement("video");
            videoEl.preload = "metadata";
            videoEl.src = url;

            videoEl.onloadedmetadata = () => {
                setTimeout(() => {
                    clearInterval(interval);
                    setProgress(100);

                    const duration = videoEl.duration || 0;
                    const width = videoEl.videoWidth || 1080;
                    const height = videoEl.videoHeight || 1920;

                    // Generate 3 thumbnail timecodes (25%, 50%, 75% of video)
                    const thumbnailTimecodes = [
                        duration * 0.25,
                        duration * 0.5,
                        duration * 0.75,
                    ];

                    setVideo({
                        id: `vid-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
                        name: file.name,
                        size: file.size,
                        type: file.type,
                        url,
                        duration,
                        width,
                        height,
                        thumbnailTimecodes,
                        selectedThumbnail: 1, // Default to middle frame
                        compressed: false,
                    });

                    setUploading(false);
                }, 400);
            };

            videoEl.onerror = () => {
                clearInterval(interval);
                setError("Failed to load video metadata. Please try a different file.");
                setUploading(false);
            };
        },
        [setVideo]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            "video/mp4": [".mp4"],
            "video/quicktime": [".mov"],
        },
        maxFiles: 1,
        maxSize: MAX_SIZE,
        onDropRejected: (rejections) => {
            const rejection = rejections[0];
            if (rejection?.errors?.some((e) => e.code === "file-too-large")) {
                setError("File too large. Maximum size is 500MB.");
            } else if (rejection?.errors?.some((e) => e.code === "file-invalid-type")) {
                setError("Invalid file type. Only MP4 and MOV files are supported.");
            } else {
                setError("Invalid file. Please upload an MP4 or MOV video under 500MB.");
            }
        },
    });

    const handleRemove = () => {
        if (video) {
            URL.revokeObjectURL(video.url);
        }
        setVideo(null);
        setProgress(0);
        setError(null);
    };

    // If video is uploaded, show preview
    if (video && !uploading) {
        return (
            <div className="space-y-4">
                <div className="relative group rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
                    <video
                        ref={videoRef}
                        src={video.url}
                        className="w-full max-h-[400px] object-contain bg-black"
                        controls
                        playsInline
                    />
                    <button
                        onClick={handleRemove}
                        className="absolute top-3 right-3 p-2 rounded-xl bg-black/60 backdrop-blur-sm text-white hover:bg-red-500/80 transition-all opacity-0 group-hover:opacity-100"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Video metadata */}
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800">
                        <Film className="w-4 h-4 text-violet-400" />
                        <span className="text-sm font-medium text-zinc-200 truncate max-w-[180px]">
                            {video.name}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800">
                        <span className="text-xs text-zinc-500">Duration</span>
                        <span className="text-sm font-semibold text-violet-400">
                            {formatDuration(video.duration)}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800">
                        <span className="text-xs text-zinc-500">Size</span>
                        <span className="text-sm font-semibold text-violet-400">
                            {formatFileSize(video.compressed && video.compressedSize ? video.compressedSize : video.size)}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800">
                        <span className="text-xs text-zinc-500">Resolution</span>
                        <span className="text-sm font-semibold text-violet-400">
                            {video.width}×{video.height}
                        </span>
                    </div>
                    {video.compressed && (
                        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-950/40 border border-emerald-800/50">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm font-semibold text-emerald-400">Compressed</span>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Upload in progress
    if (uploading) {
        return (
            <div className="rounded-2xl border-2 border-violet-500/30 bg-violet-950/10 p-8">
                <div className="flex flex-col items-center gap-4">
                    <div className="relative">
                        <Loader2 className="w-12 h-12 text-violet-400 animate-spin" />
                    </div>
                    <div className="text-center">
                        <p className="text-sm font-semibold text-zinc-200">Uploading video...</p>
                        <p className="text-xs text-zinc-500 mt-1">Extracting metadata & generating thumbnails</p>
                    </div>
                    <div className="w-full max-w-xs h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.2 }}
                        />
                    </div>
                    <span className="text-xs text-zinc-500">{progress}%</span>
                </div>
            </div>
        );
    }

    // Dropzone
    return (
        <div className="space-y-3">
            <div
                {...getRootProps()}
                className={cn(
                    "relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all min-h-[280px] flex flex-col items-center justify-center",
                    isDragActive
                        ? "border-violet-500 bg-violet-950/20 scale-[1.01]"
                        : "border-zinc-700 bg-zinc-900/50 hover:border-violet-500/50 hover:bg-zinc-900"
                )}
            >
                <input {...getInputProps()} />
                <motion.div
                    animate={{
                        scale: isDragActive ? 1.1 : 1,
                        y: isDragActive ? -4 : 0,
                    }}
                    className="mb-4"
                >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 flex items-center justify-center">
                        <UploadCloud className="w-8 h-8 text-violet-400" />
                    </div>
                </motion.div>
                <p className="text-sm font-semibold text-zinc-200">
                    {isDragActive ? "Drop your video here" : "Drag & drop your video"}
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                    or <span className="text-violet-400 font-medium">browse files</span>
                </p>
                <div className="flex items-center gap-2 mt-4 text-xs text-zinc-600">
                    <span className="px-2 py-1 rounded-md bg-zinc-800/50 border border-zinc-700/50">MP4</span>
                    <span className="px-2 py-1 rounded-md bg-zinc-800/50 border border-zinc-700/50">MOV</span>
                    <span className="px-2 py-1 rounded-md bg-zinc-800/50 border border-zinc-700/50">Max 500MB</span>
                </div>
            </div>

            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-950/30 border border-red-800/50 text-red-400 text-sm"
                    >
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        {error}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}