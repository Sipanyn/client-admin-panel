import { Navigate, createBrowserRouter } from "react-router-dom";
import AdminMainLayout from "@/base/admin-main-layout/admin-main-layout";
import AdDashboard from "@/components/pages/admin-dashboard/admin-dashboard/admin-dashboard";
import AdminDashboardManufacturers from "@/components/pages/admin-dashboard/admin-dashboard-manufacturers/admin-dashboard-manufacturers";
import AdminDashboardSettings from "@/components/pages/admin-dashboard/admin-dashboard-settings/admin-dashboard-settings";
import AdminDashboardUsers from "@/components/pages/admin-dashboard/admin-dashboard-users/admin-dashboard-users";
import AdminOrders from "@/components/pages/admin-dashboard/admin-orders/admin-orders";
import AdminLogin from "@/components/pages/admin-login/admin-login";
import { HomeRedirect, StaffLoginRoute, StaffRoute } from "./StaffRoute";
import AdminDisputes from "@/components/pages/admin-dashboard/admin-disputes/admin-disputes";
import AdminMaterials from "@/components/pages/admin-dashboard/admin-materials/admin-materials";
import AdminShipping from "@/components/pages/admin-dashboard/admin-shipping/admin-shipping";
import SupportDashboard from "@/components/pages/support/support-dashboard";
import SupportCustomers from "@/components/pages/support/support-customers";
import SupportConversations from "@/components/pages/support/support-conversations";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeRedirect />,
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
      { path: "orders", element: <AdminOrders /> },
      { path: "users", element: <AdminDashboardUsers /> },
      { path: "manufacturers", element: <AdminDashboardManufacturers /> },
      { path: "settings", element: <AdminDashboardSettings /> },
      { path: "disputes", element: <AdminDisputes /> },
      { path: "materials", element: <AdminMaterials /> },
      { path: "shipping", element: <AdminShipping /> },
    ],
  },
  {
    path: "/support",
    element: (
      <StaffRoute roles={["support"]}>
        <AdminMainLayout />
      </StaffRoute>
    ),
    children: [
      { index: true, element: <SupportDashboard /> },
      { path: "orders", element: <AdminOrders /> },
      { path: "customers", element: <SupportCustomers /> },
      { path: "conversations", element: <SupportConversations /> },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
