import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import {
  getDashboardStats,
  type DashboardStats,
} from "@/lib/staff/dashboardApi";
import { formatNumber } from "@/lib/staff/format";

const CARDS = [
  { key: "customers", icon: "bi-people", to: "/admin/users" },
  { key: "vendors", icon: "bi-building", to: "/admin/manufacturers" },
  { key: "staff", icon: "bi-person-badge", to: "/admin/users" },
  { key: "orders", icon: "bi-bag", to: "/admin/orders" },
  {
    key: "pendingOrders",
    icon: "bi-hourglass-split",
    to: "/admin/orders",
    highlight: true,
  },
  { key: "deliveredOrders", icon: "bi-box-seam", to: "/admin/orders" },
] as const;

const AdDashboard = (): React.ReactElement => {
  const { t } = useTranslation("admin");
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setFailed(false);
    try {
      setStats(await getDashboardStats(signal));
    } catch (error) {
      if ((error as Error).name !== "AbortError") setFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-neutral-100">
            {t("dashboard.title")}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-neutral-400">
            {t("dashboard.subtitle")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          disabled={loading}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
        >
          <i
            className={`bi bi-arrow-clockwise ${loading ? "animate-spin" : ""}`}
          />
          {t("dashboard.refresh")}
        </button>
      </div>

      {failed && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400"
        >
          <span>{t("dashboard.load_failed")}</span>
          <button
            type="button"
            onClick={() => void load()}
            className="cursor-pointer underline"
          >
            {t("dashboard.retry")}
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {CARDS.map((card) => {
          const highlight =
            "highlight" in card &&
            card.highlight &&
            (stats?.[card.key] ?? 0) > 0;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => navigate(card.to)}
              className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 text-start shadow-sm transition hover:shadow-md ${
                highlight
                  ? "border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950/20"
                  : "border-gray-100 bg-white dark:border-neutral-800 dark:bg-neutral-900"
              }`}
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-wood/10 text-xl text-wood">
                <i className={`bi ${card.icon}`} />
              </span>
              <span>
                <span className="block text-2xl font-semibold text-gray-900 dark:text-neutral-100">
                  {stats ? formatNumber(stats[card.key]) : "…"}
                </span>
                <span className="text-sm text-gray-500 dark:text-neutral-400">
                  {t(`dashboard.${card.key}`)}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-4 rounded-2xl bg-linear-to-r from-wood to-wood-dark p-6 text-white shadow-sm">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-xl">
          <i className="bi bi-cash-coin" />
        </span>
        <div>
          <p className="text-sm text-white/80">{t("dashboard.revenue")}</p>
          <p className="mt-1 text-3xl font-semibold">
            {stats ? formatNumber(stats.revenue) : "…"}{" "}
            <span className="text-base font-normal">
              {t("dashboard.currency")}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdDashboard;
