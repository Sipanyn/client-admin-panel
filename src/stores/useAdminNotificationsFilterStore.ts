// src/stores/useAdminNotificationsFilterStore.ts
import { create } from "zustand";
import type { NotificationFilter } from "@/components/types/types";

interface AdminNotificationsFilterState {
  activeFilter: NotificationFilter;
  setFilter: (filter: NotificationFilter) => void;
  resetFilter: () => void;
}

export const useAdminNotificationsFilterStore =
  create<AdminNotificationsFilterState>()((set) => ({
    activeFilter: "all",

    setFilter: (filter) => set({ activeFilter: filter }),

    resetFilter: () => set({ activeFilter: "all" }),
  }));
