"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Check, Loader2, FileVideo } from "lucide-react";
import { usePostOnceStore } from "@/store/postonce";
import { formatFileSize } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function CompressionPanel() {
    const { video, setVideo, compressVideo, setCompressVideo } = usePostOnceStore();
    const [compressing, setCompressing] = useState(false);
    const [progress, setProgress] = useState(0);

    if (!video) return null;

    const sizeMB = video.size / (1024 * 1024);
    const needsCompression = sizeMB > 50;
    const compressedSize = Math.round(video.size * 0.35);

    const handleCompress = async () => {
        setCompressing(true);
        setProgress(0);
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) { clearInterval(interval); return 100; }
                return prev + 5;
            });
        }, 50);
        await new Promise((r) => setTimeout(r, 1200));
        clearInterval(interval);
        setProgress(100);
        setVideo({ ...video, compressed: true, compressedSize });
        setCompressing(false);
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-violet-400" />
                <p className="text-sm font-semibold text-zinc-200">Video Compression</p>
            </div>
            <div className="rounded-xl bg-zinc-900 border border-zinc-800 p-4 space-y-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2"><FileVideo className="w-4 h-4 text-zinc-500" /><span className="text-xs text-zinc-400">Current size</span></div>
                    <span className={cn("text-sm font-bold", needsCompression ? "text-amber-400" : "text-emerald-400")}>{formatFileSize(video.compressed && video.compressedSize ? video.compressedSize : video.size)}</span>
                </div>
                {video.compressed ? (
                    <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-950/30 border border-emerald-800/50"><div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /><span className="text-xs text-emerald-300">Compressed successfully</span></div><div className="text-right"><span className="text-xs text-zinc-500 line-through">{formatFileSize(video.size)}</span><span className="text-sm font-bold text-emerald-400 ml-2">{formatFileSize(compressedSize)}</span></div></div>
                ) : needsCompression ? (
                    <div className="space-y-2"><div className="flex items-center gap-2 text-xs text-amber-400"><span>Video exceeds 50MB. Compress for faster uploads.</span></div><motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={handleCompress} disabled={compressing} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-xs font-semibold hover:from-violet-600 hover:to-indigo-600 transition-all disabled:opacity-50 cursor-pointer">{compressing ? (<><Loader2 className="w-3.5 h-3.5 animate-spin" /> Compressing... {progress}%</>) : (<><Zap className="w-3.5 h-3.5" /> Compress to {formatFileSize(compressedSize)}</>)}</motion.button>{compressing && (<div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden"><motion.div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500" initial={{ width: 0 }} animate={{ width: `${progress}%` }} /></div>)}</div>
                ) : (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-950/20 border border-emerald-800/30"><Check className="w-4 h-4 text-emerald-400" /><span className="text-xs text-emerald-300">Video is under 50MB. No compression needed.</span></div>
                )}
                <label className="flex items-center justify-between cursor-pointer pt-1"><span className="text-xs text-zinc-500">Auto-compress future uploads</span><button onClick={() => setCompressVideo(!compressVideo)} className={cn("relative w-9 h-5 rounded-full transition-all", compressVideo ? "bg-violet-500" : "bg-zinc-700")}><motion.div layout transition={{ type: "spring", stiffness: 500, damping: 30 }} className={cn("absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-md", compressVideo ? "left-[18px]" : "left-0.5")} /></button></label>
            </div>
        </div>
    );
}
