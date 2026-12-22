import { create } from "zustand";
import { ApiError } from "@/lib/staff/client";
import {
  createProvider,
  deleteProvider,
  listProviders,
  setDefaultProvider,
  updateProvider,
  type AiProvider,
  type AiProviderInput,
} from "@/lib/staff/aiProvidersApi";

type State = {
  providers: AiProvider[];
  loading: boolean;
  error: string | null;
  fetch: (silent?: boolean) => Promise<void>;
  save: (id: number | null, input: AiProviderInput) => Promise<void>;
  remove: (id: number) => Promise<void>;
  makeDefault: (id: number) => Promise<void>;
  clearError: () => void;
};

export const useAiProvidersStore = create<State>((set, get) => ({
  providers: [],
  loading: false,
  error: null,

  fetch: async (silent = false) => {
    if (!silent) set({ loading: true });
    set({ error: null });
    try {
      set({ providers: await listProviders() });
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

  save: async (id, input) => {
    if (id === null) await createProvider(input);
    else await updateProvider(id, input);
    await get().fetch(true);
  },

  remove: async (id) => {
    await deleteProvider(id);
    await get().fetch(true);
  },

  makeDefault: async (id) => {
    await setDefaultProvider(id);
    await get().fetch(true);
  },

  clearError: () => set({ error: null }),
}));
