import ConfirmDialog from "@/base/confirmDialog/ConfirmDialog";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { formatNumber } from "@/lib/staff/format";
import { type User, type UserKind } from "@/stores/useAllUsersStore";

interface AdminUsersTableProps {
  users: User[];
  kind: UserKind;
  selfId?: string;
  onDelete: (id: string) => void;
  onEdit: (user: User) => void;
}

const ROLE_STYLES: Record<User["role"], string> = {
  admin: "bg-purple-100 text-purple-700",
  support: "bg-amber-100 text-amber-700",
  user: "bg-gray-100 text-gray-700",
};

export default function AdminUsersTable({
  users,
  kind,
  selfId,
  onDelete,
  onEdit,
}: AdminUsersTableProps) {
  const { t } = useTranslation("admin");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const isCustomers = kind === "customer";
  const columns = isCustomers ? 6 : 5;

  const handleConfirmDelete = () => {
    if (deleteId) {
      onDelete(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-neutral-900">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-start">
          <thead className="bg-linear-to-r from-wood to-wood-dark text-sm text-white">
            <tr>
              <th className="px-6 py-4 text-start font-medium">
                {t("users.colUser")}
              </th>
              <th className="px-6 py-4 text-start font-medium">
                {t("users.colEmail")}
              </th>
              <th className="px-6 py-4 text-start font-medium">
                {t("users.colPhone")}
              </th>
              {isCustomers ? (
                <>
                  <th className="px-6 py-4 text-start font-medium">
                    {t("users.colStatus")}
                  </th>
                  <th className="px-6 py-4 text-start font-medium">
                    {t("users.colOrders")}
                  </th>
                </>
              ) : (
                <th className="px-6 py-4 text-start font-medium">
                  {t("users.colRole")}
                </th>
              )}
              <th className="px-6 py-4 text-center font-medium">
                {t("users.colActions")}
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-sm dark:divide-neutral-800">
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id} className="hover:bg-wood-light/10">
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-neutral-200">
                    {user.fullName}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-neutral-400">
                    <span dir="ltr" className="inline-block">
                      {user.email}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-neutral-400">
                    <span dir="ltr" className="inline-block">
                      {user.phone || "—"}
                    </span>
                  </td>

                  {isCustomers ? (
                    <>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs ${
                            user.status === "active"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              user.status === "active"
                                ? "bg-green-600"
                                : "bg-red-600"
                            }`}
                          ></span>
                          {t(`users.status.${user.status}`)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700 dark:text-neutral-400">
                        {formatNumber(user.ordersCount)}
                      </td>
                    </>
                  ) : (
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${ROLE_STYLES[user.role]}`}
                      >
                        {t(`roles.${user.role}`)}
                      </span>
                    </td>
                  )}

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(user)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-wood-dark px-3 py-2 transition hover:bg-wood/5"
                      >
                        <i className="bi bi-pencil"></i>
                        {t("users.edit")}
                      </button>

                      <button
                        type="button"
                        disabled={user.id === selfId}
                        title={
                          user.id === selfId
                            ? t("users.cantDeleteSelf")
                            : undefined
                        }
                        onClick={() => setDeleteId(user.id)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-red-950/30 dark:text-red-400"
                      >
                        <i className="bi bi-trash"></i>
                        {t("users.delete")}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns}
                  className="px-6 py-10 text-center text-gray-500 dark:text-neutral-500"
                >
                  {t("users.none")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        description={t(
          isCustomers
            ? "users.confirmDeleteCustomer"
            : "users.confirmDeleteStaff",
        )}
        confirmText={t("users.confirmYes")}
        cancelText={t("users.cancel")}
        onConfirm={handleConfirmDelete}
        variant="trash"
      />
    </div>
  );
}
