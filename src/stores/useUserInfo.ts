import { create } from "zustand";
import toast from "react-hot-toast";
import { ApiError } from "@/lib/api";
import type { Customer } from "@/lib/authApi";
import { useAuthStore } from "./authStore";

const DEFAULT_AVATAR = "/images/user.png";

type UserInfoState = {
  name: string;
  phone: string;
  avatar: string;
  editing: boolean;
  isSaving: boolean;
  nameError: string;
  phoneError: string;

  setName: (name: string) => void;
  setPhone: (phone: string) => void;
  setEditing: (editing: boolean) => void;

  handleImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSave: (t: (key: string) => string) => Promise<boolean>;
};

export const useUserInfo = create<UserInfoState>((set, get) => ({
  name: "",
  phone: "",
  avatar: DEFAULT_AVATAR,
  editing: false,
  isSaving: false,

  nameError: "",
  phoneError: "",

  setName: (name) =>
    set({
      name,
      nameError: "",
    }),

  setPhone: (phone) => {
    // Allow only digits, spaces, and +
    const allowed = /^[\d+\s]*$/;
    if (!allowed.test(phone)) return; // ignore invalid characters

    set({
      phone,
      phoneError: "",
    });
  },

  setEditing: (editing) => set({ editing }),

  handleImageChange: (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    set({
      avatar: imageUrl,
    });
  },

  handleSave: async (t) => {
    const { name, phone } = get();
    let valid = true;

    // --- Name validation ---
    if (!name.trim()) {
      set({ nameError: t("nameRequired") });
      valid = false;
    } else {
      set({ nameError: "" });
    }

    // --- Phone validation ---
    const cleaned = phone.replace(/\s/g, ""); // remove mask spaces
    const digitsOnly = cleaned.replace(/[^\d+]/g, ""); // keep digits and optional +

    if (!cleaned) {
      set({ phoneError: t("phoneRequired") });
      valid = false;
    } else if (!/^[+]?\d{8,15}$/.test(digitsOnly)) {
      // must be all digits, optionally starting with +
      set({ phoneError: t("invalidPhone") });
      valid = false;
    } else {
      set({ phoneError: "" });
    }

    if (!valid) return false;

    set({ isSaving: true });
    try {
      await useAuthStore
        .getState()
        .updateProfile({ name: name.trim(), phone: digitsOnly });
      set({ editing: false });
      toast.success(t("profileSaved"));
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.errors) {
        const serverName = error.errors.name?.[0];
        const serverPhone = error.errors.phone?.[0];
        set({ nameError: serverName ?? "", phoneError: serverPhone ?? "" });
        if (!serverName && !serverPhone) toast.error(error.message);
      } else {
        toast.error(error instanceof Error ? error.message : t("saveFailed"));
      }
      return false;
    } finally {
      set({ isSaving: false });
    }
  },
}));

function syncFromUser(user: Customer | null) {
  useUserInfo.setState((state) => ({
    name: user?.name ?? "",
    phone: user?.phone ?? "",
    avatar: user ? user.profile_image || state.avatar : DEFAULT_AVATAR,
  }));
}

syncFromUser(useAuthStore.getState().user);

useAuthStore.subscribe((state, previous) => {
  if (state.user !== previous.user) syncFromUser(state.user);
});
