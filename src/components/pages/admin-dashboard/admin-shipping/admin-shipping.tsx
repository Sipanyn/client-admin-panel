import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import {
  listRates,
  saveRate,
  type ShippingMethod,
  type ShippingRate,
} from "@/lib/staff/shippingApi";

const METHODS: ShippingMethod[] = ["air", "sea", "land"];
const field = "mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 text-sm";
const EMPTY = {
  method: "land" as ShippingMethod,
  base_cost: "",
  per_kg: "",
  currency: "IRR",
  estimated_days: "",
};

export default function AdminShipping() {
  const { t } = useTranslation("admin");
  const [country, setCountry] = useState("IR");
  const [rates, setRates] = useState<ShippingRate[]>([]);
  const [form, setForm] = useState(EMPTY);
  const [active, setActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    if (country.length !== 2) return setRates([]);
    listRates(country)
      .then(setRates)
      .catch(() => toast.error(t("shipping.loadFailed")));
  }, [country, t]);

  useEffect(() => {
    load();
  }, [load]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveRate({
        country_code: country,
        method: form.method,
        base_cost: Number(form.base_cost),
        per_kg: Number(form.per_kg || 0),
        currency: form.currency,
        estimated_days: form.estimated_days
          ? Number(form.estimated_days)
          : undefined,
        is_active: active,
      });
      toast.success(t("shipping.saved"));
      setForm(EMPTY);
      setActive(true);
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("shipping.failed"));
    } finally {
      setSaving(false);
    }
  };

  const input = (
    key: "base_cost" | "per_kg" | "currency" | "estimated_days",
    props: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <label className="text-sm font-medium text-gray-700">
      {t(`shipping.${key}`)}
      <input
        {...props}
        value={form[key]}
        className={field}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
      />
    </label>
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">
        {t("shipping.title")}
      </h1>

      <label className="block max-w-40 text-sm font-medium text-gray-700">
        {t("shipping.country")}
        <input
          dir="ltr"
          maxLength={2}
          value={country}
          className={field}
          onChange={(e) => setCountry(e.target.value.toUpperCase())}
        />
      </label>

      <form
        onSubmit={submit}
        className="grid gap-3 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-3"
      >
        <label className="text-sm font-medium text-gray-700">
          {t("shipping.method")}
          <select
            value={form.method}
            className={field}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                method: e.target.value as ShippingMethod,
              }))
            }
          >
            {METHODS.map((m) => (
              <option key={m} value={m}>
                {t(`shipping.methods.${m}`)}
              </option>
            ))}
          </select>
        </label>
        {input("base_cost", {
          type: "number",
          min: 0,
          step: "any",
          required: true,
        })}
        {input("per_kg", { type: "number", min: 0, step: "any" })}
        {input("currency", { dir: "ltr", required: true, pattern: "[A-Z]{3}" })}
        {input("estimated_days", { type: "number", min: 1 })}
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
          />
          {t("shipping.active")}
        </label>
        <button
          type="submit"
          disabled={saving || country.length !== 2}
          className="cursor-pointer rounded-xl bg-wood px-4 py-2 text-sm text-white disabled:opacity-60 md:col-span-3"
        >
          {t("shipping.save")}
        </button>
      </form>

      {rates.length === 0 && (
        <p className="text-gray-500">{t("shipping.empty")}</p>
      )}
      {rates.map((r) => (
        <div
          key={r.id}
          className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 text-sm shadow-sm"
        >
          <p>
            <span className="font-semibold">
              {t(`shipping.methods.${r.method}`)}
            </span>
            {" · "}
            {r.base_cost} {r.currency} + {r.per_kg ?? 0}/kg
            {r.estimated_days && ` · ${r.estimated_days} ${t("shipping.days")}`}
          </p>
          <button
            type="button"
            className="cursor-pointer rounded-lg border px-3 py-2"
            onClick={() => {
              setForm({
                method: r.method,
                base_cost: String(r.base_cost),
                per_kg: String(r.per_kg ?? ""),
                currency: r.currency ?? "IRR",
                estimated_days: String(r.estimated_days ?? ""),
              });
              setActive(true);
            }}
          >
            {t("shipping.edit")}
          </button>
        </div>
      ))}
    </div>
  );
}
