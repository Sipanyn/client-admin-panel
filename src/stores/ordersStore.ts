import { create } from "zustand";
import type { OrderItem } from "@/constants/orders";
import { cancelOrderApi, getOrders } from "@/lib/orderApi";
import { useAuthStore } from "./authStore";

interface OrdersStore {
  orders: OrderItem[];
  isLoading: boolean;
  isLoaded: boolean;
  loadError: string | null;
  fetchOrders: () => Promise<void>;
  cancelOrder: (id: string) => Promise<void>;
}

export const useOrdersStore = create<OrdersStore>((set, get) => ({
  orders: [],
  isLoading: false,
  isLoaded: false,
  loadError: null,

  fetchOrders: async () => {
    set({ isLoading: true, loadError: null });
    try {
      set({ orders: await getOrders(), isLoaded: true });
    } catch (error) {
      set({
        loadError:
          error instanceof Error ? error.message : "Failed to load orders",
      });
    } finally {
      set({ isLoading: false });
    }
  },

  cancelOrder: async (id) => {
    try {
      await cancelOrderApi(id);
    } finally {
      await get().fetchOrders();
    }
  },
}));

useAuthStore.subscribe((state, previous) => {
  if (state.user?.id !== previous.user?.id) {
    useOrdersStore.setState({
      orders: [],
      isLoading: false,
      isLoaded: false,
      loadError: null,
    });
  }
});
