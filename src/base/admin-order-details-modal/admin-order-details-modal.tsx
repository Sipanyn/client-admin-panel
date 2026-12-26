import * as Dialog from "@radix-ui/react-dialog";
import { useTranslation } from "react-i18next";
import type { Order } from "@/stores/useAllOrdersStore";

type Props = { open: boolean; order: Order | null; onClose: () => void };

const card =
  "rounded-2xl border border-gray-200 p-5 text-sm text-gray-700 space-y-2";
const heading = "text-lg font-semibold text-gray-900";

export default function AdminOrderDetailsModal({
  open,
  order,
  onClose,
}: Props) {
  const { t } = useTranslation("admin");
  if (!order) return null;

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-60 bg-black/40 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-70 max-h-[85vh] w-[calc(100vw-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 space-y-4 overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-xl font-semibold text-gray-900">
              {order.orderNumber}
            </Dialog.Title>
            <Dialog.Close
              className="cursor-pointer text-gray-500"
              aria-label={t("orders.close")}
            >
              <i className="bi bi-x-lg" />
            </Dialog.Close>
          </div>

          <div className={card}>
            <p>
              {t("orders.columns.status")}: {t(`orders.status.${order.status}`)}
            </p>
            <p>
              {t("orders.columns.payment")}:{" "}
              {t(`orders.paymentStatus.${order.paymentStatus}`)}
            </p>
            <p>
              {t("orders.columns.date")}:{" "}
              {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>

          <div className={card}>
            <h3 className={heading}>{t("orders.columns.customer")}</h3>
            <p>{order.customer.name}</p>
            <p>{order.customer.phone}</p>
            <p>{order.customer.email || "-"}</p>
          </div>

          <div className={card}>
            <h3 className={heading}>{t("orders.columns.items")}</h3>
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                {item.productImage && (
                  <img
                    src={item.productImage}
                    alt=""
                    className="size-16 rounded-xl object-cover"
                  />
                )}
                <p>
                  {item.productName} × {item.quantity}
                </p>
              </div>
            ))}
            <p className="border-t border-gray-100 pt-2 font-semibold text-gray-900">
              {t("orders.columns.total")}: ${order.total.toFixed(2)}
            </p>
          </div>

          {order.notes && (
            <div className={card}>
              <h3 className={heading}>{t("orders.notes")}</h3>
              <p>{order.notes}</p>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
