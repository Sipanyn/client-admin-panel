import { useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import useAllOrdersStore, {
  type Order,
  type OrderStatus,
} from "@/stores/useAllOrdersStore";

const NEXT: Partial<Record<OrderStatus, OrderStatus[]>> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["cancelled"],
  delivered: ["returned"],
};

export default function SupportStatusActions({ order }: { order: Order }) {
  const { t } = useTranslation("admin");
  const setStatus = useAllOrdersStore((s) => s.setStatus);
  const [target, setTarget] = useState<OrderStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const options = NEXT[order.status];
  if (!options) return null;

  const send = async () => {
    if (!target) return;
    setBusy(true);
    try {
      await setStatus(order.id, target);
      toast.success(t("orders.statusSaved"));
      setTarget(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : t("orders.actionFailed"),
      );
    } finally {
      setBusy(false);
    }
  };

  const button =
    "cursor-pointer rounded-xl border border-gray-300 px-4 py-2 disabled:opacity-60";

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-gray-200 p-5 text-sm">
      {target ? (
        <>
          <p className="text-amber-700">
            {t("orders.statusSure", { status: t(`orders.status.${target}`) })}
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={send}
            className={button}
          >
            {t("orders.yes")}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => setTarget(null)}
            className={button}
          >
            {t("orders.no")}
          </button>
        </>
      ) : (
        options.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setTarget(status)}
            className={button}
          >
            {t(`orders.actions.${status}`)}
          </button>
        ))
      )}
    </div>
  );
}
