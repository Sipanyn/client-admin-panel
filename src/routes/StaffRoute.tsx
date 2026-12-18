import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { isStaffRole, type StaffRole } from "@/lib/staff/auth";
import { useStaffAuthStore } from "@/stores/staffAuthStore";

function NoAccess() {
  const logout = useStaffAuthStore((s) => s.logout);

  return (
    <div className="grid min-h-dvh place-items-center bg-gray-50 p-6 text-center dark:bg-neutral-800">
      <div className="max-w-sm rounded-2xl border border-gray-100 bg-white p-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <i className="bi bi-shield-lock text-3xl text-wood" />
        <h1 className="mt-3 text-lg font-medium text-gray-900 dark:text-neutral-100">
          No access
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-neutral-400">
          This account can't use this panel yet.
        </p>
        <button
          type="button"
          onClick={() => logout()}
          className="mt-5 cursor-pointer rounded-xl border border-gray-300 px-5 py-2.5 text-sm text-gray-700 transition hover:bg-gray-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}

// For signed-in staff. Pass roles to limit a page, for example roles={["admin"]}.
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

  if (roles && (!isStaffRole(user.role) || !roles.includes(user.role)))
    return <NoAccess />;
  return <>{children}</>;
}

export function StaffLoginRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useStaffAuthStore((s) => s.isAuthenticated);
  const isInitializing = useStaffAuthStore((s) => s.isInitializing);

  if (isInitializing) return null;
  return isAuthenticated ? <Navigate to="/" replace /> : <>{children}</>;
}
