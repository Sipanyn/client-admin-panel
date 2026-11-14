import { create } from "zustand";

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: "admin" | "manager" | "staff" | "user";
  status: "active" | "inactive";
  createdAt?: string;
}

interface UsersStore {
  users: User[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  fetchUsers: () => Promise<void>;
  createUser: (user: Omit<User, "id">) => Promise<void>;
  updateUser: (id: string, user: Omit<User, "id">) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  setSearchTerm: (value: string) => void;
}

export const useAllUsersStore = create<UsersStore>((set, get) => ({
  users: [
    {
      id: "1",
      fullName: "John Smith",
      email: "john@example.com",
      phone: "+1 555 111 222",
      role: "admin",
      status: "active",
      createdAt: "2025-01-01",
    },
    {
      id: "2",
      fullName: "Sarah Johnson",
      email: "sarah@example.com",
      phone: "+1 555 333 444",
      role: "manager",
      status: "active",
      createdAt: "2025-01-05",
    },
    {
      id: "3",
      fullName: "Frank Green",
      email: "frank@example.com",
      phone: "+1 555 333 111",
      role: "user",
      status: "active",
      createdAt: "2025-01-05",
    },
  ],
  loading: false,
  error: null,
  searchTerm: "",

  setSearchTerm: (value) => set({ searchTerm: value }),

  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
    } catch {
      set({ error: "Failed to fetch users" });
    } finally {
      set({ loading: false });
    }
  },

  createUser: async (user) => {
    set({ loading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newUser: User = {
        ...user,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString().split("T")[0],
      };

      set({ users: [newUser, ...get().users] });
    } catch {
      set({ error: "Failed to create user" });
    } finally {
      set({ loading: false });
    }
  },

  updateUser: async (id, updatedUser) => {
    set({ loading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      set({
        users: get().users.map((user) =>
          user.id === id ? { ...user, ...updatedUser } : user,
        ),
      });
    } catch {
      set({ error: "Failed to update user" });
    } finally {
      set({ loading: false });
    }
  },

  deleteUser: async (id) => {
    set({ loading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      set({
        users: get().users.filter((user) => user.id !== id),
      });
    } catch {
      set({ error: "Failed to delete user" });
    } finally {
      set({ loading: false });
    }
  },
}));
