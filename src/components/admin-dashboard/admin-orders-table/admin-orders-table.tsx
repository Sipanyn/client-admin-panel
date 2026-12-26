import { useState } from "react";
import { useTranslation } from "react-i18next";
import OrderDetailsModal from "@/base/admin-order-details-modal/admin-order-details-modal";
import type { Order } from "@/stores/useAllOrdersStore";
import styles from "./admin-orders-table.module.css";

const paymentClasses = {
  unpaid: "bg-yellow-100 text-yellow-700",
  paid: "bg-green-100 text-green-700",
  failed: "bg-red-100 text-red-700",
  refunded: "bg-gray-100 text-gray-700",
} as const;

const statusClasses = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  in_production: "bg-indigo-100 text-indigo-700",
  quality_check: "bg-amber-100 text-amber-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  returned: "bg-gray-100 text-gray-700",
} as const;

const grid =
  "grid grid-cols-[1.3fr_1.3fr_1fr_0.6fr_0.8fr_1fr_1fr_0.8fr] gap-4 items-center";

const badge = "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold";

export default function AdminOrdersTable({ orders }: { orders: Order[] }) {
  const { t } = useTranslation("admin");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedOrder = orders.find((o) => o.id === selectedId) ?? null;

  return (
    <>
      <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white p-1 shadow-sm">
        <div className="w-full overflow-x-auto">
          <div className="flex min-w-240 flex-col">
            <div className="rounded-t-xl bg-linear-to-r from-wood to-wood-dark px-5 py-3.5 text-white">
              <div className={grid}>
                {[
                  "order",
                  "customer",
                  "date",
                  "items",
                  "total",
                  "payment",
                  "status",
                  "actions",
                ].map((key) => (
                  <div key={key} className="font-medium">
                    {t(`orders.columns.${key}`)}
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`max-h-125 divide-y divide-gray-100 overflow-y-auto p-1.5 ${styles.custom_scrollBar}`}
            >
              {orders.map((order) => (
                <div
                  key={order.id}
                  className={`${grid} px-5 py-4 hover:bg-gray-50/50`}
                >
                  <p className="truncate font-medium text-gray-900">
                    {order.orderNumber}
                  </p>
                  <div>
                    <p className="truncate font-medium text-gray-900">
                      {order.customer.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-gray-500">
                      {order.customer.phone}
                    </p>
                  </div>
                  <p className="text-sm text-gray-800">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  <div className="font-medium text-gray-700">
                    {order.items.length}
                  </div>
                  <div className="font-semibold text-gray-900">
                    ${order.total.toFixed(2)}
                  </div>
                  <div>
                    <span
                      className={`${badge} ${paymentClasses[order.paymentStatus]}`}
                    >
                      {t(`orders.paymentStatus.${order.paymentStatus}`)}
                    </span>
                  </div>
                  <div>
                    <span className={`${badge} ${statusClasses[order.status]}`}>
                      {t(`orders.status.${order.status}`)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(order.id)}
                    aria-label={t("orders.view")}
                    className="h-9 w-9 cursor-pointer rounded-lg text-gray-500 hover:bg-gray-100 hover:text-wood"
                  >
                    <i className="bi bi-eye" />
                  </button>
                </div>
              ))}

              {orders.length === 0 && (
                <div className="px-5 py-12 text-center text-gray-400">
                  {t("orders.empty")}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <OrderDetailsModal
        open={selectedOrder !== null}
        order={selectedOrder}
        onClose={() => setSelectedId(null)}
      />
    </>
  );
}
