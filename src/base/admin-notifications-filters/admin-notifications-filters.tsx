// import styles from './admin-notifications-filters.module.css';

import type {
  NotificationFilter,
  AdminNotification,
} from "@/components/types/types";
import { clx } from "@/utlities/clx";

interface AdminNotificationsFiltersProps {
  activeFilter: NotificationFilter;
  notifications: AdminNotification[];
  onFilterChange: (filter: NotificationFilter) => void;
}

const filters: Array<{
  value: NotificationFilter;
  label: string;
  icon: string;
}> = [
  {
    value: "all",
    label: "All",
    icon: "bi-grid",
  },
  {
    value: "unread",
    label: "Unread",
    icon: "bi-envelope-exclamation",
  },
  {
    value: "orders",
    label: "Orders",
    icon: "bi-bag-check",
  },
  {
    value: "users",
    label: "Users",
    icon: "bi-people",
  },
  {
    value: "security",
    label: "Security",
    icon: "bi-shield-lock",
  },
  {
    value: "system",
    label: "System",
    icon: "bi-cpu",
  },
];

function getFilterCount(
  notifications: AdminNotification[],
  filter: NotificationFilter,
) {
  if (filter === "all") return notifications.length;
  if (filter === "unread") {
    return notifications.filter((notification) => !notification.isRead).length;
  }
  if (filter === "orders") {
    return notifications.filter((notification) => notification.type === "order")
      .length;
  }
  if (filter === "users") {
    return notifications.filter((notification) => notification.type === "user")
      .length;
  }

  return notifications.filter((notification) => notification.type === filter)
    .length;
}

export default function AdminNotificationsFilters({
  activeFilter,
  notifications,
  onFilterChange,
}: AdminNotificationsFiltersProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
      <div
        role="tablist"
        aria-label="Notification filters"
        className="flex gap-2 overflow-x-auto"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.value;
          const count = getFilterCount(notifications, filter.value);

          return (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(filter.value)}
              className={clx(
                "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition",
                isActive
                  ? "bg-wood text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              <i className={clx("bi text-base", filter.icon)}></i>

              <span>{filter.label}</span>

              <span
                className={clx(
                  "rounded-full px-2 py-0.5 text-xs",
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-500",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
