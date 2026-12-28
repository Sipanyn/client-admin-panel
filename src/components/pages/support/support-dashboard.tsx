import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { staffApi } from "@/lib/staff/client";

const KEYS = [
  "total_orders",
  "pending",
  "processing",
  "delivered",
  "canceled",
  "returned",
] as const;
type Stats = Record<(typeof KEYS)[number], number>;

export default function SupportDashboard() {
  const { t } = useTranslation("admin");
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    staffApi
      .get<Stats>("/support/dashboard")
      .then(setStats)
      .catch(() => setFailed(true));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">
        {t("supportDashboard.title")}
      </h1>
      {failed && (
        <p className="text-red-600">{t("supportDashboard.loadFailed")}</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {KEYS.map((key) => (
          <div key={key} className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              {t(`supportDashboard.${key}`)}
            </p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">
              {stats?.[key] ?? "…"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
