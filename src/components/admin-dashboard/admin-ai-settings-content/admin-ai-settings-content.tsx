import * as Dialog from "@radix-ui/react-dialog";
import {
  Bot,
  Cloud,
  Cpu,
  Feather,
  Globe,
  Server,
  Sparkles,
  Stars,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Accordion, { type AccordionItem } from "@/base/accordion/accordion";
import type { AiDriver } from "@/lib/staff/aiProvidersApi";
import { useAiProvidersStore } from "@/stores/useAiProvidersStore";
import AiProviderForm from "./ai-provider-form";

const ICONS: Record<AiDriver, { icon: LucideIcon; tone: string }> = {
  openai: { icon: Sparkles, tone: "bg-emerald-50 text-emerald-600" },
  gemini: { icon: Stars, tone: "bg-violet-50 text-violet-600" },
  anthropic: { icon: Feather, tone: "bg-orange-50 text-orange-600" },
  deepseek: { icon: Bot, tone: "bg-blue-50 text-blue-600" },
  cloudflare: { icon: Cloud, tone: "bg-amber-50 text-amber-600" },
  grok: { icon: Zap, tone: "bg-gray-100 text-gray-700" },
  mistral: { icon: Cpu, tone: "bg-rose-50 text-rose-600" },
  ollama: { icon: Server, tone: "bg-slate-100 text-slate-700" },
  openrouter: { icon: Globe, tone: "bg-sky-50 text-sky-600" },
};

const CODES = ["load_failed"];

const AdminAiSettingsContent = (): React.ReactElement => {
  const { t } = useTranslation("admin");
  const { providers, loading, error, fetch, clearError } =
    useAiProvidersStore();
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    void fetch();
  }, [fetch]);

  const hasImageProvider = providers.some(
    (p) => p.driver === "cloudflare" && p.is_active && p.is_default,
  );

  const items: AccordionItem<string>[] = providers.map((p) => {
    const { icon: Icon, tone } = ICONS[p.driver] ?? ICONS.openai;
    return {
      id: String(p.id),
      title: p.name,
      subtitle: `${t(`ai.driverNames.${p.driver}`)}${p.model ? ` · ${p.model}` : ""}`,
      icon: (
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      ),
      // Remounts when the server changes the default/active flags, so the form shows the new values.
      content: (
        <AiProviderForm
          key={`${p.id}-${p.is_active}-${p.is_default}`}
          provider={p}
        />
      ),
    };
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-neutral-100">
            {t("ai.title")}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-gray-500 dark:text-neutral-400">
            {t("ai.subtitle")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl bg-linear-to-r from-wood to-wood-dark px-5 text-sm font-medium text-white transition hover:opacity-90"
        >
          <i className="bi bi-plus-lg" />
          {t("ai.add")}
        </button>
      </div>

      {!loading && !hasImageProvider && (
        <p className="rounded-xl bg-amber-50 px-4 text-sm text-amber-800 dark:bg-amber-950/20 dark:text-amber-300">
          <i className="bi bi-exclamation-triangle me-2" />
          {t("ai.noImageProvider")}
        </p>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400"
        >
          <span>{CODES.includes(error) ? t(`ai.${error}`) : error}</span>
          <button
            type="button"
            onClick={() => {
              clearError();
              void fetch();
            }}
            className="cursor-pointer underline"
          >
            {t("ai.tryAgain")}
          </button>
        </div>
      )}

      {loading && providers.length === 0 ? (
        <div className="flex justify-center rounded-2xl bg-white p-6 dark:bg-neutral-800">
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-wood-dark" />
        </div>
      ) : providers.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-300 p-8 text-center text-sm text-gray-500 dark:border-neutral-700">
          {t("ai.empty")}
        </p>
      ) : (
        <Accordion
          items={items}
          openItem={openItem}
          onToggle={(id) => setOpenItem(openItem === id ? null : id)}
        />
      )}

      <Dialog.Root open={adding} onOpenChange={setAdding}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-100 bg-black/50 backdrop-blur-sm" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed left-1/2 top-1/2 z-101 max-h-[90vh] w-[calc(100vw-1.5rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-white p-6 shadow-xl outline-none dark:bg-neutral-900"
          >
            <Dialog.Title className="mb-4 text-lg font-medium text-gray-900 dark:text-neutral-100">
              {t("ai.addTitle")}
            </Dialog.Title>
            <AiProviderForm onSaved={() => setAdding(false)} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

export default AdminAiSettingsContent;
