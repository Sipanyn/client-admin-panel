import { create } from "zustand";

export interface Manufacturer {
  id: string;
  name: string;
  ceoName: string;
  email: string;
  phone: string;
  address: string;
}

const manufacturers: Manufacturer[] = [
  {
    id: "1",
    name: "Aras Wood",
    ceoName: "Ali Karimi",
    email: "info@araswood.com",
    phone: "+98 912 123 4567",
    address: "Urmia, West Azerbaijan, Iran",
  },
  {
    id: "2",
    name: "Modern Build Co",
    ceoName: "Reza Ahmadi",
    email: "contact@modernbuild.com",
    phone: "+98 914 555 6677",
    address: "Tabriz, East Azerbaijan, Iran",
  },
  {
    id: "3",
    name: "Pars Industrial Group",
    ceoName: "Hossein Moradi",
    email: "sales@parsindustrial.com",
    phone: "+98 911 234 8899",
    address: "Tehran, Iran",
  },
  {
    id: "4",
    name: "Caspian Timber",
    ceoName: "Mehdi Jafari",
    email: "support@caspiantimber.com",
    phone: "+98 913 777 1122",
    address: "Rasht, Gilan, Iran",
  },
  {
    id: "5",
    name: "Azar Furniture Supply",
    ceoName: "Saeed Mohammadi",
    email: "office@azarfurniture.com",
    phone: "+98 915 888 3344",
    address: "Urmia, West Azerbaijan, Iran",
  },
];

interface ManufacturerStore {
  manufacturers: Manufacturer[];
  loading: boolean;
  error: string | null;
  fetchManufacturers: () => Promise<void>;
  createManufacturer: (data: Omit<Manufacturer, "id">) => Promise<void>;
  removeManufacturer: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useAllManufacturersStore = create<ManufacturerStore>((set) => ({
  manufacturers,
  loading: false,
  error: null,

  fetchManufacturers: async () => {
    set({ loading: true, error: null });
    try {
      set({ manufacturers });
    } catch (err: any) {
      set({ error: err.message || "Something went wrong while fetching data" });
    } finally {
      set({ loading: false });
    }
  },

  createManufacturer: async (data) => {
    set({ loading: true, error: null });
    try {
      const newManufacturer: Manufacturer = {
        id: crypto.randomUUID(),
        ...data,
      };

      set((state) => ({
        manufacturers: [newManufacturer, ...state.manufacturers],
      }));
    } catch (err: any) {
      set({ error: err.message || "Failed to add manufacturer" });
      throw err;
    } finally {
      set({ loading: false });
    }
  },

  removeManufacturer: async (id) => {
    set({ loading: true, error: null });
    try {
      set((state) => ({
        manufacturers: state.manufacturers.filter((item) => item.id !== id),
      }));
    } catch (err: any) {
      set({ error: err.message || "Failed to delete manufacturer" });
    } finally {
      set({ loading: false });
    }
  },

  clearError: () => set({ error: null }),
}));
