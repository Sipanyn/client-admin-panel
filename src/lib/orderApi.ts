import type { OrderItem } from "@/constants/orders";
import { api } from "./api";

export type CustomerDashboard = {
  total_orders: number;
  in_production: number;
  delivered: number;
  canceled: number;
};

const STEP_BY_STATUS: Record<string, number> = {
  confirmed: 0,
  in_production: 1,
  quality_check: 2,
  shipped: 3,
  delivered: 4,
};

export const getCustomerDashboard = (signal?: AbortSignal) =>
  api.get<CustomerDashboard>("/customer/dashboard", { signal });

type ServerOrder = {
  id: number;
  order_code: string;
  date: string | null;
  status: string;
  progress_step: number | null;
  tracking_number: string | null;
  payment_status: string;
  total_amount: number;
  description: string | null;
  dimensions: string | null;
  material: string | null;
  design_image: string | null;
  factory_notes: string | null;
  factory: { id: number; name: string } | null;
  items?: {
    product_id: number;
    quantity: number;
    price: number;
    product_name: string | null;
  }[];
};

const toUiStatus = (status: string): OrderItem["status"] => {
  switch (status) {
    case "delivered":
      return "delivered";
    case "canceled":
      return "canceled";
    case "returned":
      return "returned";
    default:
      return "inProgress"; // pending, confirmed, in_production
  }
};

const fromServerOrder = (o: ServerOrder): OrderItem => {
  const name = (o.items ?? [])
    .map((i) => i.product_name)
    .filter(Boolean)
    .join(", ");
  return {
    id: String(o.id),
    date: o.date ?? "",
    orderCode: o.order_code,
    productNameEn: name,
    productNameFa: name,
    price: o.total_amount,
    status: toUiStatus(o.status),
    images: o.design_image ? [o.design_image] : [], // no product images in API yet
    progressStep: o.progress_step ?? STEP_BY_STATUS[o.status],
    factoryName: o.factory?.name,
    canCancel: o.status === "pending" || o.status === "confirmed",
  };
};

export const getOrders = async (signal?: AbortSignal) =>
  (await api.get<ServerOrder[]>("/customer/orders", { signal })).map(
    fromServerOrder,
  );

export const cancelOrderApi = async (id: string) => {
  await api.post<ServerOrder>(`/customer/orders/${id}/cancel`);
};
