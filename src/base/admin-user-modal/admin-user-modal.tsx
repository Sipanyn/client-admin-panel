// src/components/.../AdminUserModal.tsx

import styles from "./admin-user-modal.module.css";

("use client");

import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { type User, useAllUsersStore } from "@/stores/useAllUsersStore";
import CustomSelect from "../custom-select/custom-select";
import type { SelectOption } from "../custom-select/custom-select";
import { clx } from "@/utlities/clx";

interface UserModalProps {
  open: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  user?: User | null;
}

export default function AdminUserModal({
  open,
  onClose,
  mode,
  user,
}: UserModalProps) {
  const createUser = useAllUsersStore((state) => state.createUser);
  const updateUser = useAllUsersStore((state) => state.updateUser);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "user" as User["role"],
    status: "active" as User["status"],
  });

  useEffect(() => {
    const scrollContainer = document.getElementById(
      "admin-main-scrollable-content",
    );
    if (!scrollContainer) return;

    scrollContainer.style.overflowY = open ? "hidden" : "auto";

    return () => {
      scrollContainer.style.overflowY = "auto";
    };
  }, [open]);

  useEffect(() => {
    if (mode === "edit" && user) {
      setFormData({
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
      });
    }

    if (mode === "add") {
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        role: "user",
        status: "active",
      });
    }
  }, [mode, user, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "edit" && user) {
      await updateUser(user.id, formData);
    } else {
      await createUser(formData);
    }

    onClose();
  };

  const roleOptions: SelectOption[] = [
    { value: "user", label: "User" },
    { value: "staff", label: "Staff" },
    { value: "manager", label: "Manager" },
    { value: "admin", label: "Admin" },
  ];

  const statusOptions: SelectOption[] = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
  ];

  return (
    <Dialog.Root open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm" />

        <Dialog.Content
          className={clx(
            "fixed left-1/2 top-1/2 z-[61]",
            "flex h-fit max-h-[85vh] w-[calc(100vw-2rem)] max-w-2xl",
            "-translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden",
            "rounded-2xl bg-white p-6 shadow-xl focus:outline-none",
          )}
        >
          {/* Header */}
          <div className="mb-4 flex shrink-0 items-center justify-between">
            <Dialog.Title className="text-xl font-semibold text-gray-900">
              {mode === "edit" ? "Edit User" : "Add User"}
            </Dialog.Title>

            <Dialog.Close asChild>
              <button
                type="button"
                className="cursor-pointer text-gray-500 transition hover:text-gray-700"
                aria-label="Close"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </Dialog.Close>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-1 flex-col overflow-hidden"
          >
            {/* Scrollable body */}
            <div
              className={clx(
                "flex-1 space-y-4 overflow-y-auto pr-1",
                styles.custom_scrollBar,
              )}
            >
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="Full name"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 px-4 py-2 outline-none focus:border-wood"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">
                  Email Address *
                </label>
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 px-4 py-2 outline-none focus:border-wood"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">
                  Phone *
                </label>
                <input
                  type="text"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 px-4 py-2 outline-none focus:border-wood"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">
                  Role *
                </label>
                <CustomSelect
                  scrollParentToBottomOnOpen
                  options={roleOptions}
                  value={formData.role}
                  onChange={(value) =>
                    setFormData({
                      ...formData,
                      role: value as User["role"],
                    })
                  }
                  placeholder="Select role"
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">
                  Status *
                </label>
                <CustomSelect
                  options={statusOptions}
                  value={formData.status}
                  onChange={(value) =>
                    setFormData({
                      ...formData,
                      status: value as User["status"],
                    })
                  }
                  placeholder="Select status"
                  scrollParentToBottomOnOpen
                />
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 flex shrink-0 justify-end gap-3 border-t border-gray-100 pt-4">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="cursor-pointer rounded-xl border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>
              </Dialog.Close>

              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-wood px-4 py-2 text-white transition hover:bg-wood-dark"
              >
                {mode === "edit" ? "Update User" : "Save User"}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
