"use client";
import { create } from "zustand";
import {
    PostOncePlatformId,
    PlatformJob,
    JobStatus,
    MockAccount,
    MOCK_ACCOUNTS,
    getAccountsByPlatform,
    simulatePlatformUpload,
} from "@/lib/mock-data";

export interface VideoFile {
    id: string;
    name: string;
    size: number;
    type: string;
    url: string;
    duration: number;
    width: number;
    height: number;
    thumbnailTimecodes: number[];
    selectedThumbnail: number;
    compressed: boolean;
    compressedSize?: number;
}

export type ScheduleMode = "now" | "later";

interface PostOnceStore {
    // Video state
    video: VideoFile | null;
    setVideo: (video: VideoFile | null) => void;

    // Caption state
    caption: string;
    hashtags: string[];
    setCaption: (caption: string) => void;
    setHashtags: (hashtags: string[]) => void;

    // Platform toggles - which platforms are ON
    enabledPlatforms: Set<PostOncePlatformId>;
    togglePlatform: (platform: PostOncePlatformId) => void;
    enableAll: () => void;
    disableAll: () => void;

    // Multi-account selection - which account per platform
    selectedAccounts: Record<PostOncePlatformId, string | null>;
    selectAccount: (platform: PostOncePlatformId, accountId: string) => void;

    // Scheduling
    scheduleMode: ScheduleMode;
    scheduledDate: Date | null;
    setScheduleMode: (mode: ScheduleMode) => void;
    setScheduledDate: (date: Date | null) => void;

    // Compression
    compressVideo: boolean;
    setCompressVideo: (compress: boolean) => void;

    // Job queue
    jobs: PlatformJob[];
    isPublishing: boolean;
    publishComplete: boolean;

    // Actions
    startPublishing: () => void;
    updateJob: (jobId: string, updates: Partial<PlatformJob>) => void;
    retryJob: (jobId: string) => void;
    resetJobs: () => void;
    reset: () => void;
}

const initialState = {
    video: null as VideoFile | null,
    caption: "",
    hashtags: [] as string[],
    enabledPlatforms: new Set<PostOncePlatformId>() as Set<PostOncePlatformId>,
    selectedAccounts: {} as Record<PostOncePlatformId, string | null>,
    scheduleMode: "now" as ScheduleMode,
    scheduledDate: null as Date | null,
    compressVideo: false,
    jobs: [] as PlatformJob[],
    isPublishing: false,
    publishComplete: false,
};

export const usePostOnceStore = create<PostOnceStore>((set, get) => ({
    ...initialState,

    setVideo: (video) => set({ video }),

    setCaption: (caption) => set({ caption }),
    setHashtags: (hashtags) => set({ hashtags }),

    togglePlatform: (platform) =>
        set((state) => {
            const newSet = new Set(state.enabledPlatforms);
            if (newSet.has(platform)) {
                newSet.delete(platform);
            } else {
                newSet.add(platform);
                // Auto-select first account if not already selected
                if (!state.selectedAccounts[platform]) {
                    const accounts = getAccountsByPlatform(platform);
                    if (accounts.length > 0) {
                        return {
                            enabledPlatforms: newSet,
                            selectedAccounts: {
                                ...state.selectedAccounts,
                                [platform]: accounts[0].id,
                            },
                        };
                    }
                }
            }
            return { enabledPlatforms: newSet };
        }),

    enableAll: () => {
        const allPlatforms: PostOncePlatformId[] = ["instagram", "tiktok", "youtube", "facebook", "threads"];
        const newSet = new Set<PostOncePlatformId>(allPlatforms);
        const newSelected = { ...get().selectedAccounts };
        allPlatforms.forEach((p) => {
            if (!newSelected[p]) {
                const accounts = getAccountsByPlatform(p);
                if (accounts.length > 0) {
                    newSelected[p] = accounts[0].id;
                }
            }
        });
        set({ enabledPlatforms: newSet, selectedAccounts: newSelected });
    },

    disableAll: () => set({ enabledPlatforms: new Set<PostOncePlatformId>() }),

    selectAccount: (platform, accountId) =>
        set((state) => ({
            selectedAccounts: {
                ...state.selectedAccounts,
                [platform]: accountId,
            },
        })),

    setScheduleMode: (mode) => set({ scheduleMode: mode }),
    setScheduledDate: (date) => set({ scheduledDate: date }),
    setCompressVideo: (compress) => set({ compressVideo: compress }),

    startPublishing: () => {
        const state = get();
        const enabledPlatforms = Array.from(state.enabledPlatforms);
        if (enabledPlatforms.length === 0 || !state.video) return;

        // Create jobs for each enabled platform
        const newJobs: PlatformJob[] = enabledPlatforms.map((platform) => {
            const accountId = state.selectedAccounts[platform];
            const account = MOCK_ACCOUNTS.find((a) => a.id === accountId);
            return {
                id: `job-${platform}-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
                platform,
                accountId: accountId || "",
                accountUsername: account?.username || "Unknown",
                status: "queued" as JobStatus,
                progress: 0,
                stage: "Queued...",
                startedAt: Date.now(),
            };
        });

        set({ jobs: newJobs, isPublishing: true, publishComplete: false });

        // Start simulated uploads in parallel
        newJobs.forEach((job) => {
            simulatePlatformUpload(job.platform, (status, progress, stage, errorMessage) => {
                get().updateJob(job.id, { status, progress, stage, errorMessage });
                // Check if all jobs are done
                const currentJobs = get().jobs;
                const allDone = currentJobs.every(
                    (j) => j.status === "published" || j.status === "failed"
                );
                if (allDone && get().isPublishing) {
                    set({ isPublishing: false, publishComplete: true });
                }
            });
        });
    },

    updateJob: (jobId, updates) =>
        set((state) => ({
            jobs: state.jobs.map((j) => (j.id === jobId ? { ...j, ...updates } : j)),
        })),

    retryJob: (jobId) => {
        const state = get();
        const job = state.jobs.find((j) => j.id === jobId);
        if (!job) return;

        // Reset job to queued
        get().updateJob(jobId, {
            status: "queued",
            progress: 0,
            stage: "Retrying...",
            errorMessage: undefined,
        });

        set({ isPublishing: true, publishComplete: false });

        // Restart simulation
        simulatePlatformUpload(job.platform, (status, progress, stage, errorMessage) => {
            get().updateJob(jobId, { status, progress, stage, errorMessage });
            const currentJobs = get().jobs;
            const allDone = currentJobs.every(
                (j) => j.status === "published" || j.status === "failed"
            );
            if (allDone && get().isPublishing) {
                set({ isPublishing: false, publishComplete: true });
            }
        });
    },

    resetJobs: () => set({ jobs: [], isPublishing: false, publishComplete: false }),

    reset: () => set(initialState),
}));