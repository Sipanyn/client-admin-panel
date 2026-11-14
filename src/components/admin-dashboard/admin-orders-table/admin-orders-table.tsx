import { useEffect, useState } from "react";

import ConfirmDialog from "@/base/confirmDialog/ConfirmDialog";
import OrderDetailsModal from "@/base/admin-order-details-modal/admin-order-details-modal";
import type { Order } from "@/stores/useAllOrdersStore";

// CSS module containing the custom inner scrollbar styles
import styles from "./admin-orders-table.module.css";

interface AdminOrdersTableProps {
  orders: Order[];
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Order["status"]) => void;
  onShippingStatusChange?: (
    id: string,
    shippingStatus: Order["shippingStatus"],
  ) => void;
}

const paymentStatusClasses = {
  unpaid: "bg-yellow-100 text-yellow-700",
  paid: "bg-green-100 text-green-700",
  failed: "bg-red-100 text-red-700",
  refunded: "bg-gray-100 text-gray-700",
} as const;

const orderStatusClasses = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  processing: "bg-indigo-100 text-indigo-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  refunded: "bg-gray-100 text-gray-700",
} as const;

function formatCurrency(value: number) {
  return `$${value.toFixed(2)}`;
}

function formatDate(value: string) {
  const date = new Date(value);

  return {
    date: date.toLocaleDateString(),
    time: date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

// Columns:
// Order | Customer | Date | Items | Total | Payment | Status | Actions
const gridColumns =
  "grid grid-cols-[1.3fr_1.3fr_1fr_0.6fr_0.8fr_1fr_1fr_0.8fr] gap-4 items-center";

export default function AdminOrdersTable({
  orders,
  onDelete,
  onStatusChange,
  onShippingStatusChange,
}: AdminOrdersTableProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [localOrders, setLocalOrders] = useState<Order[]>(orders);

  useEffect(() => {
    setLocalOrders(orders);

    setSelectedOrder((prevSelectedOrder) => {
      if (!prevSelectedOrder) return null;

      const updatedSelectedOrder = orders.find(
        (order) => order.id === prevSelectedOrder.id,
      );

      return updatedSelectedOrder ?? null;
    });
  }, [orders]);

  const handleConfirmDelete = () => {
    if (!deleteId) return;

    onDelete(deleteId);

    if (selectedOrder?.id === deleteId) {
      setSelectedOrder(null);
    }

    setDeleteId(null);
  };

  const handleStatusChange = (id: string, status: Order["status"]) => {
    let nextShippingStatus: Order["shippingStatus"] | null = null;
    let shouldSyncShipping = false;

    setLocalOrders((prevOrders) =>
      prevOrders.map((order) => {
        if (order.id !== id) return order;

        let shippingStatus = order.shippingStatus;

        if (status === "shipped") {
          shippingStatus = "shipped";
        }

        if (status === "delivered") {
          shippingStatus = "delivered";
        }

        nextShippingStatus = shippingStatus;
        shouldSyncShipping = shippingStatus !== order.shippingStatus;

        return {
          ...order,
          status,
          shippingStatus,
        };
      }),
    );

    setSelectedOrder((prevOrder) => {
      if (!prevOrder || prevOrder.id !== id) return prevOrder;

      let shippingStatus = prevOrder.shippingStatus;

      if (status === "shipped") {
        shippingStatus = "shipped";
      }

      if (status === "delivered") {
        shippingStatus = "delivered";
      }

      return {
        ...prevOrder,
        status,
        shippingStatus,
      };
    });

    onStatusChange(id, status);

    if (shouldSyncShipping && nextShippingStatus) {
      onShippingStatusChange?.(id, nextShippingStatus);
    }
  };

  const handleShippingStatusChange = (
    id: string,
    shippingStatus: Order["shippingStatus"],
  ) => {
    let nextOrderStatus: Order["status"] | null = null;
    let shouldSyncOrderStatus = false;

    setLocalOrders((prevOrders) =>
      prevOrders.map((order) => {
        if (order.id !== id) return order;

        let status = order.status;

        if (shippingStatus === "shipped") {
          status = "shipped";
        }

        if (shippingStatus === "delivered") {
          status = "delivered";
        }

        nextOrderStatus = status;
        shouldSyncOrderStatus = status !== order.status;

        return {
          ...order,
          shippingStatus,
          status,
        };
      }),
    );

    setSelectedOrder((prevOrder) => {
      if (!prevOrder || prevOrder.id !== id) return prevOrder;

      let status = prevOrder.status;

      if (shippingStatus === "shipped") {
        status = "shipped";
      }

      if (shippingStatus === "delivered") {
        status = "delivered";
      }

      return {
        ...prevOrder,
        shippingStatus,
        status,
      };
    });

    onShippingStatusChange?.(id, shippingStatus);

    if (shouldSyncOrderStatus && nextOrderStatus) {
      onStatusChange(id, nextOrderStatus);
    }
  };

  return (
    <>
      {/* Outer border & styling wrapper */}
      <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white p-1 shadow-sm">
        {/* Horizontal scroll container for smaller screens */}
        <div className="w-full overflow-x-auto">
          {/* Table Container formatted with flex layout */}
          <div className="flex min-w-240 flex-col">
            {/* Thead styled as a block containing a grid row */}
            <div className="rounded-t-xl bg-linear-to-r from-wood to-wood-dark px-5 py-3.5 text-white">
              <div className={gridColumns}>
                <div className="font-medium">Order</div>
                <div className="font-medium">Customer</div>
                <div className="font-medium">Date</div>
                <div className="font-medium">Items</div>
                <div className="font-medium">Total</div>
                <div className="font-medium">Payment</div>
                <div className="font-medium">Status</div>
                <div className="pr-4 text-right font-medium">Actions</div>
              </div>
            </div>

            {/* Tbody styled as a scrollable container with custom inner scrollbar */}
            <div
              className={`max-h-125 overflow-y-auto divide-y divide-gray-100 p-1.5 ${styles.custom_scrollBar}`}
            >
              {localOrders.map((order) => {
                const formatted = formatDate(order.createdAt);

                return (
                  <div
                    key={order.id}
                    className={`${gridColumns} px-5 py-4 transition-colors hover:bg-gray-50/50`}
                  >
                    <div>
                      <p className="truncate font-medium text-gray-900">
                        {order.orderNumber}
                      </p>

                      <p className="mt-1 truncate font-mono text-xs text-gray-400">
                        ID: {order.id.slice(0, 8)}...
                      </p>
                    </div>

                    <div className="truncate">
                      <p className="truncate font-medium text-gray-900">
                        {order.customer.name}
                      </p>

                      <p className="mt-1 truncate text-xs text-gray-500">
                        {order.customer.phone}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-800">{formatted.date}</p>

                      <p className="mt-1 text-xs text-gray-400">
                        {formatted.time}
                      </p>
                    </div>

                    <div className="pl-2 font-medium text-gray-700">
                      {order.items.length}
                    </div>

                    <div className="font-semibold text-gray-900">
                      {formatCurrency(order.total)}
                    </div>

                    {/* Payment Status Badge */}
                    <div>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${paymentStatusClasses[order.paymentStatus]}`}
                      >
                        {order.paymentStatus}
                      </span>
                    </div>

                    {/* Order Status Badge - read-only */}
                    <div>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${orderStatusClasses[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-1.5 pr-2">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-wood"
                        aria-label="View order details"
                      >
                        <i className="bi bi-eye"></i>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteId(order.id)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                        aria-label="Delete order"
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </div>
                  </div>
                );
              })}

              {localOrders.length === 0 ? (
                <div className="px-5 py-12 text-center text-gray-400">
                  No orders match the selected filters.
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteId(null);
        }}
        description="Are you sure you want to remove this order?"
        confirmText="Yes, Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        variant="trash"
      />

      <OrderDetailsModal
        open={selectedOrder !== null}
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onStatusChange={handleStatusChange}
        onShippingStatusChange={handleShippingStatusChange}
      />
    </>
  );
}
