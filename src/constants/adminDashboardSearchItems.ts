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
    label: "Disputes",
    icon: "bi bi-exclamation-octagon",
    path: "/admin/disputes",
    desc: "Review and resolve order disputes",
    category: "Pages",
  },
  {
    label: "Materials",
    icon: "bi bi-layers",
    path: "/admin/materials",
    desc: "Add and edit materials",
    category: "Pages",
  },
  {
    label: "Shipping rates",
    icon: "bi bi-truck",
    path: "/admin/shipping",
    desc: "Manage shipping rates",
    category: "Pages",
  },
  {
    label: "Settings",
    icon: "bi bi-gear",
    path: "/admin/settings",
    desc: "Update dashboard settings and configurations",
    category: "Actions",
  },
];
