import { create } from "zustand";

type Theme = "light";

interface ThemeStore {
  theme: Theme;
}

export const useThemeStore = create<ThemeStore>()(() => ({
  theme: "light",
}));
