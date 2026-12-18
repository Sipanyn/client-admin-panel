import styles from "./admin-manufacturers-table.module.css";

import ConfirmDialog from "@/base/confirmDialog/ConfirmDialog";
import { clx } from "@/utlities/clx";
import { useState } from "react";

interface Manufacturer {
  id: string;
  name: string;
  ceoName: string;
  email: string;
  phone: string;
  address: string;
}

interface ManufacturersTableProps {
  manufacturers: Manufacturer[];
  onDelete: (id: string) => void;
}

export default function AdminManufacturersTable({
  manufacturers,
  onDelete,
}: ManufacturersTableProps) {
  // استیت برای ذخیره موقت شناسه تولیدکننده‌ای که می‌خواهیم حذف کنیم
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      onDelete(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-white dark:bg-neutral-900 shadow-sm border border-gray-100 dark:border-neutral-800">
      <div className={clx("overflow-x-auto", styles.custom_scrollBar)}>
        <table className="min-w-full border-collapse text-left">
          <thead className="bg-linear-to-r from-wood to-wood-dark text-sm text-white">
            <tr>
              <th className="px-6 py-4 font-medium">Manufacturer</th>
              <th className="px-6 py-4 font-medium">CEO</th>
              <th className="px-6 py-4 font-medium">Email</th>
              <th className="px-6 py-4 font-medium">Phone</th>
              <th className="px-6 py-4 font-medium">Address</th>
              <th className="px-6 py-4 text-center font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-neutral-800 text-sm">
            {manufacturers.length > 0 ? (
              manufacturers.map((manufacturer) => (
                <tr
                  key={manufacturer.id}
                  className="hover:bg-wood-light/10 transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-neutral-200 whitespace-nowrap">
                    {manufacturer.name}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-neutral-400 whitespace-nowrap">
                    {manufacturer.ceoName || "-"}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-neutral-400 whitespace-nowrap">
                    {manufacturer.email}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-neutral-400 whitespace-nowrap">
                    {manufacturer.phone || "-"}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-neutral-400 whitespace-nowrap">
                    <span
                      className="block max-w-65 truncate"
                      title={manufacturer.address}
                    >
                      {manufacturer.address || "-"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                          manufacturer.email.trim(),
                        )}&su=${encodeURIComponent("Regarding Your Manufacturer Account")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-300 dark:border-neutral-700 px-3 py-2 text-gray-700 dark:text-neutral-300 transition hover:bg-gray-100 dark:hover:bg-neutral-800"
                      >
                        <i className="bi bi-envelope"></i>
                        Email
                      </a>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteClick(manufacturer.id);
                        }}
                        className="inline-flex items-center gap-2 rounded-lg bg-red-50 dark:bg-red-950/30 cursor-pointer px-3 py-2 text-red-600 dark:text-red-400 transition hover:bg-red-100 dark:hover:bg-red-950/50"
                      >
                        <i className="bi bi-trash"></i>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-10 text-center text-gray-500 dark:text-neutral-500"
                >
                  No manufacturers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* مودال تأییدیه حذف */}
      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        description="Are you sure you want to remove this manufacturer?"
        confirmText="Yes, Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        variant="trash"
      />
    </div>
  );
}
