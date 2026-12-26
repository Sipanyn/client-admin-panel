import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { ApiError } from "@/lib/staff/client";
import {
  getMediaSettings,
  updateMediaSettings,
} from "@/lib/staff/mediaSettingsApi";

const AdminMediaSettingsContent = (): React.ReactElement => {
  const { t } = useTranslation("admin");
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getMediaSettings()
      .then((data) => {
        setUrl(data.media_base_url ?? "");
        setStatus("ready");
      })
      .catch(() => setStatus("failed"));
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = await updateMediaSettings({
        media_base_url: url.trim() || null,
      });
      setUrl(data.media_base_url ?? "");
      toast.success(t("media.saved"));
    } catch (err) {
      toast.error(
        err instanceof ApiError ? err.message : t("media.saveFailed"),
      );
    } finally {
      setSaving(false);
    }
  };

  if (status === "failed")
    return (
      <p role="alert" className="text-sm text-red-600">
        {t("media.loadFailed")}
      </p>
    );

  return (
    <form onSubmit={submit} className="max-w-xl space-y-3">
      <label
        htmlFor="media-url"
        className="block text-sm font-medium text-gray-700 dark:text-neutral-300"
      >
        {t("media.label")}
      </label>
      <input
        id="media-url"
        type="url"
        dir="ltr"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        disabled={status === "loading"}
        placeholder="https://"
        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-wood dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
      />
      <p className="text-xs text-amber-700">{t("media.hint")}</p>
      <button
        type="submit"
        disabled={saving || status !== "ready"}
        className="min-h-10 cursor-pointer rounded-xl bg-wood px-6 text-sm font-medium text-white disabled:opacity-60"
      >
        {t("media.save")}
      </button>
    </form>
  );
};

export default AdminMediaSettingsContent;
