import { useInboxStore } from "@/stores/useInboxStore";
import { useAdminNotificationsStore } from "@/stores/useAdminNotificationsStore";

import styles from "./ad-dash-side-bar.module.css";

import { adminDashboardSideBarItems } from "@/constants/adminDashboardSideBarItems";
import { clx } from "@/utlities/clx";
import i18n from "@/utlities/i18n";

import { type Dispatch, type SetStateAction } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useStaffAuthStore } from "@/stores/staffAuthStore";

import { useTranslation } from "react-i18next";

type SideMenuProps = {
  sideMenuItemActive: string;
  setSideMenuItemActive: Dispatch<SetStateAction<string>>;
  isSidebarOpen: boolean;
  setIsSidebarOpen: Dispatch<SetStateAction<boolean>>;
};

const AdDashSideBar: React.FC<SideMenuProps> = ({
  isSidebarOpen,
  setIsSidebarOpen,
}): React.ReactElement => {
  const { t } = useTranslation("admin");
  const isFa = i18n.language === "fa";
  const navigate = useNavigate();
  const location = useLocation(); // ✅ Get current route
  const logout = useStaffAuthStore((s) => s.logout);

  const unreadCount = useInboxStore(
    (state) => state.items.filter((item) => !item.isRead).length,
  );

  const unreadNotificationsCount = useAdminNotificationsStore(
    (s) => s.items.filter((item) => !item.isRead).length,
  );

  // ✅ Find active item based on current path
  const activeItem = adminDashboardSideBarItems.find(
    (item) => location.pathname === item.path,
  );

  return (
    <div
      className={clx(
        "relative bg-white dark:bg-neutral-900 h-full flex flex-col gap-y-4 transition-all duration-300 pt-6.5",
        isSidebarOpen ? "w-65" : "w-17.5",
      )}
    >
      <button
        type="button"
        onClick={() => setIsSidebarOpen((prev) => !prev)}
        className={clx(
          "absolute top-0.5 z-30 w-5.5 h-5.5 rounded-full border bg-white dark:bg-neutral-800 shadow-md flex items-center justify-center text-gray-600 dark:text-white hover:text-wood transition-all cursor-pointer",
          isFa ? "-left-2.5" : "-right-2.5",
        )}
      >
        <i
          className={clx(
            "bi text-sm transition-transform duration-300",
            isSidebarOpen
              ? isFa
                ? "bi-chevron-double-right"
                : "bi-chevron-double-left"
              : isFa
                ? "bi-chevron-double-left"
                : "bi-chevron-double-right",
          )}
        />
      </button>

      <ul
        className={clx(
          "flex-1 flex flex-col gap-2.5 child:duration-300 child:transition-all text-lg child:cursor-pointer child:rounded-lg px-3 overflow-y-auto overflow-x-hidden pb-4",
          styles.custom_scrollBar,
        )}
      >
        {adminDashboardSideBarItems.map((item) => {
          const isInboxItem = item.path === "/admin/inbox";
          const isNotificationsItem = item.path === "/admin/notifications";

          const badgeCount = isInboxItem
            ? unreadCount
            : isNotificationsItem
              ? unreadNotificationsCount
              : 0;

          const hasBadge = badgeCount > 0;

          // ✅ Determine if current item is active based on route match
          const isActive = activeItem?.id === item.id;

          return (
            <li
              key={item.id}
              onClick={async () => {
                if (item.isLogout) {
                  await logout();
                  navigate("/login", { replace: true });
                  return;
                }
                navigate(item.path);
              }}
              className={clx(
                "relative py-2.5 px-4 flex items-center gap-3 group cursor-pointer",
                !isSidebarOpen && "justify-center px-6.5",
                !item.isLogout && "hover:text-wood",
                !item.isLogout &&
                  isActive &&
                  `${isFa ? "border-r-3" : "border-l-3"} border-wood text-wood dark:text-wood`,
                item.isLogout && "text-red-400 hover:text-red-500",
                "text-black dark:text-white",
              )}
            >
              <i
                title={t(`sidebar.${item.labelKey}`)}
                className={clx(item.icon, "text-xl shrink-0 cursor-pointer")}
              />

              {isSidebarOpen ? (
                <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                  <span className="whitespace-nowrap transition-all duration-300 sm:group-hover:translate-x-1.5">
                    {t(`sidebar.${item.labelKey}`)}
                  </span>

                  {hasBadge ? (
                    <span
                      aria-label={t(
                        isInboxItem
                          ? "sidebar.unreadInbox"
                          : "sidebar.unreadNotifications",
                        { count: badgeCount },
                      )}
                      className="inline-flex min-w-5 items-center justify-center rounded-full bg-wood-dark px-1.5 py-0.5 text-[10px] font-bold leading-none text-white shadow-sm"
                    >
                      {badgeCount > 9 ? "9+" : badgeCount}
                    </span>
                  ) : null}
                </div>
              ) : hasBadge ? (
                <span
                  aria-label={t(
                    isInboxItem
                      ? "sidebar.unreadInbox"
                      : "sidebar.unreadNotifications",
                    { count: badgeCount },
                  )}
                  className={clx(
                    "absolute top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-wood-dark px-1 text-[9px] font-bold leading-none text-white shadow-sm",
                    isFa ? "left-2" : "right-2",
                  )}
                >
                  {badgeCount > 9 ? "9+" : badgeCount}
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default AdDashSideBar;
