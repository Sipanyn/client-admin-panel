import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

import {
  type User,
  type UserInput,
  type UserKind,
  useAllUsersStore,
} from "@/stores/useAllUsersStore";
import { useStaffAuthStore } from "@/stores/staffAuthStore";
import AdminUsersHeader from "@/components/admin-dashboard/admin-users-header/admin-users-header";
import AdminUsersTable from "@/components/admin-dashboard/admin-users-table/admin-users-table";
import AdminUserModal from "@/base/admin-user-modal/admin-user-modal";
import CredentialsDialog from "@/base/credentials-dialog/credentials-dialog";
import { formatNumber } from "@/lib/staff/format";

export default function AdminDashboardUsers() {
  const { t } = useTranslation("admin");
  const [kind, setKind] = useState<UserKind>("customer");
  const [openModal, setOpenModal] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [created, setCreated] = useState<{
    email: string;
    password: string;
  } | null>(null);

  const selfId = useStaffAuthStore((s) =>
    s.user ? `staff:${s.user.id}` : undefined,
  );

  const users = useAllUsersStore((state) => state.users);
  const loading = useAllUsersStore((state) => state.loading);
  const error = useAllUsersStore((state) => state.error);
  const searchTerm = useAllUsersStore((state) => state.searchTerm);
  const fetchUsers = useAllUsersStore((state) => state.fetchUsers);
  const createUser = useAllUsersStore((state) => state.createUser);
  const updateUser = useAllUsersStore((state) => state.updateUser);
  const deleteUser = useAllUsersStore((state) => state.deleteUser);
  const clearError = useAllUsersStore((state) => state.clearError);

  useEffect(() => {
    void fetchUsers();
  }, [fetchUsers]);

  const counts = useMemo(
    () => ({
      customer: users.filter((u) => u.kind === "customer").length,
      staff: users.filter((u) => u.kind === "staff").length,
    }),
    [users],
  );

  const filteredUsers = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();

    return users.filter(
      (user) =>
        user.kind === kind &&
        (user.fullName.toLowerCase().includes(term) ||
          user.email.toLowerCase().includes(term) ||
          user.phone.toLowerCase().includes(term)),
    );
  }, [users, searchTerm, kind]);

  const handleAdd = () => {
    setModalMode("add");
    setSelectedUser(null);
    setOpenModal(true);
  };

  const handleEdit = (user: User) => {
    setModalMode("edit");
    setSelectedUser(user);
    setOpenModal(true);
  };

  // Throws when the server refuses, so the modal can show why and stay open.
  const handleSubmit = async (data: UserInput) => {
    if (modalMode === "edit" && selectedUser) {
      await updateUser(selectedUser.id, data);
      toast.success(t("users.saved"));
      return;
    }
    setCreated(await createUser(data)); // the password is shown once
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteUser(id);
      toast.success(t("users.deleted"));
    } catch {
      toast.error(t("users.delete_failed"));
    }
  };

  return (
    <div className="space-y-6">
      <AdminUsersHeader onAddUser={handleAdd} />

      <div role="group" aria-label={t("users.title")} className="flex gap-2">
        {(["customer", "staff"] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
            className={`cursor-pointer rounded-xl border px-5 py-2 text-sm transition ${
              kind === k
                ? "border-wood bg-wood text-white"
                : "border-gray-300 bg-white text-gray-700 hover:border-wood dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
            }`}
          >
            {t(k === "customer" ? "users.tabCustomers" : "users.tabStaff")} (
            {formatNumber(counts[k])})
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400"
        >
          <span>
            {error === "load_failed" ? t("users.load_failed") : error}
          </span>
          <button
            type="button"
            onClick={() => {
              clearError();
              void fetchUsers();
            }}
            className="cursor-pointer underline"
          >
            {t("users.tryAgain")}
          </button>
        </div>
      )}

      {loading && users.length === 0 ? (
        <div className="flex justify-center rounded-2xl bg-white p-6 shadow-sm dark:bg-neutral-800">
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-wood-dark" />
        </div>
      ) : (
        <AdminUsersTable
          users={filteredUsers}
          kind={kind}
          selfId={selfId}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      )}

      <AdminUserModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        mode={modalMode}
        kind={selectedUser?.kind ?? kind}
        user={selectedUser}
        onSubmit={handleSubmit}
      />

      <CredentialsDialog
        open={created !== null}
        onOpenChange={(open) => {
          if (!open) setCreated(null);
        }}
        email={created?.email ?? ""}
        password={created?.password ?? ""}
      />
    </div>
  );
}
