import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import useAllOrdersStore, { type Order } from "@/stores/useAllOrdersStore";
import { useAllManufacturersStore } from "@/stores/useAllManufacturersStore";
import OrderInspection from "./order-inspection";
import { useStaffAuthStore } from "@/stores/staffAuthStore";
import SupportStatusActions from "./support-status-actions";

type Props = { open: boolean; order: Order | null; onClose: () => void };

const card =
  "space-y-2 rounded-2xl border border-gray-200 p-5 text-sm text-gray-700";
const heading = "text-lg font-semibold text-gray-900";
const button =
  "cursor-pointer rounded-xl bg-wood px-4 py-2 text-sm text-white disabled:opacity-60";

export default function AdminOrderDetailsModal({
  open,
  order,
  onClose,
}: Props) {
  const { t } = useTranslation("admin");
  const confirm = useAllOrdersStore((s) => s.confirm);
  const assign = useAllOrdersStore((s) => s.assign);
  const { manufacturers, fetchManufacturers } = useAllManufacturersStore();
  const [choice, setChoice] = useState("");
  const [busy, setBusy] = useState(false);
  const isSupport = useStaffAuthStore((s) => s.user?.role === "support");

  useEffect(() => {
    if (!open) setChoice("");
    else if (!isSupport) void fetchManufacturers();
  }, [open, fetchManufacturers]);

  if (!order) return null;

  const factoryId = choice || order.factoryId || "";
  const closed = order.status === "cancelled" || order.status === "delivered";

  const run = async (action: () => Promise<void>, success: string) => {
    setBusy(true);
    try {
      await action();
      toast.success(t(success));
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : t("orders.actionFailed"),
      );
    } finally {
      setBusy(false);
    }
  };

  const details = [
    ["orders.description", order.description],
    ["orders.dimensions", order.dimensions],
    ["orders.material", order.material],
  ] as const;

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-60 bg-black/40 backdrop-blur-sm" />
        {!isSupport && order.status === "quality_check" && (
          <OrderInspection key={order.id} orderId={order.id} />
        )}

        {isSupport && <SupportStatusActions key={order.id} order={order} />}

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
            <p>
              {t("orders.columns.total")}: ${order.total.toFixed(2)}
            </p>
            {!isSupport && order.status === "pending" && (
              <button
                type="button"
                disabled={busy}
                onClick={() => run(() => confirm(order.id), "orders.confirmed")}
                className={button}
              >
                {t("orders.confirm")}
              </button>
            )}
          </div>

          {!isSupport && (
            <div className={card}>
              <h3 className={heading}>{t("orders.factory")}</h3>
              <p>{order.factoryName || "-"}</p>
              {!closed && (
                <div className="flex gap-2">
                  <select
                    value={factoryId}
                    onChange={(e) => setChoice(e.target.value)}
                    className="flex-1 rounded-xl border border-gray-300 px-3 py-2"
                  >
                    <option value="">{t("orders.selectFactory")}</option>
                    {manufacturers.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={
                      busy || !factoryId || factoryId === order.factoryId
                    }
                    onClick={() =>
                      run(() => assign(order.id, factoryId), "orders.assigned")
                    }
                    className={button}
                  >
                    {t("orders.assign")}
                  </button>
                </div>
              )}
            </div>
          )}

          <div className={card}>
            <h3 className={heading}>{t("orders.columns.customer")}</h3>
            <p>{order.customer.name}</p>
            <p>{order.customer.phone}</p>
            <p>{order.customer.email || "-"}</p>
          </div>

          <div className={card}>
            <h3 className={heading}>{t("orders.design")}</h3>
            {order.designImage && (
              <img
                src={order.designImage}
                alt=""
                className="max-h-72 w-auto max-w-full rounded-xl"
              />
            )}
            {details.map(
              ([label, value]) =>
                value && (
                  <p key={label} className="whitespace-pre-line">
                    <span className="font-medium text-gray-900">
                      {t(label)}:{" "}
                    </span>
                    {value}
                  </p>
                ),
            )}
            {order.items.map((item) => (
              <p key={item.id}>
                {item.productName} × {item.quantity}
              </p>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
