import { listOrders } from "@/lib/staff/ordersApi";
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
}

interface OrdersStore {
  orders: Order[];
  error: string | null;
  fetch: () => Promise<void>;
}

const useAllOrdersStore = create<OrdersStore>((set) => ({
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
}));

export default useAllOrdersStore;
