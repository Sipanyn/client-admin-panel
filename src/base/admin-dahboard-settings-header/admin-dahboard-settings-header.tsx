// import styles from './admin-dahboard-settings-header.module.css';
import { useTranslation } from "react-i18next";

const AdminDahboardSettingsHeader = (): React.ReactElement => {
  const { t } = useTranslation("admin");
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold text-gray-900">
            {t("settings.title")}
          </h1>
        </div>

        <p className="mt-1 text-sm text-gray-500">{t("settings.subtitle")}</p>
      </div>
    </div>
  );
};

export default AdminDahboardSettingsHeader;
