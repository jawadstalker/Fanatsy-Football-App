import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ThemeName } from "@/theme/themes";

interface Prefs {
  theme: ThemeName;
  motion: boolean;
  setTheme: (theme: ThemeName) => void;
  toggleMotion: () => void;
}

export const usePrefsStore = create<Prefs>()(
  persist(
    (set) => ({
      theme: "indigo",
      motion: true,
      setTheme: (theme) => set({ theme }),
      toggleMotion: () => set((s) => ({ motion: !s.motion })),
    }),
    { name: "prefs-store", storage: createJSONStorage(() => AsyncStorage) }
  )
);
