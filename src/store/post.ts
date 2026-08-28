import { create } from "zustand";
import { PlatformId } from "@/types/platforms";
import { MediaFile } from "@/types/post";

export type WizardStep = "upload" | "edit" | "platforms" | "preview" | "schedule" | "publish";

interface PostStore {
  currentStep: WizardStep;
  content: string;
  mediaFiles: MediaFile[];
  selectedPlatforms: PlatformId[];
  platformContent: Record<PlatformId, string>;
  scheduleAt: Date | null;
  postNow: boolean;
  
  setStep: (step: WizardStep) => void;
  setContent: (content: string) => void;
  addMedia: (file: MediaFile) => void;
  removeMedia: (id: string) => void;
  togglePlatform: (platform: PlatformId) => void;
  setPlatformContent: (platform: PlatformId, content: string) => void;
  setScheduleAt: (date: Date | null) => void;
  setPostNow: (now: boolean) => void;
  reset: () => void;
}

const initialState = {
  currentStep: "upload" as WizardStep,
  content: "",
  mediaFiles: [] as MediaFile[],
  selectedPlatforms: [] as PlatformId[],
  platformContent: {} as Record<PlatformId, string>,
  scheduleAt: null as Date | null,
  postNow: true,
};

export const usePostStore = create<PostStore>((set) => ({
  ...initialState,
  setStep: (step) => set({ currentStep: step }),
  setContent: (content) => set({ content }),
  addMedia: (file) => set((state) => ({ mediaFiles: [...state.mediaFiles, file] })),
  removeMedia: (id) => set((state) => ({ mediaFiles: state.mediaFiles.filter((f) => f.id !== id) })),
  togglePlatform: (platform) =>
    set((state) => ({
      selectedPlatforms: state.selectedPlatforms.includes(platform)
        ? state.selectedPlatforms.filter((p) => p !== platform)
        : [...state.selectedPlatforms, platform],
    })),
  setPlatformContent: (platform, content) =>
    set((state) => ({
      platformContent: { ...state.platformContent, [platform]: content },
    })),
  setScheduleAt: (date) => set({ scheduleAt: date }),
  setPostNow: (now) => set({ postNow: now }),
  reset: () => set(initialState),
}));
