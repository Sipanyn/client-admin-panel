import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { AiConfig, AiDriver } from "@/lib/staff/aiProvidersApi";
import { useAiProvidersStore } from "@/stores/useAiProvidersStore";

type Props = {
  driver: AiDriver;
  config: AiConfig;
  onChange: (config: AiConfig) => void;
};

const field = "mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 text-sm";

export default function ConfigFields({ driver, config, onChange }: Props) {
  const { t } = useTranslation("admin");
  const providers = useAiProvidersStore((s) => s.providers);
  const [newKey, setNewKey] = useState("");

  const keys = [
    ...new Set([
      ...Object.keys(config),
      ...providers
        .filter((p) => p.driver === driver)
        .flatMap((p) => Object.keys(p.config)),
    ]),
  ];

  const add = () => {
    const key = newKey.trim();
    if (!key) return;
    onChange({ ...config, [key]: config[key] ?? "" });
    setNewKey("");
  };

  return (
    <div className="space-y-3 rounded-xl border border-gray-200 p-4">
      <p className="text-sm font-medium">{t("ai.configTitle")}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {keys
          .filter(
            (key) => typeof config[key] !== "object" || config[key] === null,
          )
          .map((key) => (
            <label key={key} className="text-sm text-gray-700">
              {t(`ai.fields.${key}`, { defaultValue: key })}
              <input
                dir="ltr"
                value={String(config[key] ?? "")}
                onChange={(e) =>
                  onChange({ ...config, [key]: e.target.value.trim() })
                }
                className={field}
              />
            </label>
          ))}
      </div>
      <div className="flex gap-2">
        <input
          dir="ltr"
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
          placeholder={t("ai.fieldName")}
          className="flex-1 rounded-xl border border-gray-300 px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={add}
          className="cursor-pointer rounded-xl border px-4 text-sm"
        >
          {t("ai.addField")}
        </button>
      </div>
    </div>
  );
}
