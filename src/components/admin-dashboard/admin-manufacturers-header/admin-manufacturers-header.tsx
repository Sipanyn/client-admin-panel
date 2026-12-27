import { useTranslation } from "react-i18next";

// import styles from './admin-manufacturers-header.module.css';
interface ManufacturersHeaderProps {
  search: string;
  setSearch: (value: string) => void;
  onAddClick: () => void;
}

export default function AdminManufacturersHeader({
  search,
  setSearch,
  onAddClick,
}: ManufacturersHeaderProps) {
  const { t } = useTranslation("admin");

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {t("manufacturers.pageTitle")}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {t("manufacturers.pageSubtitle")}
        </p>
      </div>

      <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
        {/* Search input with Bootstrap Icon */}
        <div className="relative w-full md:w-80">
          <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("manufacturers.searchPlaceholder")}
            className="w-full rounded-xl border border-gray-300 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-wood-dark"
          />
        </div>

        {/* Add Manufacturer button with Bootstrap Icon */}
        <button
          onClick={onAddClick}
          className="inline-flex items-center justify-center gap-1 rounded-xl bg-linear-to-r from-wood to-wood-dark px-2 py-3 text-sm font-medium text-white transition  cursor-pointer"
        >
          <i className="bi bi-plus-lg text-md"></i>
          {t("manufacturers.addTitle")}
        </button>
      </div>
    </div>
  );
}
