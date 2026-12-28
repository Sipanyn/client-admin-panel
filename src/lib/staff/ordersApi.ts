import type { Order, OrderStatus } from "@/stores/useAllOrdersStore";
import { staffApi } from "./client";
import { useStaffAuthStore } from "@/stores/staffAuthStore";

// The UI spells it "cancelled", the backend "canceled".
const STATUS: Record<string, OrderStatus> = { canceled: "cancelled" };

/* eslint-disable @typescript-eslint/no-explicit-any */
const toOrder = (o: any): Order => {
  const status = (STATUS[o.status] ?? o.status) as OrderStatus;
  return {
    id: String(o.id),
    orderNumber: o.order_code,
    customer: {
      name: o.customer?.name ?? "-",
      phone: o.customer?.phone ?? "-",
      email: o.customer?.email,
    },
    items: (o.items ?? []).map((i: any, index: number) => ({
      id: String(index),
      productId: String(i.product_id ?? ""),
      productName: i.product_name ?? "-",
      productImage: o.design_image ?? undefined,
      sku: String(i.product_id ?? "-"),
      quantity: Number(i.quantity),
      price: Number(i.price),
      total: Number(i.price) * Number(i.quantity),
    })),
    status,
    paymentStatus: ["paid", "failed", "refunded"].includes(o.payment_status)
      ? o.payment_status
      : "unpaid",
    shippingStatus:
      status === "shipped" || status === "delivered" || status === "returned"
        ? status
        : "not_shipped",
    subtotal: 0,
    discount: 0,
    shippingCost: 0,
    tax: 0,
    total: Number(o.total_amount) || 0,
    notes: [o.description, o.dimensions, o.material]
      .filter(Boolean)
      .join(" | "),
    createdAt: o.date,
    factoryId: o.factory ? String(o.factory.id) : undefined,
    factoryName: o.factory?.name,
    designImage: o.design_image ?? undefined,
    description: o.description ?? undefined,
    dimensions: o.dimensions ?? undefined,
    material: o.material ?? undefined,
  };
};

export const listOrders = async () => {
  const role = useStaffAuthStore.getState().user?.role;
  const path = role === "support" ? "/support/orders" : "/admin/orders";
  return (await staffApi.get<any[]>(path)).map(toOrder);
};

export const updateOrderStatus = async (id: string, status: OrderStatus) =>
  toOrder(
    await staffApi.post<any>(`/support/orders/${id}/status`, {
      status: status === "cancelled" ? "canceled" : status,
    }),
  );

export const confirmOrder = async (id: string) =>
  toOrder(await staffApi.post<any>(`/admin/orders/${id}/confirm`));

export const assignFactory = async (id: string, vendorId: string) =>
  toOrder(
    await staffApi.post<any>(`/admin/orders/${id}/assign-factory`, {
      vendor_id: Number(vendorId),
    }),
  );

export const inspectOrder = (
  id: string,
  status: "passed" | "failed",
  notes: string,
) =>
  staffApi.post(`/admin/orders/${id}/quality-inspection`, {
    status,
    notes: notes || undefined,
  });
