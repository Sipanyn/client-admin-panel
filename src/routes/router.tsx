import { Navigate, createBrowserRouter } from "react-router-dom";
import AdminMainLayout from "@/base/admin-main-layout/admin-main-layout";
import AdDashboard from "@/components/pages/admin-dashboard/admin-dashboard/admin-dashboard";
import AdminDashboardManufacturers from "@/components/pages/admin-dashboard/admin-dashboard-manufacturers/admin-dashboard-manufacturers";
import AdminDashboardSettings from "@/components/pages/admin-dashboard/admin-dashboard-settings/admin-dashboard-settings";
import AdminDashboardUsers from "@/components/pages/admin-dashboard/admin-dashboard-users/admin-dashboard-users";
import AdminDashboardProducts from "@/components/pages/admin-dashboard/admin-dashboard-products/admin-dashboard-products";
import AdminOrders from "@/components/pages/admin-dashboard/admin-orders/admin-orders";
import AdminDashboardDiscount from "@/components/pages/admin-dashboard/admin-dashboard-discount/admin-dashboard-discount";
import AdminInbox from "@/components/pages/admin-dashboard/admin-inbox/admin-inbox";
import AdminProfile from "@/components/pages/admin-dashboard/admin-profile/admin-profile";
import AdminNotifications from "@/components/pages/admin-dashboard/admin-notifications/admin-notifications";
import AdminDashboardTasks from "@/components/pages/admin-dashboard/admin-dashboard-tasks/admin-dashboard-tasks";
import AdminLogin from "@/components/pages/admin-login/admin-login";
import { StaffLoginRoute, StaffRoute } from "./StaffRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/admin/dashboard" replace />,
  },
  {
    path: "/login",
    element: (
      <StaffLoginRoute>
        <AdminLogin />
      </StaffLoginRoute>
    ),
  },
  {
    path: "/admin",
    element: (
      <StaffRoute roles={["admin"]}>
        <AdminMainLayout />
      </StaffRoute>
    ),
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: "dashboard", element: <AdDashboard /> },
      { path: "settings", element: <AdminDashboardSettings /> },
      { path: "manufacturers", element: <AdminDashboardManufacturers /> },
      { path: "users", element: <AdminDashboardUsers /> },
      { path: "products", element: <AdminDashboardProducts /> },
      { path: "orders", element: <AdminOrders /> },
      { path: "discounts", element: <AdminDashboardDiscount /> },
      { path: "inbox", element: <AdminInbox /> },
      { path: "profile", element: <AdminProfile /> },
      { path: "notifications", element: <AdminNotifications /> },
      { path: "tasks", element: <AdminDashboardTasks /> },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/admin/dashboard" replace />,
  },
]);
