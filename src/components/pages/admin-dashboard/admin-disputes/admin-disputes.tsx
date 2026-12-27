import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import {
  listDisputes,
  resolveDispute,
  type Dispute,
} from "@/lib/staff/disputesApi";

function DisputeCard({
  dispute,
  onDone,
}: {
  dispute: Dispute;
  onDone: () => void;
}) {
  const { t } = useTranslation("admin");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const closed = dispute.status === "resolved" || dispute.status === "rejected";

  const send = async (status: "resolved" | "rejected") => {
    setBusy(true);
    try {
      await resolveDispute(dispute.id, { status, resolution: text.trim() });
      toast.success(t("disputes.saved"));
      onDone();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("disputes.failed"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2 rounded-2xl bg-white p-5 text-sm text-gray-700 shadow-sm">
      <div className="flex flex-wrap justify-between gap-2">
        <h2 className="font-semibold text-gray-900">
          {dispute.order?.order_code ?? "-"} · {dispute.reason}
        </h2>
        <span className="text-gray-500">
          {t(`disputes.status.${closed ? dispute.status : "open"}`)} ·{" "}
          {new Date(dispute.created_at).toLocaleDateString()}
        </span>
      </div>
      <p className="whitespace-pre-line">{dispute.description}</p>

      {closed ? (
        <p className="rounded-xl bg-gray-50 p-3">{dispute.resolution}</p>
      ) : (
        <>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t("disputes.resolution")}
            rows={2}
            className="w-full rounded-xl border border-gray-300 px-3 py-2"
          />
          <div className="flex gap-2">
            <button
              type="button"
              disabled={busy || !text.trim()}
              onClick={() => send("resolved")}
              className="cursor-pointer rounded-xl bg-wood px-4 py-2 text-white disabled:opacity-60"
            >
              {t("disputes.resolve")}
            </button>
            <button
              type="button"
              disabled={busy || !text.trim()}
              onClick={() => send("rejected")}
              className="cursor-pointer rounded-xl bg-red-50 px-4 py-2 text-red-600 disabled:opacity-60"
            >
              {t("disputes.reject")}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function AdminDisputes() {
  const { t } = useTranslation("admin");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [items, setItems] = useState<Dispute[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    setFailed(false);
    listDisputes(page)
      .then((res) => {
        setItems(res.data);
        setLastPage(res.last_page);
      })
      .catch(() => setFailed(true));
  }, [page]);

  useEffect(load, [load]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">
        {t("disputes.title")}
      </h1>
      {failed && <p className="text-red-600">{t("disputes.loadFailed")}</p>}
      {items?.length === 0 && (
        <p className="text-gray-500">{t("disputes.empty")}</p>
      )}
      {items?.map((d) => (
        <DisputeCard key={d.id} dispute={d} onDone={load} />
      ))}

      {lastPage > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="cursor-pointer rounded-xl border px-4 py-2 disabled:opacity-40"
          >
            {t("disputes.previous")}
          </button>
          <span>
            {page} / {lastPage}
          </span>
          <button
            type="button"
            disabled={page === lastPage}
            onClick={() => setPage(page + 1)}
            className="cursor-pointer rounded-xl border px-4 py-2 disabled:opacity-40"
          >
            {t("disputes.next")}
          </button>
        </div>
      )}
    </div>
  );
}
