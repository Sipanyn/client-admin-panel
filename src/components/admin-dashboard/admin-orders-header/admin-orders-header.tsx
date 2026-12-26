import { useTranslation } from "react-i18next";

interface Props {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  onRefresh: () => void;
}

export default function AdminOrdersHeader({
  searchTerm,
  setSearchTerm,
  onRefresh,
}: Props) {
  const { t } = useTranslation("admin");

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {t("orders.title")}
        </h1>
        <p className="text-sm text-gray-500">{t("orders.subtitle")}</p>
      </div>
      <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
        <div className="relative w-full md:w-80">
          <i className="bi bi-search pointer-events-none absolute inset-s-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t("orders.search")}
            className="w-full rounded-xl border border-gray-300 py-2 pe-4 ps-10 text-sm text-gray-700 outline-none placeholder:text-gray-400 focus:border-wood-dark"
          />
        </div>
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <i className="bi bi-arrow-clockwise" />
          {t("orders.refresh")}
        </button>
      </div>
    </div>
  );
}
