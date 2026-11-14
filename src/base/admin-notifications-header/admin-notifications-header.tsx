// import styles from './admin-notifications-header.module.css';

interface AdminNotificationsHeaderProps {
  unreadCount: number;
  totalCount: number;
  onMarkAllAsRead: () => void;
  onClearLog: () => void;
}

export default function AdminNotificationsHeader({
  unreadCount,
  totalCount,
  onMarkAllAsRead,
  onClearLog,
}: AdminNotificationsHeaderProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold text-gray-900">
            Notifications
          </h1>

          {unreadCount > 0 ? (
            <span className="inline-flex rounded-full bg-wood-light/20 px-3 py-1 text-xs font-semibold text-wood-dark">
              {unreadCount} unread
            </span>
          ) : (
            <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
              All caught up
            </span>
          )}
        </div>

        <p className="mt-1 text-sm text-gray-500">
          Track system alerts, order activity, account events, and admin logs.
        </p>

        <p className="mt-2 text-xs text-gray-400">
          {totalCount} total notification{totalCount === 1 ? "" : "s"}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onMarkAllAsRead}
          disabled={unreadCount === 0}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <i className="bi bi-check2-circle text-base"></i>
          Mark all as read
        </button>

        <button
          type="button"
          onClick={onClearLog}
          disabled={totalCount === 0}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-red-100 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <i className="bi bi-trash3 text-base"></i>
          Clear log
        </button>
      </div>
    </div>
  );
}
