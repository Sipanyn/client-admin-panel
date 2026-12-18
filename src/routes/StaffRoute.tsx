import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { isStaffRole, type StaffRole } from "@/lib/staff/auth";
import { useStaffAuthStore } from "@/stores/staffAuthStore";

export function StaffRoute({
  roles,
  children,
}: {
  roles?: StaffRole[];
  children: ReactNode;
}) {
  const user = useStaffAuthStore((s) => s.user);
  const isAuthenticated = useStaffAuthStore((s) => s.isAuthenticated);
  const isInitializing = useStaffAuthStore((s) => s.isInitializing);

  if (isInitializing) return null;
  if (!isAuthenticated || !user) return <Navigate to="/login" replace />;

  if (roles && (!isStaffRole(user.role) || !roles.includes(user.role))) {
    return (
      <p role="alert" className="p-10 text-center text-sm">
        You don't have access to this page.
      </p>
    );
  }
  return <>{children}</>;
}

export function StaffLoginRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useStaffAuthStore((s) => s.isAuthenticated);
  const isInitializing = useStaffAuthStore((s) => s.isInitializing);

  if (isInitializing) return null;
  return isAuthenticated ? <Navigate to="/" replace /> : <>{children}</>;
}
