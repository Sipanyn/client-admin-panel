import styles from "./admin-user-modal.module.css";

import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useTranslation } from "react-i18next";
import type { User, UserInput, UserKind } from "@/stores/useAllUsersStore";
import CustomSelect from "../custom-select/custom-select";
import type { SelectOption } from "../custom-select/custom-select";
import { ApiError } from "@/lib/staff/client";
import { clx } from "@/utlities/clx";

interface UserModalProps {
  open: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  kind: UserKind;
  user?: User | null;
  onSubmit: (data: UserInput) => Promise<void>;
}

const inputClass =
  "w-full rounded-xl border border-gray-300 px-4 py-2 outline-none focus:border-wood disabled:bg-gray-100 disabled:text-gray-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100";

const emptyForm = (kind: UserKind) => ({
  fullName: "",
  email: "",
  phone: "",
  role: (kind === "staff" ? "support" : "user") as User["role"],
  status: "active" as User["status"],
});

export default function AdminUserModal({
  open,
  onClose,
  mode,
  kind,
  user,
  onSubmit,
}: UserModalProps) {
  const { t } = useTranslation("admin");
  const [formData, setFormData] = useState(emptyForm(kind));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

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
    setError("");
    if (mode === "edit" && user) {
      setFormData({
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
      });
    } else {
      setFormData(emptyForm(kind));
    }
  }, [mode, user, open, kind]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    setSaving(true);
    setError("");
    try {
      await onSubmit({ kind, ...formData });
      onClose();
    } catch (err) {
      setError(
        err instanceof ApiError && err.status >= 400 && err.status < 500
          ? err.message
          : t("users.save_failed"),
      );
    } finally {
      setSaving(false);
    }
  };

  const roleOptions: SelectOption[] = [
    { value: "support", label: t("roles.support") },
    { value: "admin", label: t("roles.admin") },
  ];

  const statusOptions: SelectOption[] = [
    { value: "active", label: t("users.status.active") },
    { value: "inactive", label: t("users.status.inactive") },
  ];

  const title = t(
    `users.modal.${mode === "edit" ? "edit" : "add"}${kind === "staff" ? "Staff" : "Customer"}`,
  );

  return (
    <Dialog.Root open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-60 bg-black/40 backdrop-blur-sm" />

        <Dialog.Content
          aria-describedby={undefined}
          className={clx(
            "fixed left-1/2 top-1/2 z-61",
            "flex h-fit max-h-[85vh] w-[calc(100vw-2rem)] max-w-2xl",
            "-translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden",
            "rounded-2xl bg-white p-6 shadow-xl focus:outline-none dark:bg-neutral-900",
          )}
        >
          <div className="mb-4 flex shrink-0 items-center justify-between">
            <Dialog.Title className="text-xl font-semibold text-gray-900 dark:text-neutral-100">
              {title}
            </Dialog.Title>

            <Dialog.Close asChild>
              <button
                type="button"
                className="cursor-pointer text-gray-500 transition hover:text-gray-700"
                aria-label={t("users.close")}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </Dialog.Close>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-1 flex-col overflow-hidden"
          >
            <div
              className={clx(
                "flex-1 space-y-4 overflow-y-auto pe-1",
                styles.custom_scrollBar,
              )}
            >
              <div className="space-y-1">
                <label
                  htmlFor="user-name"
                  className="text-sm font-medium text-gray-700 dark:text-neutral-300"
                >
                  {t("users.modal.fullName")} *
                </label>
                <input
                  id="user-name"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className={inputClass}
                  required
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="user-email"
                  className="text-sm font-medium text-gray-700 dark:text-neutral-300"
                >
                  {t("users.modal.email")} *
                </label>
                <input
                  id="user-email"
                  type="email"
                  dir="ltr"
                  value={formData.email}
                  disabled={mode === "edit"}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className={`${inputClass} text-start`}
                  required
                />
                {mode === "edit" && (
                  <p className="text-xs text-gray-500 dark:text-neutral-400">
                    {t("users.modal.emailLocked")}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="user-phone"
                  className="text-sm font-medium text-gray-700 dark:text-neutral-300"
                >
                  {t("users.modal.phone")}
                </label>
                <input
                  id="user-phone"
                  type="text"
                  dir="ltr"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className={`${inputClass} text-start`}
                />
              </div>

              {kind === "staff" ? (
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 dark:text-neutral-300">
                    {t("users.modal.role")} *
                  </label>
                  <CustomSelect
                    scrollParentToBottomOnOpen
                    options={roleOptions}
                    value={formData.role}
                    onChange={(value) =>
                      setFormData({ ...formData, role: value as User["role"] })
                    }
                    placeholder={t("users.modal.role")}
                  />
                </div>
              ) : (
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 dark:text-neutral-300">
                    {t("users.modal.status")} *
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
                    placeholder={t("users.modal.status")}
                    scrollParentToBottomOnOpen
                  />
                </div>
              )}

              {mode === "add" && (
                <p className="rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-600 dark:bg-neutral-800 dark:text-neutral-400">
                  <i className="bi bi-key me-1.5" />
                  {t("users.modal.passwordNote")}
                </p>
              )}

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400"
                >
                  {error}
                </p>
              )}
            </div>

            <div className="mt-4 flex shrink-0 justify-end gap-3 border-t border-gray-100 pt-4 dark:border-neutral-800">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="cursor-pointer rounded-xl border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  {t("users.cancel")}
                </button>
              </Dialog.Close>

              <button
                type="submit"
                disabled={saving}
                className="cursor-pointer rounded-xl bg-wood px-4 py-2 text-white transition hover:bg-wood-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving
                  ? t("users.modal.saving")
                  : mode === "edit"
                    ? t("users.modal.update")
                    : t("users.modal.save")}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
