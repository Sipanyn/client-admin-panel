import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import {
  createMaterial,
  listMaterials,
  updateMaterial,
  type Material,
} from "@/lib/staff/materialsApi";

const field =
  "mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-100";

function MaterialForm({
  material,
  onClose,
  onSaved,
}: {
  material: Material | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { t } = useTranslation("admin");
  const specs = material?.specifications ?? {};
  const [form, setForm] = useState({
    name: material?.name ?? "",
    slug: material?.slug ?? "",
    description: material?.description ?? "",
    base_price: String(material?.base_price ?? ""),
    currency: material?.currency ?? "IRR",
    color_hex: String(specs.color_hex ?? ""),
    image_url: String(specs.image_url ?? ""),
  });
  const [active, setActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const input = {
      name: form.name.trim(),
      description: form.description.trim(),
      base_price: form.base_price ? Number(form.base_price) : undefined,
      currency: form.currency.trim() || undefined,
      // keeps any other saved specifications
      specifications: {
        ...specs,
        color_hex: form.color_hex,
        image_url: form.image_url,
      },
      is_active: active,
    };
    try {
      if (material) await updateMaterial(material.id, input);
      else await createMaterial({ ...input, slug: form.slug.trim() });
      toast.success(t("materials.saved"));
      onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("materials.failed"));
    } finally {
      setSaving(false);
    }
  };

  const input = (
    key: keyof typeof form,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <label className="block text-sm font-medium text-gray-700">
      {t(`materials.${key}`)}
      <input
        {...props}
        value={form[key]}
        className={field}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
      />
    </label>
  );

  return (
    <form
      onSubmit={submit}
      className="grid gap-3 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-2"
    >
      {input("name", { required: true })}
      {input("slug", {
        required: true,
        disabled: !!material,
        dir: "ltr",
        pattern: "[a-z0-9\\-]+",
        placeholder: "walnut",
      })}
      {input("base_price", { type: "number", min: 0, step: "any" })}
      {input("currency", { dir: "ltr", pattern: "[A-Z]{3}" })}
      {input("color_hex", {
        dir: "ltr",
        pattern: "#[0-9a-fA-F]{6}",
        placeholder: "#8B5A2B",
      })}
      {input("image_url", { type: "url", dir: "ltr" })}
      <div className="md:col-span-2">{input("description")}</div>
      <label className="flex items-center gap-2 text-sm md:col-span-2">
        <input
          type="checkbox"
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
        />
        {t("materials.active")}
      </label>
      {!active && (
        <p className="text-xs text-amber-700 md:col-span-2">
          {t("materials.inactiveWarning")}
        </p>
      )}
      <div className="flex justify-end gap-2 md:col-span-2">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-xl border px-4 py-2 text-sm"
        >
          {t("materials.cancel")}
        </button>
        <button
          type="submit"
          disabled={saving}
          className="cursor-pointer rounded-xl bg-wood px-4 py-2 text-sm text-white disabled:opacity-60"
        >
          {t("materials.save")}
        </button>
      </div>
    </form>
  );
}

export default function AdminMaterials() {
  const { t } = useTranslation("admin");
  const [items, setItems] = useState<Material[] | null>(null);
  const [editing, setEditing] = useState<Material | "new" | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    setFailed(false);
    listMaterials()
      .then(setItems)
      .catch(() => setFailed(true));
  }, []);

  useEffect(load, [load]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          {t("materials.title")}
        </h1>
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="cursor-pointer rounded-xl bg-wood px-4 py-2 text-sm text-white"
        >
          {t("materials.add")}
        </button>
      </div>

      {editing && (
        <MaterialForm
          key={editing === "new" ? "new" : editing.id}
          material={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            load();
          }}
        />
      )}

      {failed && <p className="text-red-600">{t("materials.loadFailed")}</p>}
      {items?.length === 0 && (
        <p className="text-gray-500">{t("materials.empty")}</p>
      )}
      {items?.map((m) => (
        <div
          key={m.id}
          className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm"
        >
          <div>
            <p className="font-semibold text-gray-900">{m.name}</p>
            <p className="text-sm text-gray-500">
              {m.base_price ? `${m.base_price} ${m.currency ?? ""}` : "-"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEditing(m)}
            className="cursor-pointer rounded-lg border px-3 py-2 text-sm"
          >
            <i className="bi bi-pencil me-1" />
            {t("materials.edit")}
          </button>
        </div>
      ))}
    </div>
  );
}
