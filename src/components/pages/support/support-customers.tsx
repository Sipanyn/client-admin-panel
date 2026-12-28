import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import CredentialsDialog from "@/base/credentials-dialog/credentials-dialog";
import { staffApi } from "@/lib/staff/client";
import { generatePassword } from "@/lib/staff/password";

type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  status: string;
  orders_count?: number;
};

const EMPTY = { name: "", email: "", phone: "" };
const field =
  "rounded-xl border border-gray-300 px-3 py-2 text-sm outline-none focus:border-wood";

export default function SupportCustomers() {
  const { t } = useTranslation("admin");
  const [customers, setCustomers] = useState<Customer[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [created, setCreated] = useState<{
    email: string;
    password: string;
  } | null>(null);

  const load = useCallback(() => {
    setFailed(false);
    staffApi
      .get<Customer[]>("/support/customers")
      .then(setCustomers)
      .catch(() => setFailed(true));
  }, []);

  useEffect(load, [load]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const password = generatePassword();
    try {
      await staffApi.post("/support/customers", { ...form, password });
      setCreated({ email: form.email, password });
      setForm(EMPTY);
      load();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : t("supportCustomers.failed"),
      );
    } finally {
      setSaving(false);
    }
  };

  const shown = customers?.filter((c) =>
    `${c.name} ${c.email} ${c.phone ?? ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">
        {t("supportCustomers.title")}
      </h1>

      <form
        onSubmit={submit}
        className="grid gap-3 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-4"
      >
        {(["name", "email", "phone"] as const).map((key) => (
          <input
            key={key}
            type={key === "email" ? "email" : "text"}
            required={key !== "phone"}
            maxLength={key === "phone" ? 20 : 255}
            placeholder={t(`supportCustomers.${key}`)}
            value={form[key]}
            onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
            className={field}
          />
        ))}
        <button
          type="submit"
          disabled={saving}
          className="cursor-pointer rounded-xl bg-wood px-4 py-2 text-sm text-white disabled:opacity-60"
        >
          {t("supportCustomers.register")}
        </button>
      </form>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t("supportCustomers.search")}
        className={`${field} w-full max-w-sm bg-white`}
      />

      {failed && (
        <p className="text-red-600">{t("supportCustomers.loadFailed")}</p>
      )}
      {shown?.length === 0 && (
        <p className="text-gray-500">{t("supportCustomers.empty")}</p>
      )}
      {shown?.map((c) => (
        <div
          key={c.id}
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 text-sm shadow-sm"
        >
          <div>
            <p className="font-semibold text-gray-900">{c.name}</p>
            <p className="text-gray-500">
              <span dir="ltr">{c.email}</span>
              {c.phone && (
                <>
                  {" "}
                  · <span dir="ltr">{c.phone}</span>
                </>
              )}
            </p>
          </div>
          <p className="text-gray-500">
            {t("supportCustomers.orders", { total: c.orders_count ?? 0 })}
          </p>
        </div>
      ))}

      <CredentialsDialog
        open={created !== null}
        onOpenChange={(open) => !open && setCreated(null)}
        email={created?.email ?? ""}
        password={created?.password ?? ""}
      />
    </div>
  );
}
