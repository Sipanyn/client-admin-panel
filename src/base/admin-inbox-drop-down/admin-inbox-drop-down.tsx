import styles from "./admin-inbox-drop-down.module.css";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ADMIN_INBOX_ITEMS } from "@/constants/admin-inbox";

import { clx } from "@/utlities/clx";

interface AdminInboxDropdownProps {
  onClose: () => void;
}

// Visual identifiers for each communication type
const typeConfig = {
  ticket: {
    icon: "bi bi-ticket-detailed",
    wrapperClass: "bg-amber-50 text-amber-700 border border-amber-100",
  },
  message: {
    icon: "bi bi-chat-left-text",
    wrapperClass: "bg-blue-50 text-blue-700 border border-blue-100",
  },
};

export const AdminInboxDropdown: React.FC<AdminInboxDropdownProps> = ({
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<"all" | "tickets" | "messages">(
    "all",
  );

  // Calculate unread totals dynamically for the main header to read
  const unreadCount = ADMIN_INBOX_ITEMS.filter((item) => !item.isRead).length;

  // Filter items by type depending on active segment tab
  const filteredItems = ADMIN_INBOX_ITEMS.filter((item) => {
    if (activeTab === "tickets") return item.type === "ticket";
    if (activeTab === "messages") return item.type === "message";
    return true;
  });

  return (
    <div
      className="absolute right-0 mt-2 w-80 md:w-100 bg-white border border-gray-100 rounded-xl shadow-xl z-50 overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="px-5 pt-4 pb-3 border-b border-gray-50 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-800">Support Inbox</h3>
          <p className="text-[11px] text-gray-400 mt-0.5">
            Tickets & client messages
          </p>
        </div>
        {unreadCount > 0 && (
          <span className="text-[11px] bg-wood-dark text-white px-2 py-0.5 rounded-full font-medium">
            {unreadCount} New
          </span>
        )}
      </div>

      {/* Tab Filter Segment */}
      <div className="flex border-b border-gray-50 bg-gray-50/50 p-1 gap-1">
        {(["all", "tickets", "messages"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={clx(
              "flex-1 py-1.5 text-xs font-medium rounded-lg transition-all capitalize",
              activeTab === tab
                ? "bg-white text-wood-dark shadow-sm"
                : "text-gray-500 hover:text-gray-800 hover:bg-white/40",
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Items List */}
      <div
        className={clx(
          "max-h-80 overflow-y-auto pr-1",
          styles.custom_scrollBar,
        )}
      >
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => {
            const config = typeConfig[item.type];
            return (
              <Link
                key={item.id}
                to={item.href}
                onClick={onClose}
                className={clx(
                  "flex items-start gap-3.5 px-5 py-3.5 border-b border-gray-50 transition-colors hover:bg-gray-50/80 relative",
                  !item.isRead && "bg-[#FDFDFD]",
                )}
              >
                {/* Unread amber indicator dot */}
                {!item.isRead && (
                  <span className="absolute top-4 right-4 w-2 h-2 bg-amber-500 rounded-full" />
                )}

                {/* Left side: Icon container */}
                <div
                  className={clx(
                    "w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-lg",
                    config.wrapperClass,
                  )}
                >
                  <i className={config.icon}></i>
                </div>

                {/* Content details */}
                <div className="flex-1 min-w-0 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-800 truncate">
                      {item.sender}
                    </span>
                    {/* Status pill for active tickets */}
                    {item.type === "ticket" && item.status && (
                      <span
                        className={clx(
                          "text-[9px] px-1.5 py-0.2 rounded-md font-bold uppercase tracking-wider",
                          item.status === "open"
                            ? "bg-red-50 text-red-600 border border-red-100"
                            : "bg-amber-50 text-amber-600 border border-amber-100",
                        )}
                      >
                        {item.status}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-gray-700 mt-1 truncate">
                    {item.subject}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-1">
                    {item.preview}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-1.5">
                    {item.time}
                  </p>
                </div>
              </Link>
            );
          })
        ) : (
          <div className="px-5 py-8 text-center text-xs text-gray-400">
            No {activeTab} at the moment
          </div>
        )}
      </div>

      {/* Footer link to unified Inbox */}
      <div className="px-5 py-3 border-t border-gray-50 text-center">
        <Link
          to="/admin/inbox"
          onClick={onClose}
          className="text-xs font-semibold text-wood-dark hover:underline transition-colors"
        >
          Go to Support Inbox
        </Link>
      </div>
    </div>
  );
};
