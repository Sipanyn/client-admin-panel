// import styles from './admin-notification-item.module.css';

// src/pages/admin/admin-notifications/components/AdminNotificationItem.tsx

import { Link } from "react-router-dom";

import { clx } from "@/utlities/clx";
import type { AdminNotification } from "@/components/types/types";

interface AdminNotificationItemProps {
  notification: AdminNotification;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}

const typeMeta = {
  order: {
    label: "Order",
    icon: "bi-bag-check",
  },
  user: {
    label: "User",
    icon: "bi-person-plus",
  },
  security: {
    label: "Security",
    icon: "bi-shield-lock",
  },
  system: {
    label: "System",
    icon: "bi-cpu",
  },
} as const;

const severityClasses = {
  info: {
    icon: "bg-blue-50 text-blue-600",
    border: "border-blue-100",
    dot: "bg-blue-500",
  },
  warning: {
    icon: "bg-yellow-50 text-yellow-600",
    border: "border-yellow-100",
    dot: "bg-yellow-500",
  },
  error: {
    icon: "bg-red-50 text-red-600",
    border: "border-red-100",
    dot: "bg-red-500",
  },
  success: {
    icon: "bg-green-50 text-green-600",
    border: "border-green-100",
    dot: "bg-green-500",
  },
} as const;

function formatNotificationDate(value: string) {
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

export default function AdminNotificationItem({
  notification,
  onMarkAsRead,
  onDelete,
}: AdminNotificationItemProps) {
  const meta = typeMeta[notification.type];
  const severity = severityClasses[notification.severity];

  return (
    <article
      className={clx(
        "group relative rounded-2xl border bg-white p-4 transition hover:border-wood-light hover:shadow-sm",
        notification.isRead
          ? "border-gray-100"
          : `border-l-4 ${severity.border} bg-wood-light/5`,
      )}
    >
      <div className="flex gap-4">
        <div
          className={clx(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            severity.icon,
          )}
        >
          <i className={clx("bi text-lg", meta.icon)}></i>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {!notification.isRead ? (
                  <span
                    className={clx("h-2 w-2 rounded-full", severity.dot)}
                    aria-label="Unread notification"
                  />
                ) : null}

                <h3
                  className={clx(
                    "truncate text-sm font-semibold",
                    notification.isRead ? "text-gray-800" : "text-gray-950",
                  )}
                >
                  {notification.title}
                </h3>

                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-500">
                  {meta.label}
                </span>
              </div>

              <p className="mt-1 text-sm leading-6 text-gray-500">
                {notification.message}
              </p>
            </div>

            <time
              dateTime={notification.timestamp}
              className="shrink-0 text-xs text-gray-400"
            >
              {formatNotificationDate(notification.timestamp)}
            </time>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {notification.actionHref && notification.actionLabel ? (
                <Link
                  to={notification.actionHref}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-wood-light/20 hover:text-wood-dark"
                >
                  {notification.actionLabel}
                  <i className="bi bi-arrow-right text-xs"></i>
                </Link>
              ) : null}
            </div>

            <div className="flex items-center gap-1">
              {!notification.isRead ? (
                <button
                  type="button"
                  onClick={() => onMarkAsRead(notification.id)}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition hover:bg-green-50 hover:text-green-600"
                  aria-label="Mark notification as read"
                  title="Mark as read"
                >
                  <i className="bi bi-check2"></i>
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => onDelete(notification.id)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                aria-label="Delete notification"
                title="Delete"
              >
                <i className="bi bi-trash3"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
