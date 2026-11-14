import ConfirmDialog from "@/base/confirmDialog/ConfirmDialog";
import { useState } from "react";
import { type User } from "@/stores/useAllUsersStore";

interface AdminUsersTableProps {
  users: User[];
  onDelete: (id: string) => void;
  onEdit: (user: User) => void;
}

export default function AdminUsersTable({
  users,
  onDelete,
  onEdit,
}: AdminUsersTableProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleConfirmDelete = () => {
    if (deleteId) {
      onDelete(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left">
          <thead className="bg-linear-to-r from-wood to-wood-dark text-sm text-white">
            <tr>
              <th className="px-6 py-4 font-medium">User</th>
              <th className="px-6 py-4 font-medium">Email</th>
              <th className="px-6 py-4 font-medium">Phone</th>
              <th className="px-6 py-4 font-medium">Role</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 text-center font-medium">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-sm">
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id} className="hover:bg-wood-light/10">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {user.fullName}
                  </td>
                  <td className="px-6 py-4 text-gray-700">{user.email}</td>
                  <td className="px-6 py-4 text-gray-700">{user.phone}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                        user.role === "admin"
                          ? "bg-purple-100 text-purple-700"
                          : user.role === "manager"
                            ? "bg-blue-100 text-blue-700"
                            : user.role === "staff"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  {/* ستون وضعیت با رنگ‌بندی شرطی */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs  uppercase  ${
                        user.status === "active"
                          ? " text-green-600"
                          : " text-red-600"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          user.status === "active"
                            ? "bg-green-600"
                            : "bg-red-600"
                        }`}
                      ></span>
                      {user.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(user)}
                        className="inline-flex items-center gap-2 rounded-lg cursor-pointer border border-wood-dark px-3 py-2  transition "
                      >
                        <i className="bi bi-pencil"></i>
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteId(user.id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-red-600 transition hover:bg-red-100 cursor-pointer"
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
                  className="px-6 py-10 text-center text-gray-500"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        description="Are you sure you want to remove this user?"
        confirmText="Yes, Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        variant="trash"
      />
    </div>
  );
}
