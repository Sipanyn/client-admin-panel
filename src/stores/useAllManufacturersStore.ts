import { create } from "zustand";
import {
  createVendor,
  deleteVendor,
  listVendors,
  type ServerVendor,
} from "@/lib/staff/vendorApi";
import { ApiError } from "@/lib/api";

export interface Manufacturer {
  id: string;
  name: string;
  ceoName: string;
  email: string;
  phone: string;
  address: string;
  status: string;
  ordersCount: number;
}

export type ManufacturerInput = {
  name: string;
  ceoName: string;
  email: string;
  phone: string;
  address: string;
};

const toManufacturer = (v: ServerVendor): Manufacturer => ({
  id: String(v.id),
  name: v.name,
  ceoName: v.ceo_name ?? "",
  email: v.email,
  phone: v.phone ?? "",
  address: v.address ?? "",
  status: v.status,
  ordersCount: v.orders_count ?? 0,
});

// A random password without look-alike characters. The manufacturer can't change it themselves yet.
const generatePassword = () => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const limit = 256 - (256 % alphabet.length); // avoids a biased pick
  let out = "";
  while (out.length < 14) {
    const byte = crypto.getRandomValues(new Uint8Array(1))[0];
    if (byte < limit) out += alphabet[byte % alphabet.length];
  }
  return out;
};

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
        ceo_name: data.ceoName,
        address: data.address,
      });

      const row = toManufacturer({
        ...created,
        ceo_name: created.ceo_name ?? data.ceoName,
        address: created.address ?? data.address,
      });
      set((state) => ({ manufacturers: [row, ...state.manufacturers] }));
      return { email: data.email, password };
    } catch (err) {
      set({ error: messageOf(err, "create_failed") });
      throw err;
    }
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
