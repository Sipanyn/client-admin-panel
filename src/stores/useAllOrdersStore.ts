import {
  listOrders,
  confirmOrder,
  assignFactory,
  inspectOrder,
  updateOrderStatus,
} from "@/lib/staff/ordersApi";
import { create } from "zustand";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "in_production"
  | "quality_check"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

export type PaymentStatus = "unpaid" | "paid" | "failed" | "refunded";

export type ShippingStatus =
  | "not_shipped"
  | "preparing"
  | "shipped"
  | "delivered"
  | "returned"
  | "packed"
  | "in_transit";

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage?: string;
  sku: string;
  quantity: number;
  price: number;
  total: number;
}

export interface OrderCustomer {
  id?: string;
  name: string;
  phone: string;
  email?: string;
}

export interface OrderAddress {
  province?: string;
  city?: string;
  addressLine: string;
  postalCode?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: OrderCustomer;
  items: OrderItem[];

  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingStatus: ShippingStatus;

  paymentMethod?: string;
  shippingMethod?: string;

  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;

  notes?: string;
  address?: OrderAddress;

  createdAt: string;
  updatedAt?: string;

  factoryId?: string;
  factoryName?: string;
  designImage?: string;
  description?: string;
  dimensions?: string;
  material?: string;
}

interface OrdersStore {
  orders: Order[];
  error: string | null;
  fetch: () => Promise<void>;
  confirm: (id: string) => Promise<void>;
  assign: (id: string, vendorId: string) => Promise<void>;
  inspect: (
    id: string,
    status: "passed" | "failed",
    notes: string,
  ) => Promise<void>;
  setStatus: (id: string, status: OrderStatus) => Promise<void>;
}

const replace = (orders: Order[], next: Order) =>
  orders.map((o) => (o.id === next.id ? next : o));

const useAllOrdersStore = create<OrdersStore>((set, get) => ({
  orders: [],
  error: null,
  fetch: async () => {
    set({ error: null });
    try {
      set({ orders: await listOrders() });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : "Could not load orders" });
    }
  },
  confirm: async (id) => {
    const order = await confirmOrder(id);
    set((s) => ({ orders: replace(s.orders, order) }));
  },
  assign: async (id, vendorId) => {
    const order = await assignFactory(id, vendorId);
    set((s) => ({ orders: replace(s.orders, order) }));
  },
  inspect: async (id, status, notes) => {
    await inspectOrder(id, status, notes);
    await get().fetch(); // the response has no order, so reload
  },
  setStatus: async (id, status) => {
    const order = await updateOrderStatus(id, status);
    set((s) => ({ orders: replace(s.orders, order) }));
  },
}));

export default useAllOrdersStore;
