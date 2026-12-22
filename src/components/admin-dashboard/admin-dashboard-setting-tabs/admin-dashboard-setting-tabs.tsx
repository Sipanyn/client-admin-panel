import { useState } from "react";
import { useTranslation } from "react-i18next";
import { clx } from "@/utlities/clx";
import { settingsTabs } from "@/constants/settingsTabs ";
import AdminAiSettingsContent from "../admin-ai-settings-content/admin-ai-settings-content";

const AdDashSettingTabs: React.FC = (): React.ReactElement => {
  const { t } = useTranslation("admin");
  const [activeTab, setActiveTab] = useState<string>("Ai");

  return (
    <div className="w-full dark:bg-neutral-900 rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-neutral-700 pb-3">
        {settingsTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={clx(
              "rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer",
              activeTab === tab.id
                ? "bg-wood text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700",
            )}
          >
            {t(`settings.tabs.${tab.id}`, { defaultValue: tab.label })}
          </button>
        ))}
      </div>

      <div className="pt-4">
        {activeTab === "Ai" ? (
          <AdminAiSettingsContent />
        ) : (
          <p className="py-10 text-center text-sm text-gray-500 dark:text-neutral-400">
            {t("settings.soon")}
          </p>
        )}
      </div>
    </div>
  );
};

export default AdDashSettingTabs;
