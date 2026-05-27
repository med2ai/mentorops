"use client";

import { create } from "zustand";

type PreferencesState = {
  language: "en" | "fa";
  sidebarCollapsed: boolean;
  setLanguage: (language: "en" | "fa") => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
};

export const useLocalPreferences = create<PreferencesState>((set) => ({
  language: "en",
  sidebarCollapsed: false,
  setLanguage: (language) => set({ language }),
  setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed })
}));
