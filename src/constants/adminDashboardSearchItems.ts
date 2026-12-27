export interface SearchItem {
  href?: string;
  label: string;
  icon: string;
  path: string;
  desc: string;
  category: "Pages" | "Components" | "Actions";
}

export const adminDashboardSearchItems: SearchItem[] = [
  {
    label: "Dashboard",
    icon: "bi bi-grid-1x2-fill",
    path: "/admin/dashboard",
    desc: "Overview, reports, and admin activity",
    category: "Pages",
  },
  {
    label: "Orders",
    icon: "bi bi-bag",
    path: "/admin/orders",
    desc: "View and manage customer orders",
    category: "Pages",
  },
  {
    label: "Users",
    icon: "bi bi-people",
    path: "/admin/users",
    desc: "Manage customer accounts and admin users",
    category: "Pages",
  },
  {
    label: "Manufacturers",
    icon: "bi bi-building",
    path: "/admin/manufacturers",
    desc: "Manage manufacturers and supplier information",
    category: "Components",
  },
  {
    label: "Settings",
    icon: "bi bi-gear",
    path: "/admin/settings",
    desc: "Update dashboard settings and configurations",
    category: "Actions",
  },
];
