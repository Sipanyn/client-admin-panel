import { create } from "zustand";
import {
  ApiError,
  TOKEN_KEY,
  getStaffToken,
  setStaffToken,
  setStaffUnauthorizedHandler,
} from "@/lib/staff/client";
import {
  fetchStaffProfile,
  isStaffRole,
  loginStaff,
  logoutStaff,
  type StaffUser,
} from "@/lib/staff/auth";

type State = {
  user: StaffUser | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  init: () => Promise<void>;
};

export const useStaffAuthStore = create<State>((set) => ({
  user: null,
  isAuthenticated: false,
  isInitializing: !!getStaffToken(),

  login: async (email, password) => {
    const res = await loginStaff({ email, password });
    setStaffToken(res.token);

    if (!isStaffRole(res.user.role)) {
      try {
        await logoutStaff(); // give the token back
      } catch {
        // dropped locally below anyway
      }
      setStaffToken(null);
      throw new ApiError("no_access", 403);
    }

    set({ user: res.user, isAuthenticated: true });
  },

  logout: async () => {
    try {
      await logoutStaff();
    } catch {
      // The local session must end even if the request fails
    }
    setStaffToken(null);
    set({ user: null, isAuthenticated: false });
  },

  // Runs once at app start
  init: async () => {
    if (!getStaffToken()) {
      set({ isInitializing: false });
      return;
    }
    try {
      const res = await fetchStaffProfile();
      if (isStaffRole(res.user.role)) {
        set({ user: res.user, isAuthenticated: true });
      } else {
        setStaffToken(null);
      }
    } catch {
      // 401: handled by the unauthorized handler below
      // network error: the token stays, a reload can retry
    } finally {
      set({ isInitializing: false });
    }
  },
}));

// If the API rejects the token, or the 12-hour limit passes, end the session
setStaffUnauthorizedHandler(() => {
  setStaffToken(null);
  useStaffAuthStore.setState({ user: null, isAuthenticated: false });
});

// Keep several tabs in step
window.addEventListener("storage", (event) => {
  if (event.key !== TOKEN_KEY) return;
  if (event.newValue === null) {
    useStaffAuthStore.setState({ user: null, isAuthenticated: false });
  } else if (!useStaffAuthStore.getState().isAuthenticated) {
    void useStaffAuthStore.getState().init();
  }
});
