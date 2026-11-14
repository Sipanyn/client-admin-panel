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
    label: "Analytics",
    icon: "bi bi-bar-chart-line",
    path: "/admin/analytics",
    desc: "Track performance, trends, and sales insights",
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
    label: "Products",
    icon: "bi bi-box-seam",
    path: "/admin/products",
    desc: "Manage product listings, stock, and pricing",
    category: "Pages",
  },
  {
    label: "Messages",
    icon: "bi bi-envelope",
    path: "/admin/messages",
    desc: "Read and manage support or contact messages",
    category: "Pages",
  },
  {
    label: "Calendar",
    icon: "bi bi-calendar3",
    path: "/admin/calendar",
    desc: "Check schedules, events, and admin plans",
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
    label: "Storage",
    icon: "bi bi-database",
    path: "/admin/storage",
    desc: "Monitor inventory storage and stock records",
    category: "Components",
  },
  {
    label: "Shipping",
    icon: "bi bi-truck",
    path: "/admin/shipping",
    desc: "Manage delivery methods and shipment status",
    category: "Components",
  },
  {
    label: "Discount Codes",
    icon: "bi bi-ticket-perforated",
    path: "/admin/discounts",
    desc: "Create and manage promotional discount codes",
    category: "Actions",
  },
  {
    label: "Settings",
    icon: "bi bi-gear",
    path: "/admin/settings",
    desc: "Update dashboard settings and configurations",
    category: "Actions",
  },
];
