// import styles from './admin-notifications-empty-state.module.css';

// src/pages/admin/admin-notifications/components/AdminNotificationsEmptyState.tsx

interface AdminNotificationsEmptyStateProps {
  title?: string;
  description?: string;
}

export default function AdminNotificationsEmptyState({
  title = "No notifications found",
  description = "There are no notifications matching the selected filter.",
}: AdminNotificationsEmptyStateProps) {
  return (
    <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
        <i className="bi bi-bell-slash text-2xl"></i>
      </div>

      <h3 className="mt-4 text-base font-semibold text-gray-900">{title}</h3>

      <p className="mt-1 max-w-md text-sm leading-6 text-gray-500">
        {description}
      </p>
    </div>
  );
}
