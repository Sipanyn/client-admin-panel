import styles from "./admin-chat-pane.module.css";

import React, { useRef, useEffect } from "react";
import { clx } from "@/utlities/clx";

interface Message {
  id: string | number;
  role: "user" | "admin";
  content: string;
  sender: string;
  timestamp: string;
}

interface InboxItem {
  id: string | number;
  sender: string;
  subject: string;
  type: "ticket" | "message";
}

interface AdminChatPaneProps {
  selectedItem: InboxItem;
  activeThread: Message[];
  replyText: string;
  onReplyTextChange: (text: string) => void;
  onSendReply: (e: React.FormEvent) => void;
}

export const AdminChatPane: React.FC<AdminChatPaneProps> = ({
  selectedItem,
  activeThread,
  replyText,
  onReplyTextChange,
  onSendReply,
}) => {
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when a new message arrives or the active thread changes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeThread.length]);

  return (
    <div className="flex flex-1 flex-col justify-between overflow-hidden bg-[#fafafa]">
      {/* Scrollable bubble container */}
      <div
        className={clx(
          "flex-1 overflow-y-auto p-6 pr-1 space-y-4",
          styles.custom_scrollBar,
        )}
      >
        {activeThread.map((msg) => {
          const isAdmin = msg.role === "admin";
          return (
            <div
              key={msg.id}
              className={clx(
                "flex flex-col max-w-[70%] transition-all",
                isAdmin ? "ml-auto items-end" : "mr-auto items-start",
              )}
            >
              <div
                className={clx(
                  "rounded-2xl px-4 py-2.5 text-[14px] shadow-sm",
                  isAdmin
                    ? "bg-linear-to-r from-wood to-wood-dark text-white rounded-tr-none"
                    : "bg-white border border-slate-200 text-slate-800 rounded-tl-none",
                )}
              >
                <p className="leading-relaxed whitespace-pre-line">
                  {msg.content}
                </p>
              </div>
              <span className="text-[10px] text-slate-400 mt-1 px-1">
                {msg.sender} • {msg.timestamp}
              </span>
            </div>
          );
        })}
        {/* Dummy div to anchor scroll behavior */}
        <div ref={chatEndRef} />
      </div>

      {/* Reply Composer Box */}
      <form
        onSubmit={onSendReply}
        className="border-t border-slate-200 bg-white p-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 transition"
            title="Attach file"
          >
            <i className="bi bi-paperclip" />
          </button>
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 transition"
            title="Insert FAQ template"
          >
            <i className="bi bi-lightning-charge" />
          </button>
        </div>
        <div className="flex items-end gap-3">
          <textarea
            placeholder={`Reply to ${selectedItem.sender}...`}
            value={replyText}
            onChange={(e) => onReplyTextChange(e.target.value)}
            rows={2}
            className="flex-1 resize-none rounded-lg border border-slate-200 p-2.5 text-sm focus:border-wood-dark focus:outline-none"
          />
          <button
            type="submit"
            disabled={!replyText.trim()}
            className="rounded-lg bg-linear-to-r from-wood to-wood-dark hover:scale-102 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-wood-dark cursor-pointer focus:outline-none focus:ring-2 focus:ring-wood-dark disabled:opacity-50 transition"
          >
            Send Reply
          </button>
        </div>
      </form>
    </div>
  );
};
