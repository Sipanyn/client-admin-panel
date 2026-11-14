import { create } from "zustand";
import { api, getToken, setToken, setUnauthorizedHandler } from "@/lib/api";
import {
  fetchProfile,
  loginCustomer,
  registerCustomer,
  type Customer,
  type RegisterPayload,
  updateCustomerProfile,
  type UpdateProfilePayload,
} from "@/lib/authApi";

type AuthState = {
  user: Customer | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  init: () => Promise<void>;
  updateProfile: (payload: UpdateProfilePayload) => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isInitializing: !!getToken(),

  login: async (email, password) => {
    const res = await loginCustomer({ email, password });
    setToken(res.token);
    set({ user: res.user, isAuthenticated: true });
  },

  register: async (payload) => {
    const res = await registerCustomer(payload);
    setToken(res.token);
    set({ user: res.user, isAuthenticated: true });
  },

  logout: async () => {
    try {
      await api.post("/customer/logout");
    } catch {
      // Local session must end, even if request fails
    }
    setToken(null);
    set({ user: null, isAuthenticated: false });
  },

  updateProfile: async (payload) => {
    const res = await updateCustomerProfile(payload);
    set({ user: res.user });
  },

  // Runs once at app start
  init: async () => {
    if (!getToken()) {
      set({ isInitializing: false });
      return;
    }
    try {
      const res = await fetchProfile();
      set({ user: res.user, isAuthenticated: true });
    } catch {
      // 401: handled by unauthorized handler
      // netwrok error: token is kept, reload can retry
    } finally {
      set({ isInitializing: false });
    }
  },
}));

// If API rejects token, end session
setUnauthorizedHandler(() => {
  setToken(null);
  useAuthStore.setState({ user: null, isAuthenticated: false });
});
