import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { staffApi } from "@/lib/staff/client";

type Message = {
  id: number;
  sender_type: "customer" | "staff";
  body: string;
  created_at: string;
};
type Conversation = {
  id: number;
  subject: string | null;
  status: "open" | "closed";
  customer?: { name: string } | null;
  messages: Message[];
  unread_staff?: number;
};

const BASE = "/support/conversations";

export default function SupportConversations() {
  const { t } = useTranslation("admin");
  const [list, setList] = useState<Conversation[] | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [chat, setChat] = useState<Conversation | null>(null);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [tick, setTick] = useState(0);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setTick((n) => n + 1), 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false; // ignore answers for a conversation we've left
    const load = async () => {
      try {
        // Opening a conversation marks it read, so it comes before the list.
        if (selectedId !== null) {
          const data = await staffApi.get<Conversation>(
            `${BASE}/${selectedId}`,
          );
          if (!cancelled) setChat(data);
        }
        const all = await staffApi.get<Conversation[]>(BASE);
        if (!cancelled) {
          setList(all);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [selectedId, tick]);

  const current = chat?.id === selectedId ? chat : null;
  const count = current?.messages.length;

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [count]);

  const act = async (request: () => Promise<unknown>, onDone?: () => void) => {
    setSending(true);
    try {
      await request();
      onDone?.();
      setTick((n) => n + 1);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : t("conversations.failed"),
      );
    } finally {
      setSending(false);
    }
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const body = draft.trim();
    if (!body || sending) return;
    void act(
      () => staffApi.post(`${BASE}/${selectedId}/messages`, { body }),
      () => setDraft(""),
    );
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">
        {t("conversations.title")}
      </h1>
      {failed && (
        <p className="text-red-600">{t("conversations.loadFailed")}</p>
      )}

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <div className="max-h-[70vh] space-y-2 overflow-y-auto">
          {list?.length === 0 && (
            <p className="text-gray-500">{t("conversations.empty")}</p>
          )}
          {list?.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSelectedId(c.id);
                setDraft("");
              }}
              className={`w-full cursor-pointer rounded-2xl bg-white p-4 text-start text-sm shadow-sm ${c.id === selectedId ? "ring-2 ring-wood" : ""}`}
            >
              <span className="flex justify-between gap-2 font-semibold text-gray-900">
                {c.customer?.name ?? "-"}
                {!!c.unread_staff && c.id !== selectedId && (
                  <span className="rounded-full bg-wood px-2 text-xs text-white">
                    {c.unread_staff}
                  </span>
                )}
              </span>
              <span className="block truncate text-gray-500">
                {c.subject || "-"}
              </span>
              <span className="text-xs text-gray-400">
                {t(`conversations.status.${c.status}`)}
              </span>
            </button>
          ))}
        </div>

        <div className="flex h-[70vh] flex-col rounded-2xl bg-white shadow-sm">
          {!current ? (
            <p className="m-auto text-gray-500">{t("conversations.select")}</p>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-gray-100 p-4">
                <p className="font-semibold">
                  {current.subject || current.customer?.name}
                </p>
                {current.status === "open" && (
                  <button
                    type="button"
                    disabled={sending}
                    onClick={() =>
                      act(() => staffApi.post(`${BASE}/${current.id}/close`))
                    }
                    className="cursor-pointer rounded-xl border px-3 py-1.5 text-sm"
                  >
                    {t("conversations.close")}
                  </button>
                )}
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto p-4">
                {[...current.messages]
                  .sort((a, b) => a.id - b.id)
                  .map((m) => (
                    <div
                      key={m.id}
                      className={`flex ${m.sender_type === "staff" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${m.sender_type === "staff" ? "bg-wood text-white" : "bg-gray-100 text-gray-800"}`}
                      >
                        <p className="whitespace-pre-wrap">{m.body}</p>
                        <p className="mt-1 text-[10px] opacity-60">
                          {new Date(m.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                <div ref={endRef} />
              </div>

              {current.status === "open" && (
                <form
                  onSubmit={send}
                  className="flex gap-2 border-t border-gray-100 p-3"
                >
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={t("conversations.placeholder")}
                    className="flex-1 rounded-xl border border-gray-300 px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    disabled={sending || !draft.trim()}
                    className="cursor-pointer rounded-xl bg-wood px-4 text-sm text-white disabled:opacity-60"
                  >
                    {t("conversations.send")}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
