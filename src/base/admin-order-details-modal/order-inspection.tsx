import { useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import useAllOrdersStore from "@/stores/useAllOrdersStore";

export default function OrderInspection({ orderId }: { orderId: string }) {
  const { t } = useTranslation("admin");
  const inspect = useAllOrdersStore((s) => s.inspect);
  const [notes, setNotes] = useState("");
  const [pending, setPending] = useState<"passed" | "failed" | null>(null);
  const [busy, setBusy] = useState(false);

  const send = async () => {
    if (!pending) return;
    setBusy(true);
    try {
      await inspect(orderId, pending, notes.trim());
      toast.success(t("orders.inspectionSaved"));
      setNotes("");
      setPending(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : t("orders.actionFailed"),
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3 rounded-2xl border border-gray-200 p-5 text-sm">
      <h3 className="text-lg font-semibold text-gray-900">
        {t("orders.inspection")}
      </h3>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder={t("orders.notes")}
        rows={3}
        className="w-full rounded-xl border border-gray-300 px-3 py-2"
      />
      {pending ? (
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-amber-700">
            {t(pending === "passed" ? "orders.surePass" : "orders.sureFail")}
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={send}
            className="cursor-pointer rounded-xl bg-wood px-4 py-2 text-white disabled:opacity-60"
          >
            {t("orders.yes")}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => setPending(null)}
            className="cursor-pointer rounded-xl border px-4 py-2"
          >
            {t("orders.no")}
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPending("passed")}
            className="cursor-pointer rounded-xl bg-green-600 px-4 py-2 text-white"
          >
            {t("orders.pass")}
          </button>
          <button
            type="button"
            onClick={() => setPending("failed")}
            className="cursor-pointer rounded-xl bg-red-600 px-4 py-2 text-white"
          >
            {t("orders.fail")}
          </button>
        </div>
      )}
    </div>
  );
}
