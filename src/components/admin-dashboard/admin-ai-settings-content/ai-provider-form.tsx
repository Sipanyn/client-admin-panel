import { useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import ConfirmDialog from "@/base/confirmDialog/ConfirmDialog";
import {
  AI_DRIVERS,
  testProvider,
  CLOUDFLARE_KEYS,
  type AiDriver,
  type AiProvider,
  type AiProviderInput,
  type AiConfig,
} from "@/lib/staff/aiProvidersApi";
import { ApiError } from "@/lib/staff/client";
import { useAiProvidersStore } from "@/stores/useAiProvidersStore";

// The model the backend uses when the field is left empty.
const MODEL_HINT: Record<AiDriver, string> = {
  openai: "gpt-4o-mini",
  deepseek: "deepseek-chat",
  grok: "llama-3.3-70b-versatile",
  mistral: "open-mistral-nemo",
  openrouter: "meta-llama/llama-3.3-70b-instruct:free",
  gemini: "gemini-1.5-flash",
  anthropic: "claude-3-5-haiku-20241022",
  ollama: "llama3",
  cloudflare: "@cf/black-forest-labs/flux-1-schnell",
};

const fieldClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-wood focus:ring-2 focus:ring-wood/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100";

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-neutral-300"
      >
        {label}
      </label>
      {children}
      {hint && !error && (
        <p className="mt-1 text-xs text-gray-500 dark:text-neutral-400">
          {hint}
        </p>
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

type Props = {
  provider?: AiProvider; // missing = creating a new one
  onSaved?: () => void;
};

export default function AiProviderForm({ provider, onSaved }: Props) {
  const { t } = useTranslation("admin");
  const save = useAiProvidersStore((s) => s.save);
  const remove = useAiProvidersStore((s) => s.remove);
  const makeDefault = useAiProvidersStore((s) => s.makeDefault);

  const [name, setName] = useState(provider?.name ?? "");
  const [driver, setDriver] = useState<AiDriver>(provider?.driver ?? "openai");
  const [model, setModel] = useState(provider?.model ?? "");
  const [baseUrl, setBaseUrl] = useState(provider?.base_url ?? "");
  const [origin, setOrigin] = useState(provider?.origin ?? "");
  const [apiKey, setApiKey] = useState("");
  const [config, setConfig] = useState<AiConfig>(provider?.config ?? {});
  const [paid, setPaid] = useState(provider?.is_paid ?? false);
  const [active, setActive] = useState(provider?.is_active ?? true);
  const [showKey, setShowKey] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [test, setTest] = useState<{
    state: "idle" | "running" | "ok" | "fail";
    detail?: string;
  }>({
    state: "idle",
  });

  const isCloudflare = driver === "cloudflare";

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = t("ai.nameRequired");
    if (baseUrl.trim()) {
      try {
        new URL(baseUrl.trim());
      } catch {
        next.baseUrl = t("ai.urlInvalid");
      }
    }
    if (isCloudflare) {
      if (!config.account_id) next.account_id = t("ai.cloudflareRequired");
      if (!config.text_model) next.text_model = t("ai.cloudflareRequired");
      const hasToken =
        provider?.driver === "cloudflare" && provider.has_api_key;
      if (!hasToken && !apiKey.trim()) next.apiKey = t("ai.apiKeyRequired");
    } else if (!model.trim()) {
      next.model = t("ai.modelRequired");
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || !validate()) return;

    const input: AiProviderInput = {
      name: name.trim(),
      driver,
      is_paid: paid,
      is_active: active,
      ...(apiKey.trim() && { api_key: apiKey.trim() }),
      ...(isCloudflare
        ? { config }
        : {
            model: model.trim(),
            base_url: baseUrl.trim(),
            origin: origin.trim(),
          }),
    };
    setSaving(true);
    setFormError("");
    try {
      await save(provider?.id ?? null, input);
      toast.success(t("ai.saved"));
      setApiKey("");
      onSaved?.();
    } catch (err) {
      setFormError(
        err instanceof ApiError && err.status >= 400 && err.status < 500
          ? err.message
          : t("ai.save_failed"),
      );
    } finally {
      setSaving(false);
    }
  };

  const runTest = async () => {
    if (!provider) return;
    setTest({ state: "running" });
    try {
      const res = await testProvider(provider.id);
      const text = (res?.text ?? "").trim();
      // The server falls back to a built-in sample text when the provider fails, so the answer is checked here.
      if (provider.driver === "cloudflare" || text.includes("CONNECTION_OK"))
        setTest({ state: "ok" });
      else
        setTest({
          state: "fail",
          detail: text ? t("ai.testReply", { text: text.slice(0, 160) }) : "",
        });
    } catch (err) {
      setTest({
        state: "fail",
        detail:
          err instanceof ApiError && err.status === 422
            ? t("ai.testInactive")
            : "",
      });
    }
  };

  const doMakeDefault = async () => {
    if (!provider) return;
    try {
      await makeDefault(provider.id);
      toast.success(t("ai.defaultSet"));
    } catch {
      toast.error(t("ai.default_failed"));
    }
  };

  const doDelete = async () => {
    if (!provider) return;
    try {
      await remove(provider.id);
      toast.success(t("ai.deleted"));
    } catch {
      toast.error(t("ai.delete_failed"));
    }
    setConfirmDelete(false);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {provider && (
        <div className="flex flex-wrap gap-2 text-xs">
          {provider.is_default && (
            <span className="rounded-full bg-wood/10 px-2.5 py-1 font-medium text-wood">
              {t("ai.badgeDefault")}
            </span>
          )}
          {!provider.is_active && (
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-gray-600 dark:bg-neutral-800 dark:text-neutral-300">
              {t("ai.badgeInactive")}
            </span>
          )}
          {!provider.has_api_key && (
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-amber-700">
              {t("ai.badgeNoKey")}
            </span>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id={`name-${provider?.id ?? "new"}`}
          label={t("ai.name")}
          error={errors.name}
        >
          <input
            id={`name-${provider?.id ?? "new"}`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldClass}
          />
        </Field>

        <Field id={`driver-${provider?.id ?? "new"}`} label={t("ai.driver")}>
          <select
            id={`driver-${provider?.id ?? "new"}`}
            value={driver}
            onChange={(e) => setDriver(e.target.value as AiDriver)}
            className={fieldClass}
          >
            {AI_DRIVERS.map((d) => (
              <option key={d} value={d}>
                {t(`ai.driverNames.${d}`)}
              </option>
            ))}
          </select>
        </Field>

        {!isCloudflare && (
          <Field
            id={`model-${provider?.id ?? "new"}`}
            label={t("ai.model")}
            hint={t("ai.modelHint", { model: MODEL_HINT[driver] })}
            error={errors.model}
          >
            <input
              id={`model-${provider?.id ?? "new"}`}
              dir="ltr"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder={MODEL_HINT[driver]}
              className={`${fieldClass} text-start`}
            />
          </Field>
        )}

        <Field
          id={`key-${provider?.id ?? "new"}`}
          label={t("ai.apiKey")}
          error={errors.apiKey}
        >
          <div className="relative">
            <input
              id={`key-${provider?.id ?? "new"}`}
              dir="ltr"
              type={showKey ? "text" : "password"}
              autoComplete="off"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={
                provider?.has_api_key
                  ? t("ai.keySaved")
                  : t("ai.keyPlaceholder")
              }
              className={`${fieldClass} pe-11 text-start`}
            />
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowKey((v) => !v)}
              aria-label={showKey ? t("ai.hideKey") : t("ai.showKey")}
              className="absolute inset-e-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
            >
              <i className={`bi ${showKey ? "bi-eye-slash" : "bi-eye"}`} />
            </button>
          </div>
        </Field>
      </div>

      {isCloudflare && (
        <div className="space-y-3 rounded-xl bg-amber-50 p-4 dark:bg-amber-950/20">
          <p className="text-xs text-amber-800 dark:text-amber-300">
            {t("ai.cloudflareNote")}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {CLOUDFLARE_KEYS.map((key) => (
              <Field
                key={key}
                id={`${key}-${provider?.id ?? "new"}`}
                label={t(`ai.fields.${key}`)}
                error={errors[key]}
              >
                <input
                  id={`${key}-${provider?.id ?? "new"}`}
                  dir="ltr"
                  value={config[key] ?? ""}
                  onChange={(e) =>
                    setConfig((c) => ({ ...c, [key]: e.target.value.trim() }))
                  }
                  className={`${fieldClass} text-start`}
                />
              </Field>
            ))}
          </div>
        </div>
      )}

      {!isCloudflare && (
        <details className="rounded-xl border border-gray-200 px-4 py-3 dark:border-neutral-700">
          <summary className="cursor-pointer text-sm text-gray-700 dark:text-neutral-300">
            {t("ai.advanced")}
          </summary>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Field
              id={`url-${provider?.id ?? "new"}`}
              label={t("ai.baseUrl")}
              error={errors.baseUrl}
            >
              <input
                id={`url-${provider?.id ?? "new"}`}
                dir="ltr"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="https://"
                className={`${fieldClass} text-start`}
              />
            </Field>
            <Field
              id={`origin-${provider?.id ?? "new"}`}
              label={t("ai.origin")}
            >
              <input
                id={`origin-${provider?.id ?? "new"}`}
                dir="ltr"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className={`${fieldClass} text-start`}
              />
            </Field>
          </div>
        </details>
      )}

      <div className="flex flex-wrap gap-6 text-sm text-gray-700 dark:text-neutral-300">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="size-4 accent-wood"
          />
          {t("ai.active")}
        </label>
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={paid}
            onChange={(e) => setPaid(e.target.checked)}
            className="size-4 accent-wood"
          />
          {t("ai.paid")}
        </label>
      </div>

      {formError && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400"
        >
          {formError}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-4 dark:border-neutral-800">
        <button
          type="submit"
          disabled={saving}
          className="min-h-10 cursor-pointer rounded-xl bg-linear-to-r from-wood to-wood-dark px-6 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? t("ai.saving") : t("ai.save")}
        </button>

        {provider && (
          <>
            <button
              type="button"
              onClick={runTest}
              disabled={test.state === "running"}
              className="min-h-10 cursor-pointer rounded-xl border border-gray-300 px-4 text-sm text-gray-700 transition hover:bg-gray-50 disabled:opacity-60 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              {test.state === "running" ? t("ai.testing") : t("ai.test")}
            </button>

            {!provider.is_default && (
              <button
                type="button"
                onClick={doMakeDefault}
                className="min-h-10 cursor-pointer rounded-xl border border-gray-300 px-4 text-sm text-gray-700 transition hover:bg-gray-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
              >
                {t("ai.makeDefault")}
              </button>
            )}

            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="ms-auto min-h-10 cursor-pointer rounded-xl bg-red-50 px-4 text-sm text-red-600 transition hover:bg-red-100 dark:bg-red-950/30 dark:text-red-400"
            >
              <i className="bi bi-trash me-1.5" />
              {t("ai.deleteProvider")}
            </button>
          </>
        )}
      </div>

      {test.state === "ok" && (
        <p role="status" className="text-sm text-green-700">
          <i className="bi bi-check-circle-fill me-1.5" />
          {t("ai.testOk")}
        </p>
      )}
      {test.state === "fail" && (
        <div role="status" className="text-sm text-red-600">
          <p>
            <i className="bi bi-x-circle-fill me-1.5" />
            {t("ai.testFail")}
          </p>
          {test.detail && (
            <p className="mt-1 text-xs text-gray-500">{test.detail}</p>
          )}
        </div>
      )}
      {provider && isCloudflare && test.state !== "idle" && (
        <p className="text-xs text-gray-500">{t("ai.cloudflareTestHint")}</p>
      )}

      {provider && (
        <ConfirmDialog
          open={confirmDelete}
          onOpenChange={setConfirmDelete}
          description={t("ai.confirmDelete")}
          confirmText={t("ai.confirmYes")}
          cancelText={t("ai.cancel")}
          onConfirm={doDelete}
          variant="trash"
        />
      )}
    </form>
  );
}
