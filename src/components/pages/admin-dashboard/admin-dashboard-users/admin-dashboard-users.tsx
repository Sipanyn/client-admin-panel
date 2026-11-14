"use client";

import { useMemo, useState } from "react";

import { type User, useAllUsersStore } from "@/stores/useAllUsersStore";
import AdminUsersHeader from "@/components/admin-dashboard/admin-users-header/admin-users-header";
import AdminUsersTable from "@/components/admin-dashboard/admin-users-table/admin-users-table";
import AdminUserModal from "@/base/admin-user-modal/admin-user-modal";

export default function AdminDashboardUsers() {
  const [openModal, setOpenModal] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const users = useAllUsersStore((state) => state.users);
  const searchTerm = useAllUsersStore((state) => state.searchTerm);
  const deleteUser = useAllUsersStore((state) => state.deleteUser);

  const filteredUsers = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();

    return users.filter(
      (user) =>
        user.fullName.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.phone.toLowerCase().includes(term) ||
        user.role.toLowerCase().includes(term),
    );
  }, [users, searchTerm]);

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

  return (
    <div className="space-y-6">
      <AdminUsersHeader onAddUser={handleAdd} />

      <AdminUsersTable
        users={filteredUsers}
        onDelete={deleteUser}
        onEdit={handleEdit}
      />

      <AdminUserModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        mode={modalMode}
        user={selectedUser}
      />
    </div>
  );
}
