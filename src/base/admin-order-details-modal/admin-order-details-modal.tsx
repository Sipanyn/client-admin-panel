// src/components/.../AdminOrderDetailsModal.tsx

import { useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";

import CustomSelect from "@/base/custom-select/custom-select";
import styles from "./admin-order-details-modal.module.css";
import type { Order } from "@/stores/useAllOrdersStore";
import { clx } from "@/utlities/clx";

interface OrderDetailsModalProps {
  open: boolean;
  order: Order | null;
  onClose: () => void;
  onStatusChange?: (id: string, status: Order["status"]) => void;
  onShippingStatusChange?: (
    id: string,
    shippingStatus: Order["shippingStatus"],
  ) => void;
}

function formatCurrency(value: number) {
  return `$${value.toFixed(2)}`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleString();
}

const statusClasses = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  processing: "bg-indigo-100 text-indigo-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  refunded: "bg-gray-100 text-gray-700",
} as const;

const paymentStatusClasses = {
  unpaid: "bg-yellow-100 text-yellow-700",
  paid: "bg-green-100 text-green-700",
  failed: "bg-red-100 text-red-700",
  refunded: "bg-gray-100 text-gray-700",
} as const;

const shippingStatusClasses = {
  not_shipped: "bg-gray-100 text-gray-700",
  preparing: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  packed: "bg-amber-100 text-amber-700",
  in_transit: "bg-blue-100 text-blue-700",
  returned: "bg-red-100 text-red-700",
} as const;

const orderStatusOptions = [
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "processing", label: "Processing" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
  { value: "refunded", label: "Refunded" },
] as const;

const shippingStatusOptions = [
  { value: "not_shipped", label: "Not Shipped" },
  { value: "preparing", label: "Preparing" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "returned", label: "Returned" },
] as const;

export default function AdminOrderDetailsModal({
  open,
  order,
  onClose,
  onStatusChange,
  onShippingStatusChange,
}: OrderDetailsModalProps) {
  useEffect(() => {
    const scrollContainer = document.getElementById(
      "admin-main-scrollable-content",
    );

    if (!scrollContainer) return;

    scrollContainer.style.overflowY = open && order ? "hidden" : "auto";

    return () => {
      scrollContainer.style.overflowY = "auto";
    };
  }, [open, order]);

  if (!order) return null;

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-60 bg-black/40 backdrop-blur-sm" />

        <Dialog.Content
          className={clx(
            "fixed left-1/2 top-1/2 z-70",
            "flex h-[85vh] max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-[85%]",
            "-translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden",
            "rounded-2xl bg-white shadow-xl focus:outline-none",
          )}
        >
          {/* Non-scrolling Modal Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-6 py-5">
            <div>
              <Dialog.Title className="font-sans text-2xl font-semibold text-gray-900">
                Order Details
              </Dialog.Title>

              <Dialog.Description className="mt-1 font-mono text-sm text-gray-500">
                {order.orderNumber}
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close order details"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </Dialog.Close>
          </div>

          {/* Scrollable Modal Body */}
          <div
            className={clx(
              "flex-1 overflow-y-auto py-4 pl-6 pr-2",
              styles.custom_scrollBar,
            )}
          >
            <div className="space-y-6 pr-2">
              {/* Quick statuses grid */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {/* Order Status Select */}
                <div className="rounded-2xl border border-gray-200 p-4">
                  <p className="mb-2 text-sm text-gray-500">Order Status</p>

                  <CustomSelect<Order["status"]>
                    value={order.status}
                    onChange={(value) => onStatusChange?.(order.id, value)}
                    options={orderStatusOptions}
                    className="w-full"
                    dropdownClassName="z-[999]"
                  />

                  <span
                    className={`mt-3 inline-flex rounded-full px-3 py-1 text-sm font-medium capitalize ${statusClasses[order.status]}`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Payment Status Badge */}
                <div className="rounded-2xl border border-gray-200 p-4">
                  <p className="text-sm text-gray-500">Payment Status</p>

                  <span
                    className={`mt-2 inline-flex rounded-full px-3 py-1 text-sm font-medium capitalize ${paymentStatusClasses[order.paymentStatus]}`}
                  >
                    {order.paymentStatus}
                  </span>
                </div>

                {/* Shipping Status Select */}
                <div className="rounded-2xl border border-gray-200 p-4">
                  <p className="mb-2 text-sm text-gray-500">Shipping Status</p>

                  <CustomSelect<Order["shippingStatus"]>
                    value={order.shippingStatus}
                    onChange={(value) =>
                      onShippingStatusChange?.(order.id, value)
                    }
                    options={shippingStatusOptions}
                    className="w-full"
                    dropdownClassName="z-[999]"
                  />

                  <span
                    className={`mt-3 inline-flex rounded-full px-3 py-1 text-sm font-medium capitalize ${shippingStatusClasses[order.shippingStatus]}`}
                  >
                    {order.shippingStatus.replace("_", " ")}
                  </span>
                </div>
              </div>

              {/* Customer / Order Metadata */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 p-5">
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">
                    Customer Information
                  </h3>

                  <div className="space-y-3 text-sm text-gray-700">
                    <p>
                      <span className="font-medium text-gray-900">Name:</span>{" "}
                      {order.customer.name}
                    </p>
                    <p>
                      <span className="font-medium text-gray-900">Phone:</span>{" "}
                      {order.customer.phone}
                    </p>
                    <p>
                      <span className="font-medium text-gray-900">Email:</span>{" "}
                      {order.customer.email || "-"}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-gray-200 p-5">
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">
                    Order Information
                  </h3>

                  <div className="space-y-3 text-sm text-gray-700">
                    <p>
                      <span className="font-medium text-gray-900">
                        Order Number:
                      </span>{" "}
                      {order.orderNumber}
                    </p>
                    <p>
                      <span className="font-medium text-gray-900">Date:</span>{" "}
                      {formatDate(order.createdAt)}
                    </p>
                    <p>
                      <span className="font-medium text-gray-900">
                        Payment Method:
                      </span>{" "}
                      {order.paymentMethod || "-"}
                    </p>
                    <p>
                      <span className="font-medium text-gray-900">
                        Shipping Method:
                      </span>{" "}
                      {order.shippingMethod || "-"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="rounded-2xl border border-gray-200 p-5">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Shipping Address
                </h3>

                <div className="text-sm text-gray-700">
                  {order.address ? (
                    <div className="space-y-2">
                      <p>{order.address.addressLine}</p>
                      <p>
                        {order.address.city || "-"},{" "}
                        {order.address.province || "-"}
                      </p>
                      <p>Postal Code: {order.address.postalCode || "-"}</p>
                    </div>
                  ) : (
                    <p>-</p>
                  )}
                </div>
              </div>

              {/* Order Items */}
              <div className="rounded-2xl border border-gray-200 p-5">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Order Items
                </h3>

                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border border-gray-100 p-3"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                        {item.productImage ? (
                          <img
                            src={item.productImage}
                            alt={item.productName}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-gray-400">
                            <i className="bi bi-image text-lg"></i>
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-gray-900">
                          {item.productName}
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          SKU: {item.sku}
                        </p>
                      </div>

                      <div className="shrink-0 text-right text-sm text-gray-700">
                        <p>Qty: {item.quantity}</p>
                        <p>{formatCurrency(item.price)}</p>
                        <p className="font-semibold text-gray-900">
                          {formatCurrency(item.total)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing calculations */}
              <div className="rounded-2xl border border-gray-200 p-5">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Price Summary
                </h3>

                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span>{formatCurrency(order.subtotal)}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span>Discount</span>
                    <span>- {formatCurrency(order.discount)}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span>Shipping</span>
                    <span>{formatCurrency(order.shippingCost)}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span>Tax</span>
                    <span>{formatCurrency(order.tax)}</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-base font-semibold text-gray-900">
                    <span>Total</span>
                    <span>{formatCurrency(order.total)}</span>
                  </div>
                </div>
              </div>

              {/* Additional Notes */}
              {order.notes ? (
                <div className="rounded-2xl border border-gray-200 p-5">
                  <h3 className="mb-3 text-lg font-semibold text-gray-900">
                    Notes
                  </h3>
                  <p className="text-sm text-gray-700">{order.notes}</p>
                </div>
              ) : null}
            </div>
          </div>

          {/* Non-scrolling Modal Footer */}
          <div className="flex shrink-0 items-center justify-end border-t border-gray-100 px-6 py-4">
            <Dialog.Close asChild>
              <button
                type="button"
                className="cursor-pointer rounded-xl border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Close
              </button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
