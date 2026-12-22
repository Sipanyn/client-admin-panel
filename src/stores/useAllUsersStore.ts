import { create } from "zustand";
import { ApiError } from "@/lib/staff/client";
import { generatePassword } from "@/lib/staff/password";
import {
  createCustomer,
  createStaff,
  deleteCustomer,
  deleteStaff,
  listCustomers,
  listStaff,
  updateCustomer,
  updateStaff,
} from "@/lib/staff/usersApi";

export type UserKind = "customer" | "staff";

export interface User {
  id: string;
  kind: UserKind;
  fullName: string;
  email: string;
  phone: string;
  role: "admin" | "support" | "user";
  status: "active" | "inactive";
  ordersCount: number;
  createdAt?: string;
}

export type UserInput = {
  kind: UserKind;
  fullName: string;
  email: string;
  phone: string;
  role: User["role"];
  status: User["status"];
};

const split = (id: string) => {
  const [kind, raw] = id.split(":");
  return { kind: kind as UserKind, raw };
};

interface UsersStore {
  users: User[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  fetchUsers: (silent?: boolean) => Promise<void>;
  // Resolves with the generated password, to be shown once.
  createUser: (
    input: UserInput,
  ) => Promise<{ email: string; password: string }>;
  updateUser: (id: string, input: UserInput) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  setSearchTerm: (value: string) => void;
  clearError: () => void;
}

export const useAllUsersStore = create<UsersStore>((set, get) => ({
  users: [],
  loading: false,
  error: null,
  searchTerm: "",

  setSearchTerm: (value) => set({ searchTerm: value }),
  clearError: () => set({ error: null }),

  fetchUsers: async (silent = false) => {
    if (!silent) set({ loading: true });
    set({ error: null });
    try {
      const [customers, staff] = await Promise.all([
        listCustomers(),
        listStaff(),
      ]);
      const rows: User[] = [
        ...staff.map<User>((s) => ({
          id: `staff:${s.id}`,
          kind: "staff",
          fullName: s.name,
          email: s.email,
          phone: s.phone ?? "",
          role: s.role === "admin" ? "admin" : "support",
          status: "active",
          ordersCount: 0,
          createdAt: s.created_at?.slice(0, 10),
        })),
        ...customers.map<User>((c) => ({
          id: `customer:${c.id}`,
          kind: "customer",
          fullName: c.name,
          email: c.email,
          phone: c.phone ?? "",
          role: "user",
          status: c.status === "active" ? "active" : "inactive",
          ordersCount: c.orders_count ?? 0,
          createdAt: c.created_at?.slice(0, 10),
        })),
      ];
      set({ users: rows });
    } catch (err) {
      set({
        error:
          err instanceof ApiError && err.status >= 400 && err.status < 500
            ? err.message
            : "load_failed",
      });
    } finally {
      set({ loading: false });
    }
  },

  createUser: async (input) => {
    const password = generatePassword();
    const phone = input.phone.trim() || undefined;

    if (input.kind === "customer") {
      await createCustomer({
        name: input.fullName,
        email: input.email,
        phone,
        password,
        status: input.status,
      });
    } else {
      await createStaff({
        name: input.fullName,
        email: input.email,
        role: input.role,
        phone,
        password,
      });
    }
    await get().fetchUsers(true);
    return { email: input.email, password };
  },

  updateUser: async (id, input) => {
    const { kind, raw } = split(id);
    const phone = input.phone.trim() || undefined;

    if (kind === "customer")
      await updateCustomer(raw, {
        name: input.fullName,
        phone,
        status: input.status,
      });
    else
      await updateStaff(raw, { name: input.fullName, role: input.role, phone });
    await get().fetchUsers(true);
  },

  deleteUser: async (id) => {
    const { kind, raw } = split(id);
    if (kind === "customer") await deleteCustomer(raw);
    else await deleteStaff(raw);
    set((state) => ({ users: state.users.filter((u) => u.id !== id) }));
  },
}));
