import styles from "./admin-inbox-sidebar.module.css";

import React from "react";
import { clx } from "@/utlities/clx";
import type { InboxItem } from "@/constants/admin-inbox";
import CustomSelect, {
  type SelectOption,
} from "../custom-select/custom-select";

type TicketStatus = "all" | "open" | "pending" | "resolved";

interface AdminInboxSidebarProps {
  items: InboxItem[];
  selectedItemId: string | null;
  onSelectItem: (id: string) => void;
  filterType: "all" | "ticket" | "message";
  onFilterTypeChange: (type: "all" | "ticket" | "message") => void;
  filterStatus: TicketStatus;
  onFilterStatusChange: (status: TicketStatus) => void;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  isFa?: boolean;
}

const statusOptions: SelectOption<TicketStatus>[] = [
  { value: "all", label: "All Statuses" },
  {
    value: "open",
    label: "Open",
    selectedClassName:
      "bg-emerald-50 text-emerald-700 border border-emerald-200",
  },
  {
    value: "pending",
    label: "Pending",
    selectedClassName: "bg-amber-50 text-amber-700 border border-amber-200",
  },
  {
    value: "resolved",
    label: "Resolved",
    selectedClassName: "bg-slate-100 text-slate-700 border border-slate-200",
  },
];

export const AdminInboxSidebar: React.FC<AdminInboxSidebarProps> = ({
  items,
  selectedItemId,
  onSelectItem,
  filterType,
  onFilterTypeChange,
  filterStatus,
  onFilterStatusChange,
  searchQuery,
  onSearchQueryChange,
  isFa = false,
}) => {
  return (
    <div
      className={clx(
        "flex w-95 flex-col bg-white shrink-0",
        isFa ? "border-l border-slate-200" : "border-r border-slate-200",
      )}
    >
      {/* Search */}
      <div className="p-4 border-b border-slate-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Support Inbox</h1>
        <div className="relative">
          <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-amber-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Tab Filters */}
      <div className="px-4 py-2 border-b border-slate-100 flex gap-1">
        {(["all", "ticket", "message"] as const).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => onFilterTypeChange(type)}
            className={clx(
              "flex-1 rounded-md py-1.5 text-xs font-semibold uppercase tracking-wider transition",
              filterType === type
                ? "bg-slate-100 text-slate-900"
                : "text-slate-500 hover:bg-slate-50",
            )}
          >
            {type === "all"
              ? "All"
              : type === "ticket"
                ? "Tickets"
                : "Messages"}
          </button>
        ))}
      </div>

      {/* Status Dropdown */}
      {filterType !== "message" && (
        <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <span className="text-[11px] font-semibold text-slate-400 uppercase whitespace-nowrap">
            Ticket Status
          </span>
          <div className="w-35">
            <CustomSelect<TicketStatus>
              options={statusOptions}
              value={filterStatus}
              onChange={onFilterStatusChange}
              dropdownClassName="end-0 mt-1 w-40 border-slate-200 shadow-md"
              optionClassName="hover:bg-slate-50 text-xs"
              scrollParentToBottomOnOpen
            />
          </div>
        </div>
      )}

      {/* Scrollable Conversation List */}
      <div
        className={clx("flex-1 overflow-y-auto pr-1", styles.custom_scrollBar)}
      >
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center text-slate-400">
            <i className="bi bi-inbox text-3xl mb-2" />
            <span className="text-sm">No items found</span>
          </div>
        ) : (
          items.map((item) => {
            const isSelected = item.id === selectedItemId;
            const isTicket = item.type === "ticket";

            return (
              <div
                key={item.id}
                onClick={() => onSelectItem(item.id)}
                className={clx(
                  "group relative flex flex-col border-b border-slate-100 p-4 transition-colors duration-150 cursor-pointer",
                  isSelected ? "bg-slate-50" : "hover:bg-slate-50/60",
                )}
              >
                {!item.isRead && (
                  <div
                    className={clx(
                      "absolute top-0 bottom-0 w-1",
                      isFa ? "right-0" : "left-0",
                      isTicket ? "bg-amber-500" : "bg-blue-500",
                    )}
                  />
                )}

                <div className="flex items-start justify-between gap-2">
                  <span className="font-semibold text-slate-900 text-[14px]">
                    {item.sender}
                  </span>
                  <span className="text-[11px] text-slate-400 whitespace-nowrap">
                    {item.time}
                  </span>
                </div>

                <span className="text-[13px] font-medium text-slate-700 mt-0.5 line-clamp-1">
                  {item.subject}
                </span>

                <p className="text-[12px] text-slate-500 line-clamp-2 mt-1">
                  {item.preview}
                </p>

                <div className="flex items-center gap-2 mt-3">
                  <span
                    className={clx(
                      "inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase",
                      isTicket
                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                        : "bg-blue-50 text-blue-700 border border-blue-200",
                    )}
                  >
                    <i
                      className={
                        isTicket
                          ? "bi bi-ticket-detailed"
                          : "bi bi-chat-left-text"
                      }
                    />
                    {item.type}
                  </span>

                  {isTicket && item.status && (
                    <span
                      className={clx(
                        "inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase",
                        item.status === "open"
                          ? "bg-emerald-50 text-emerald-700"
                          : item.status === "pending"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-slate-100 text-slate-500",
                      )}
                    >
                      {item.status}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
