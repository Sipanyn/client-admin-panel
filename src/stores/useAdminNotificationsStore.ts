// src/stores/useAdminNotificationsStore.ts
import { create } from "zustand";
import type { AdminNotification } from "@/components/types/types";
import { mockAdminNotifications } from "@/constants/admin-notifications.data";

interface AdminNotificationsState {
  items: AdminNotification[];
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearNotifications: () => void;
  setNotifications: (items: AdminNotification[]) => void;
}

export const useAdminNotificationsStore = create<AdminNotificationsState>()(
  (set) => ({
    items: mockAdminNotifications,

    markAsRead: (id) =>
      set((state) => ({
        items: state.items.map((item) =>
          item.id === id ? { ...item, isRead: true } : item,
        ),
      })),

    markAllAsRead: () =>
      set((state) => ({
        items: state.items.map((item) => ({ ...item, isRead: true })),
      })),

    deleteNotification: (id) =>
      set((state) => ({
        items: state.items.filter((item) => item.id !== id),
      })),

    clearNotifications: () => set({ items: [] }),

    setNotifications: (items) => set({ items }),
  }),
);
