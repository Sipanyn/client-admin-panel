import { create } from "zustand";

type ManufacturerStore = {
  selectedManufacturer: number | null;
  selectManufacturer: (id: number) => void;
  toggleManufacturer: (id: number) => void;
  clearSelectedManufacturer: () => void;
};

export const useManufacturerStore = create<ManufacturerStore>((set) => ({
  selectedManufacturer: null,

  selectManufacturer: (id: number) => {
    set({ selectedManufacturer: id });
  },

  toggleManufacturer: (id: number) => {
    set((state) => ({
      selectedManufacturer: state.selectedManufacturer === id ? null : id,
    }));
  },

  clearSelectedManufacturer: () => {
    set({ selectedManufacturer: null });
  },
}));
