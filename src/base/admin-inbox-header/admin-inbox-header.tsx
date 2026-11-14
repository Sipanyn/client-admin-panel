// import styles from './admin-inbox-header.module.css';

import React from "react";
import { clx } from "@/utlities/clx";
import type { InboxItem } from "@/constants/admin-inbox";

type TicketStatus = "open" | "pending" | "resolved";

interface AdminInboxHeaderProps {
  selectedItem: InboxItem;
  updateTicketStatus: (id: string, status: TicketStatus) => void;
}

export const AdminInboxHeader: React.FC<AdminInboxHeaderProps> = ({
  selectedItem,
  updateTicketStatus,
}) => {
  const isTicket = selectedItem.type === "ticket";

  return (
    <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 shadow-sm z-10">
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <h2 className="text-base font-semibold text-slate-900 tracking-tight">
            {selectedItem.subject}
          </h2>
          {isTicket && (
            <span
              className={clx(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium border",
                selectedItem.status === "open"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : selectedItem.status === "pending"
                    ? "bg-amber-50 text-amber-600 border-amber-200"
                    : "bg-slate-100 text-slate-600 border-slate-200",
              )}
            >
              <span
                className={clx(
                  "h-1.5 w-1.5 rounded-full",
                  selectedItem.status === "open"
                    ? "bg-emerald-500"
                    : selectedItem.status === "pending"
                      ? "bg-amber-500"
                      : "bg-slate-400",
                )}
              />
              {selectedItem.status}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-medium text-slate-700 hover:underline cursor-pointer">
            {selectedItem.sender}
          </span>
          <span className="text-slate-300">•</span>
          <span>
            Created {new Date(selectedItem.createdAt).toLocaleString()}
          </span>
        </div>
      </div>

      {/* Status Update Actions */}
      {isTicket && (
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-medium hidden sm:inline">
            Update Status:
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {(["open", "pending", "resolved"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => updateTicketStatus(selectedItem.id, status)}
                className={clx(
                  "rounded-md px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-all duration-200",
                  selectedItem.status === status
                    ? "bg-white text-slate-900 shadow-sm border border-slate-200/50"
                    : "text-slate-500 hover:text-slate-800",
                )}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
