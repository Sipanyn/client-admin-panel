import styles from "./admin-notifications-dropdown.module.css";

import React from "react";
import { Link } from "react-router-dom";

import type {
  NotificationSeverity,
  NotificationType,
} from "@/components/types/types";
import { useAdminNotificationsStore } from "@/stores/useAdminNotificationsStore";
import { clx } from "@/utlities/clx";
import { useAdminNotificationsFilterStore } from "@/stores/useAdminNotificationsFilterStore";

interface AdminNotificationsDropdownProps {
  onClose: () => void;
}

const typeIconMap: Record<NotificationType, string> = {
  order: "bi bi-bag-check",
  user: "bi bi-person-plus",
  security: "bi bi-shield-lock",
  system: "bi bi-cpu",
};

const severityWrapperMap: Record<NotificationSeverity, string> = {
  info: "bg-blue-50 text-blue-600",
  warning: "bg-yellow-50 text-yellow-600",
  error: "bg-red-50 text-red-600",
  success: "bg-green-50 text-green-600",
};

function formatNotificationTime(value: string) {
  const date = new Date(value);
  const now = new Date();

  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / 1000 / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString();
}

export const AdminNotificationsDropdown: React.FC<
  AdminNotificationsDropdownProps
> = ({ onClose }) => {
  const notifications = useAdminNotificationsStore((state) => state.items);
  const setFilter = useAdminNotificationsFilterStore(
    (state) => state.setFilter,
  );
  return (
    <div
      className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl md:w-96"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="flex items-center justify-between border-b border-gray-50 px-5 py-4">
        <h3 className="text-sm font-semibold text-gray-800">Notifications</h3>
      </div>

      <div
        className={clx(
          "max-h-80 overflow-y-auto overflow-x-hidden pr-1",
          styles.custom_scrollBar,
        )}
      >
        {notifications.length > 0 ? (
          notifications.map((item) => {
            const iconClass = typeIconMap[item.type];
            const wrapperClass = severityWrapperMap[item.severity];

            return (
              <Link
                key={item.id}
                to={item.actionHref}
                onClick={onClose}
                className={clx(
                  "relative flex items-start gap-3.5 border-b border-gray-50 px-5 py-3.5 transition-colors hover:bg-gray-50/80",
                  !item.isRead && "bg-[#FDFCFB]",
                )}
              >
                {!item.isRead ? (
                  <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-red-500" />
                ) : null}

                <div
                  className={clx(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg",
                    wrapperClass,
                  )}
                >
                  <i className={iconClass}></i>
                </div>

                <div className="min-w-0 flex-1 pr-2">
                  <p className="truncate text-xs font-semibold text-gray-800">
                    {item.title}
                  </p>

                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-gray-500">
                    {item.message}
                  </p>

                  <p className="mt-1 text-[10px] text-gray-400">
                    {formatNotificationTime(item.timestamp)}
                  </p>
                </div>
              </Link>
            );
          })
        ) : (
          <div className="px-5 py-8 text-center text-xs text-gray-400">
            No notifications available
          </div>
        )}
      </div>

      <div className="border-t border-gray-50 px-5 py-3 text-center">
        <Link
          to="/admin/notifications"
          onClick={() => {
            onClose();
            setFilter("unread");
          }}
          className="text-xs font-semibold text-wood-dark transition-colors hover:underline"
        >
          View all notifications
        </Link>
      </div>
    </div>
  );
};
