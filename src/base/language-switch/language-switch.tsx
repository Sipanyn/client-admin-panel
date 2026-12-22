import { useTranslation } from "react-i18next";
import { useLanguageStore } from "@/stores/useLanguageStore";
import { clx } from "@/utlities/clx";

type Props = { className?: string; variant?: "outlined" | "plain" };

export default function LanguageSwitch({
  className,
  variant = "outlined",
}: Props) {
  const { t } = useTranslation("admin");
  const language = useLanguageStore((s) => s.language);
  const toggleLanguage = useLanguageStore((s) => s.toggleLanguage);
  const isFa = language === "fa";

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      lang={isFa ? "en" : "fa"}
      className={clx(
        "inline-flex cursor-pointer items-center gap-2 text-sm transition",
        variant === "outlined"
          ? "min-h-10 rounded-xl border border-gray-300 bg-white px-3 text-gray-700 hover:border-wood hover:text-wood dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"
          : "h-9 rounded-lg px-2.5 text-gray-500 hover:bg-white hover:text-wood-dark hover:shadow-sm",
        className,
      )}
    >
      <i className="bi bi-globe2" />
      {isFa ? t("language.toEn") : t("language.toFa")}
    </button>
  );
}
