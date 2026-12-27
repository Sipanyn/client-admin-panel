import { create } from "zustand";
import {
  updateVendor,
  createVendor,
  deleteVendor,
  listVendors,
  type ServerVendor,
} from "@/lib/staff/vendorApi";
import { ApiError } from "@/lib/staff/client";
import { generatePassword } from "@/lib/staff/password";

export interface Manufacturer {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  ordersCount: number;
}

export type ManufacturerInput = {
  name: string;
  email: string;
  phone: string;
};

const toManufacturer = (v: ServerVendor): Manufacturer => ({
  id: String(v.id),
  name: v.name,
  email: v.email,
  phone: v.phone ?? "",
  status: v.status,
  ordersCount: v.orders_count ?? 0,
});

const messageOf = (
  err: unknown,
  code: "load_failed" | "create_failed" | "delete_failed",
) =>
  err instanceof ApiError && err.status >= 400 && err.status < 500
    ? err.message
    : code;

interface ManufacturerStore {
  manufacturers: Manufacturer[];
  loading: boolean;
  error: string | null;
  fetchManufacturers: () => Promise<void>;
  // Resolves with the generated password, to be shown once.
  createManufacturer: (
    data: ManufacturerInput,
  ) => Promise<{ email: string; password: string }>;
  updateManufacturer: (
    id: string,
    data: { name: string; phone: string },
  ) => Promise<void>;
  removeManufacturer: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useAllManufacturersStore = create<ManufacturerStore>((set) => ({
  manufacturers: [],
  loading: false,
  error: null,

  fetchManufacturers: async () => {
    set({ loading: true, error: null });
    try {
      const list = await listVendors();
      set({ manufacturers: list.map(toManufacturer) });
    } catch (err) {
      set({ error: messageOf(err, "load_failed") });
    } finally {
      set({ loading: false });
    }
  },

  createManufacturer: async (data) => {
    set({ error: null });
    const password = generatePassword();
    try {
      const created = await createVendor({
        name: data.name,
        email: data.email,
        phone: data.phone,
        password,
      });

      const row = toManufacturer(created);
      set((state) => ({ manufacturers: [row, ...state.manufacturers] }));
      return { email: data.email, password };
    } catch (err) {
      set({ error: messageOf(err, "create_failed") });
      throw err;
    }
  },

  updateManufacturer: async (id, data) => {
    const updated = await updateVendor(id, data);
    set((state) => ({
      manufacturers: state.manufacturers.map((m) =>
        m.id === id
          ? { ...m, name: updated.name, phone: updated.phone ?? "" }
          : m,
      ),
    }));
  },

  removeManufacturer: async (id) => {
    set({ error: null });
    try {
      await deleteVendor(id);
      set((state) => ({
        manufacturers: state.manufacturers.filter((m) => m.id !== id),
      }));
    } catch (err) {
      // A manufacturer with orders usually can't be deleted.
      set({ error: messageOf(err, "delete_failed") });
    }
  },

  clearError: () => set({ error: null }),
}));
