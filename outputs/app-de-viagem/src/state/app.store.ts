import { create } from "zustand";

type AppState = {
  category: string;
  query: string;
  setCategory: (category: string) => void;
  setQuery: (query: string) => void;
};

export const useAppStore = create<AppState>((set) => ({
  category: "todos",
  query: "",
  setCategory: (category) => set({ category }),
  setQuery: (query) => set({ query }),
}));

