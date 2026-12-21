import { useTranslation } from "react-i18next";
import { useLanguageStore } from "@/stores/useLanguageStore";

export default function LanguageSwitch({
  className = "",
}: {
  className?: string;
}) {
  const { t } = useTranslation("admin");
  const language = useLanguageStore((s) => s.language);
  const toggleLanguage = useLanguageStore((s) => s.toggleLanguage);
  const isFa = language === "fa";

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      lang={isFa ? "en" : "fa"}
      className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-gray-300 bg-white px-3 text-sm text-gray-700 transition hover:border-wood hover:text-wood dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 ${className}`}
    >
      <i className="bi bi-globe2" />
      {isFa ? t("language.toEn") : t("language.toFa")}
    </button>
  );
}
