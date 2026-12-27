import styles from "./admin-manufacturers-table.module.css";

import ConfirmDialog from "@/base/confirmDialog/ConfirmDialog";
import type { Manufacturer } from "@/stores/useAllManufacturersStore";
import { clx } from "@/utlities/clx";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface ManufacturersTableProps {
  manufacturers: Manufacturer[];
  onDelete: (id: string) => void;
  onEdit: (manufacturer: Manufacturer) => void;
}

const outlineButton =
  "inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 text-gray-700 dark:text-neutral-300 transition hover:bg-gray-100 dark:hover:bg-neutral-800";

const cell = "px-6 py-4 text-gray-700 dark:text-neutral-400 whitespace-nowrap";

export default function AdminManufacturersTable({
  manufacturers,
  onDelete,
  onEdit,
}: ManufacturersTableProps) {
  const { t } = useTranslation("admin");
  // The id of the manufacturer waiting for the delete confirmation
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleConfirmDelete = () => {
    if (deleteId) {
      onDelete(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-white dark:bg-neutral-900 shadow-sm border border-gray-100 dark:border-neutral-800">
      <div className={clx("overflow-x-auto", styles.custom_scrollBar)}>
        <table className="min-w-full border-collapse text-start">
          <thead className="bg-linear-to-r from-wood to-wood-dark text-sm text-white">
            <tr>
              <th className="px-6 py-4 text-start font-medium">
                {t("manufacturers.colManufacturer")}
              </th>
              <th className="px-6 py-4 text-start font-medium">
                {t("manufacturers.colEmail")}
              </th>
              <th className="px-6 py-4 text-start font-medium">
                {t("manufacturers.colPhone")}
              </th>
              <th className="px-6 py-4 text-center font-medium">
                {t("manufacturers.colActions")}
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-neutral-800 text-sm">
            {manufacturers.map((manufacturer) => (
              <tr key={manufacturer.id} className="hover:bg-wood-light/10">
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-neutral-200 whitespace-nowrap">
                  {manufacturer.name}
                </td>
                <td className={cell}>
                  <span dir="ltr" className="inline-block">
                    {manufacturer.email}
                  </span>
                </td>
                <td className={cell}>
                  <span dir="ltr" className="inline-block">
                    {manufacturer.phone || "—"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                        manufacturer.email.trim(),
                      )}&su=${encodeURIComponent(t("manufacturers.emailSubject"))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={outlineButton}
                    >
                      <i className="bi bi-envelope" />
                      {t("manufacturers.email")}
                    </a>

                    <button
                      type="button"
                      onClick={() => onEdit(manufacturer)}
                      className={outlineButton}
                    >
                      <i className="bi bi-pencil" />
                      {t("manufacturers.edit")}
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteId(manufacturer.id)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-red-50 dark:bg-red-950/30 px-3 py-2 text-red-600 dark:text-red-400 transition hover:bg-red-100 dark:hover:bg-red-950/50"
                    >
                      <i className="bi bi-trash" />
                      {t("manufacturers.delete")}
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {manufacturers.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-10 text-center text-gray-500 dark:text-neutral-500"
                >
                  {t("manufacturers.none")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        description={t("manufacturers.confirmDelete")}
        confirmText={t("manufacturers.confirmYes")}
        cancelText={t("manufacturers.cancel")}
        onConfirm={handleConfirmDelete}
        variant="trash"
      />
    </div>
  );
}
