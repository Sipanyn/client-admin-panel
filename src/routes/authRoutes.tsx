import { useAuthStore } from "@/stores/authStore";
import React from "react";
import { Navigate } from "react-router-dom";

// کامپوننت محافظت از مسیرها (فقط برای کاربران احراز هویت شده)
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isInitializing = useAuthStore((s) => s.isInitializing);
  if (isInitializing) return null;
  return isAuthenticated ? <>{children}</> : <Navigate to="/signin" replace />;
}

// کامپوننت محافظت از صفحه لاگین (اگر کاربر قبلا لاگین کرده، به داشبورد هدایت شود)
export function PublicRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isInitializing = useAuthStore((s) => s.isInitializing);
  if (isInitializing) return null;
  return !isAuthenticated ? (
    <>{children}</>
  ) : (
    <Navigate to="/dashboard" replace />
  );
}
