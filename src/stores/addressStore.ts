import { create } from "zustand";
import type { AddressData } from "@/components/types/types";
import { useAuthStore } from "./authStore";
import {
  createAddress,
  deleteAddressApi,
  getAddresses,
  setDefaultAddressApi,
  updateAddressApi,
} from "@/lib/addressApi";

interface AddressStore {
  addresses: AddressData[];
  isLoading: boolean;
  isLoaded: boolean;
  loadError: string | null;
  fetchAddresses: () => Promise<void>;
  addAddress: (address: Omit<AddressData, "id">) => Promise<void>;
  updateAddress: (address: AddressData) => Promise<void>;
  deleteAddress: (id: string) => Promise<void>;
  setDefault: (id: string) => Promise<void>;
}

export const useAddressStore = create<AddressStore>((set, get) => ({
  addresses: [],
  isLoading: false,
  isLoaded: false,
  loadError: null,

  fetchAddresses: async () => {
    set({ isLoading: true, loadError: null });
    try {
      const addresses = await getAddresses();
      set({ addresses, isLoaded: true });
    } catch (error) {
      set({
        loadError:
          error instanceof Error ? error.message : "Failed to load addresses",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  addAddress: async (address) => {
    const isFirst = get().addresses.length === 0;
    await createAddress({
      ...address,
      isDefault: isFirst || address.isDefault,
    });
    await get().fetchAddresses();
  },

  updateAddress: async (address) => {
    await updateAddressApi(address);
    await get().fetchAddresses();
  },

  deleteAddress: async (id) => {
    await deleteAddressApi(id);
    await get().fetchAddresses();
  },

  setDefault: async (id) => {
    await setDefaultAddressApi(id);
    await get().fetchAddresses();
  },
}));

useAuthStore.subscribe((state, previous) => {
  if (state.user?.id !== previous.user?.id) {
    useAddressStore.setState({
      addresses: [],
      isLoading: false,
      isLoaded: false,
      loadError: null,
    });
  }
});
