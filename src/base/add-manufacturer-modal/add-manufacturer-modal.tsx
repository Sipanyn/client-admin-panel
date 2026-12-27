import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useTranslation } from "react-i18next";
import type {
  Manufacturer,
  ManufacturerInput,
} from "@/stores/useAllManufacturersStore";

interface Props {
  isOpen: boolean;
  manufacturer: Manufacturer | null; // null = adding
  onClose: () => void;
  onSubmit: (data: ManufacturerInput) => Promise<void>;
}

const field =
  "w-full rounded-xl border border-gray-300 px-4 py-2 text-sm outline-none focus:border-wood disabled:bg-gray-100";

export default function AddManufacturerModal({
  isOpen,
  manufacturer,
  onClose,
  onSubmit,
}: Props) {
  const { t } = useTranslation("admin");
  const [form, setForm] = useState<ManufacturerInput>({
    name: "",
    email: "",
    phone: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setForm({
      name: manufacturer?.name ?? "",
      email: manufacturer?.email ?? "",
      phone: manufacturer?.phone ?? "",
    });
  }, [isOpen, manufacturer]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSubmit(form);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const inputs = [
    { key: "name", label: "name", type: "text" },
    { key: "email", label: "emailLabel", type: "email" },
    { key: "phone", label: "phone", type: "tel" },
  ] as const;

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-60 bg-black/40 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-70 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-xl"
        >
          <Dialog.Title className="mb-4 text-xl font-semibold text-gray-900">
            {t(
              manufacturer
                ? "manufacturers.editTitle"
                : "manufacturers.addTitle",
            )}
          </Dialog.Title>

          <form onSubmit={submit} className="space-y-3">
            {inputs.map(({ key, label, type }) => (
              <label
                key={key}
                className="block text-sm font-medium text-gray-700"
              >
                {t(`manufacturers.${label}`)}
                <input
                  type={type}
                  required
                  maxLength={key === "phone" ? 20 : 255}
                  disabled={key === "email" && manufacturer !== null}
                  value={form[key]}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, [key]: e.target.value }))
                  }
                  className={`mt-1 ${field}`}
                />
              </label>
            ))}

            <div className="flex justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl border border-gray-300 px-4 py-2 text-sm"
              >
                {t("manufacturers.cancel")}
              </button>
              <button
                type="submit"
                disabled={saving}
                className="cursor-pointer rounded-xl bg-wood px-4 py-2 text-sm text-white disabled:opacity-60"
              >
                {t(saving ? "manufacturers.saving" : "manufacturers.save")}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
