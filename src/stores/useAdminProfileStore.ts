import { create } from "zustand";

export interface AdminUser {
  name: string;
  avatar: string;
  role: string;
}

export const useAdminProfileStore = create<{
  user: AdminUser;
  setUser: (user: AdminUser) => void;
  updateUser: (patch: Partial<AdminUser>) => void;
}>((set) => ({
  user: {
    name: "John Doe",
    role: "Super Admin",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  },
  setUser: (user) => set({ user }),
  updateUser: (patch) =>
    set((state) => ({
      user: { ...state.user, ...patch },
    })),
}));
