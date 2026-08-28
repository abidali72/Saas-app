"use client";
import { useState, useCallback } from "react";
import { MediaFile } from "@/types/post";

export function useMediaUpload() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const upload = useCallback(async (acceptedFiles: File[]) => {
    setUploading(true);
    setProgress(0);
    const newFiles: MediaFile[] = [];
    for (let i = 0; i < acceptedFiles.length; i++) {
      const file = acceptedFiles[i];
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith("video") ? "video" : "image";
      await new Promise((r) => setTimeout(r, 300));
      newFiles.push({
        id: Math.random().toString(36).substring(2),
        url,
        type,
        size: file.size,
        name: file.name,
      } as MediaFile);
      setProgress(((i + 1) / acceptedFiles.length) * 100);
    }
    setFiles((prev) => [...prev, ...newFiles]);
    setUploading(false);
    return newFiles;
  }, []);

  const remove = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const clear = useCallback(() => {
    setFiles([]);
    setProgress(0);
  }, []);

  return { files, uploading, progress, upload, remove, clear };
}
