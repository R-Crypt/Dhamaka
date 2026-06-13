import { create } from "zustand";
import { FilterState } from "@/types";

interface UIState {
  // Bottom nav
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (q: string) => void;

  // Filters
  filters: FilterState;
  setFilters: (f: FilterState) => void;
  resetFilters: () => void;

  // Filter sheet
  isFilterOpen: boolean;
  setFilterOpen: (open: boolean) => void;

  // Notifications badge
  unreadCount: number;
  setUnreadCount: (count: number) => void;

  // Application wizard
  currentStep: number;
  setCurrentStep: (step: number) => void;
}

const defaultFilters: FilterState = {
  category: undefined,
  location: undefined,
  language: undefined,
  isPaid: undefined,
  isRemote: undefined,
  sortBy: "newest",
};

export const useUIStore = create<UIState>((set) => ({
  activeTab: "home",
  setActiveTab: (activeTab) => set({ activeTab }),

  searchQuery: "",
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  filters: defaultFilters,
  setFilters: (filters) => set({ filters }),
  resetFilters: () => set({ filters: defaultFilters }),

  isFilterOpen: false,
  setFilterOpen: (isFilterOpen) => set({ isFilterOpen }),

  unreadCount: 2,
  setUnreadCount: (unreadCount) => set({ unreadCount }),

  currentStep: 1,
  setCurrentStep: (currentStep) => set({ currentStep }),
}));
