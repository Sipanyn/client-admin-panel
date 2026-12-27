// import styles from './admin-users-header.module.css';

"use client";

import { useAllUsersStore } from "@/stores/useAllUsersStore";
import { useTranslation } from "react-i18next";

interface UsersHeaderProps {
  onAddUser: () => void;
}

export default function AdminUsersHeader({ onAddUser }: UsersHeaderProps) {
  const { t } = useTranslation("admin");
  const searchTerm = useAllUsersStore((state) => state.searchTerm);
  const setSearchTerm = useAllUsersStore((state) => state.setSearchTerm);

  return (
    <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between ">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {t("users.pageTitle")}
        </h1>
        <p className="text-sm text-gray-500">{t("users.pageSubtitle")}</p>
      </div>

      <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
        {/* Search input with Bootstrap Icon */}
        <div className="relative w-full md:w-80">
          <i className="bi bi-search absolute inset-s-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t("users.searchPlaceholder")}
            className="w-full rounded-xl border border-gray-300 py-2 ps-10 pe-4 text-sm outline-none transition bg-white focus:border-wood-dark"
          />
        </div>

        <button
          type="button"
          onClick={onAddUser}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-wood px-4 py-2 text-white transition hover:bg-wood-dark "
        >
          <i className="bi bi-plus-lg"></i>
          {t("users.addButton")}
        </button>
      </div>
    </div>
  );
}
