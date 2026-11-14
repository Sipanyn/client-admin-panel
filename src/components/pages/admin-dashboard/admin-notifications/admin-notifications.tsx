// src/pages/admin/admin-notifications/AdminNotificationsPage.tsx

import { useMemo } from "react";

import { clx } from "@/utlities/clx";

import styles from "./admin-notifications.module.css";
import type {
  AdminNotification,
  NotificationFilter,
} from "@/components/types/types";
import { useAdminNotificationsStore } from "@/stores/useAdminNotificationsStore";
import { useAdminNotificationsFilterStore } from "@/stores/useAdminNotificationsFilterStore";
import AdminNotificationsHeader from "@/base/admin-notifications-header/admin-notifications-header";
import AdminNotificationsFilters from "@/base/admin-notifications-filters/admin-notifications-filters";
import AdminNotificationItem from "@/base/admin-notification-item/admin-notification-item";
import AdminNotificationsEmptyState from "@/base/admin-notifications-empty-state/admin-notifications-empty-state";

function filterNotifications(
  notifications: AdminNotification[],
  filter: NotificationFilter,
) {
  if (filter === "all") return notifications;

  if (filter === "unread") {
    return notifications.filter((notification) => !notification.isRead);
  }

  if (filter === "orders") {
    return notifications.filter(
      (notification) => notification.type === "order",
    );
  }

  if (filter === "users") {
    return notifications.filter((notification) => notification.type === "user");
  }

  return notifications.filter((notification) => notification.type === filter);
}

export default function AdminNotifications() {
  const notifications = useAdminNotificationsStore((state) => state.items);
  const markAsRead = useAdminNotificationsStore((state) => state.markAsRead);
  const markAllAsRead = useAdminNotificationsStore(
    (state) => state.markAllAsRead,
  );
  const deleteNotification = useAdminNotificationsStore(
    (state) => state.deleteNotification,
  );
  const clearNotifications = useAdminNotificationsStore(
    (state) => state.clearNotifications,
  );

  const activeFilter = useAdminNotificationsFilterStore(
    (state) => state.activeFilter,
  );
  const setFilter = useAdminNotificationsFilterStore(
    (state) => state.setFilter,
  );
  const resetFilter = useAdminNotificationsFilterStore(
    (state) => state.resetFilter,
  );

  const unreadCount = useMemo(() => {
    return notifications.filter((notification) => !notification.isRead).length;
  }, [notifications]);

  const filteredNotifications = useMemo(() => {
    return filterNotifications(notifications, activeFilter);
  }, [notifications, activeFilter]);

  const handleClearLog = () => {
    clearNotifications();
    resetFilter();
  };

  return (
    <section className="flex h-full min-h-0 flex-col gap-4">
      <AdminNotificationsHeader
        unreadCount={unreadCount}
        totalCount={notifications.length}
        onMarkAllAsRead={markAllAsRead}
        onClearLog={handleClearLog}
      />

      <AdminNotificationsFilters
        activeFilter={activeFilter}
        notifications={notifications}
        onFilterChange={setFilter}
      />

      <div className="min-h-0 flex-1 overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
        {filteredNotifications.length > 0 ? (
          <div
            className={clx(
              "flex h-full min-h-0 flex-col gap-3 overflow-y-auto overflow-x-hidden pr-1",
              styles.custom_scrollBar,
            )}
          >
            {filteredNotifications.map((notification) => (
              <AdminNotificationItem
                key={notification.id}
                notification={notification}
                onMarkAsRead={markAsRead}
                onDelete={deleteNotification}
              />
            ))}
          </div>
        ) : (
          <AdminNotificationsEmptyState
            title={
              notifications.length === 0
                ? "Notification log is empty"
                : "No notifications found"
            }
            description={
              notifications.length === 0
                ? "System notifications, alerts, and admin activity will appear here."
                : "There are no notifications matching the selected filter."
            }
          />
        )}
      </div>
    </section>
  );
}
