import { staffApi } from "./client";

export type DashboardStats = {
  customers: number;
  vendors: number;
  staff: number;
  orders: number;
  pendingOrders: number;
  deliveredOrders: number;
  revenue: number;
};

// What GET /admin/dashboard returns.
type ServerStats = {
  total_customers: number;
  total_vendors: number;
  total_staff: number;
  total_orders: number;
  pending_orders: number;
  delivered_orders: number;
  revenue: number;
};

export const getDashboardStats = async (
  signal?: AbortSignal,
): Promise<DashboardStats> => {
  const d = await staffApi.get<ServerStats>("/admin/dashboard", { signal });
  return {
    customers: d.total_customers,
    vendors: d.total_vendors,
    staff: d.total_staff,
    orders: d.total_orders,
    pendingOrders: d.pending_orders,
    deliveredOrders: d.delivered_orders,
    revenue: Number(d.revenue) || 0,
  };
};
