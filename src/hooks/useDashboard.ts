import { getCustomerDashboard } from "@/lib/orderApi";
import { useAuthStore } from "@/stores/authStore";
import { useApi } from "./useApi";

export function useDashboard() {
  const userId = useAuthStore((state) => state.user?.id);
  return useApi((signal) => getCustomerDashboard(signal), [userId]);
}
