import { adminDashboardSideBarItems } from "./adminDashboardSideBarItems";

const supportSideBarItems = [
  {
    id: 1,
    labelKey: "dashboard",
    icon: "bi bi-grid-1x2-fill",
    path: "/support",
    isLogout: false,
  },
  {
    id: 2,
    labelKey: "orders",
    icon: "bi bi-bag",
    path: "/support/orders",
    isLogout: false,
  },
  {
    id: 3,
    labelKey: "customers",
    icon: "bi bi-people",
    path: "/support/customers",
    isLogout: false,
  },
  {
    id: 4,
    labelKey: "conversations",
    icon: "bi bi-chat-dots",
    path: "/support/conversations",
    isLogout: false,
  },
  {
    id: 14,
    labelKey: "logout",
    icon: "bi bi-box-arrow-in-left",
    path: "/auth/logout",
    isLogout: true,
  },
];

export const navItemsFor = (role?: string | null) =>
  role === "support" ? supportSideBarItems : adminDashboardSideBarItems;
