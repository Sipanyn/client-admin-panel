// src/pages/admin-profile/AdminProfile.tsx

import React from "react";
import { useTranslation } from "react-i18next";
import { useAdminProfileStore } from "@/stores/useAdminProfileStore";

import {
  ShieldCheck,
  Lock,
  Bell,
  MonitorSmartphone,
  Edit3,
  Mail,
  Phone,
  MapPin,
  Save,
  ChevronDown,
  Upload,
  Trash2,
} from "lucide-react";

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80";

const AdminProfile: React.FC = () => {
  const { i18n } = useTranslation();
  const isFa = i18n.language === "fa";

  const user = useAdminProfileStore((state) => state.user);
  const updateUser = useAdminProfileStore((state) => state.updateUser);

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const avatarMenuRef = React.useRef<HTMLDivElement>(null);

  // Editable fields
  const [name, setName] = React.useState(user.name);
  const [role, setRole] = React.useState(user.role);
  const [email, setEmail] = React.useState("admin@example.com");
  const [phone, setPhone] = React.useState("+98 914 000 0000");
  const [location, setLocation] = React.useState("Urmia, Iran");

  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  const [notifyEmail, setNotifyEmail] = React.useState(true);
  const [notifySms, setNotifySms] = React.useState(false);
  const [notifyInApp, setNotifyInApp] = React.useState(true);

  const [prefDarkMode, setPrefDarkMode] = React.useState(false);

  const [prefLanguage, setPrefLanguage] = React.useState<"en" | "fa">(
    isFa ? "fa" : "en",
  );

  const [saving, setSaving] = React.useState(false);

  const [openSection, setOpenSection] = React.useState<
    "info" | "security" | "notifications" | "preferences" | null
  >(null);

  const [avatarMenuOpen, setAvatarMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (avatarMenuRef.current && !avatarMenuRef.current.contains(target)) {
        setAvatarMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSection = (
    section: "info" | "security" | "notifications" | "preferences",
  ) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  // Detect if there are any changes in the form
  const hasChanges = React.useMemo(() => {
    return (
      name !== user.name ||
      role !== user.role ||
      email !== "admin@example.com" ||
      phone !== "+98 914 000 0000" ||
      location !== "Urmia, Iran" ||
      currentPassword !== "" ||
      newPassword !== "" ||
      confirmPassword !== "" ||
      notifyEmail !== true ||
      notifySms !== false ||
      notifyInApp !== true ||
      prefDarkMode !== false ||
      prefLanguage !== (isFa ? "fa" : "en")
    );
  }, [
    name,
    role,
    email,
    phone,
    location,
    currentPassword,
    newPassword,
    confirmPassword,
    notifyEmail,
    notifySms,
    notifyInApp,
    prefDarkMode,
    prefLanguage,
    user.name,
    user.role,
    isFa,
  ]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();

    // don't bother if nothing changed or already saving
    if (!hasChanges || saving) return;

    setSaving(true);

    setTimeout(() => {
      updateUser({
        name,
        role,
      });

      if (prefLanguage !== (isFa ? "fa" : "en")) {
        i18n.changeLanguage(prefLanguage);
      }

      setSaving(false);
    }, 600);
  };

  const handleAvatarUploadClick = () => {
    fileInputRef.current?.click();
    setAvatarMenuOpen(false);
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    updateUser({ avatar: previewUrl });
    setAvatarMenuOpen(false);

    // allow re-selecting same file later
    e.target.value = "";
  };

  const handleRemoveAvatar = () => {
    updateUser({ avatar: DEFAULT_AVATAR });
    setAvatarMenuOpen(false);
  };

  const dir = isFa ? "rtl" : "ltr";

  return (
    <div dir={dir} className="flex h-full flex-col gap-6 text-slate-800">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleAvatarFileChange}
        className="hidden"
      />

      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Admin Profile
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your account settings and personal preferences.
          </p>
        </div>

        <div className="hidden text-xs text-slate-500 sm:block">
          <div className="flex items-center gap-1">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
            <span>Account active</span>
          </div>

          <div className="mt-1">
            Last login:{" "}
            <span className="font-medium text-slate-700">2 hours ago</span>
          </div>
        </div>
      </header>

      {/* Main grid */}
      <div className="grid gap-6 lg:grid-cols-[320px,1fr] xl:grid-cols-[360px,1fr]">
        {/* LEFT COLUMN */}
        <aside className="flex flex-col gap-4">
          {/* Profile card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div ref={avatarMenuRef} className="relative h-24 w-24">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-24 w-24 rounded-full object-cover ring-4 ring-slate-100"
                />

                <button
                  type="button"
                  onClick={() => setAvatarMenuOpen((prev) => !prev)}
                  className="absolute bottom-0 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:bg-amber-50 hover:text-amber-600"
                  style={{
                    [isFa ? "left" : "right"]: "-4px",
                  }}
                >
                  <Edit3 className="h-4 w-4" />
                </button>

                {avatarMenuOpen && (
                  <div
                    className={[
                      "absolute top-full z-20 mt-2 w-40 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg",
                      isFa ? "left-0" : "right-0",
                    ].join(" ")}
                  >
                    <button
                      type="button"
                      onClick={handleAvatarUploadClick}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50"
                    >
                      <Upload className="h-4 w-4 text-slate-500" />
                      Upload image
                    </button>

                    <button
                      type="button"
                      onClick={handleRemoveAvatar}
                      disabled={user.avatar === DEFAULT_AVATAR}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove image
                    </button>
                  </div>
                )}
              </div>

              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                {user.name}
              </h2>

              <div className="mt-1 inline-flex items-center rounded-full border border-amber-100 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                <ShieldCheck className="mr-1 h-3.5 w-3.5" />
                <span>{user.role}</span>
              </div>

              <div className="mt-5 w-full space-y-3 text-left text-sm">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <span className="truncate text-slate-600">{email}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-slate-400" />
                  <span className="text-slate-600">{phone}</span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  <span className="truncate text-slate-600">{location}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Quick stats */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-slate-900">
              Account activity
            </h3>

            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-slate-50 p-3">
                <dt className="text-xs text-slate-500">Sessions</dt>

                <dd className="mt-1 text-base font-semibold text-slate-900">
                  5
                </dd>
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <dt className="text-xs text-slate-500">Role level</dt>

                <dd className="mt-1 text-sm font-medium text-slate-900">
                  Super Admin
                </dd>
              </div>
            </dl>
          </section>
        </aside>

        {/* RIGHT COLUMN */}
        <main>
          <form
            className="flex flex-col gap-4"
            onSubmit={handleSaveProfile}
            autoComplete="off"
          >
            {/* PERSONAL INFO */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() => toggleSection("info")}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    Personal information
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Update your basic profile details.
                  </p>
                </div>

                <ChevronDown
                  className={[
                    "h-4 w-4 text-slate-400 transition-transform duration-200",
                    openSection === "info" ? "rotate-180" : "",
                  ].join(" ")}
                />
              </button>

              {openSection === "info" && (
                <div className="border-t border-slate-100 p-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-slate-600">
                        Full name
                      </label>

                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-slate-600">
                        Role
                      </label>

                      <input
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-slate-600">
                        Email
                      </label>

                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-slate-600">
                        Phone
                      </label>

                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    <div className="space-y-1.5 md:col-span-2">
                      <label className="block text-xs font-medium text-slate-600">
                        Location
                      </label>

                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* SECURITY */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() => toggleSection("security")}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50">
                    <Lock className="h-4 w-4 text-slate-500" />
                  </span>

                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      Security
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Change your account password.
                    </p>
                  </div>
                </div>

                <ChevronDown
                  className={[
                    "h-4 w-4 text-slate-400 transition-transform duration-200",
                    openSection === "security" ? "rotate-180" : "",
                  ].join(" ")}
                />
              </button>

              {openSection === "security" && (
                <div className="border-t border-slate-100 p-6">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-slate-600">
                        Current password
                      </label>

                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-slate-600">
                        New password
                      </label>

                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-slate-600">
                        Confirm password
                      </label>

                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* NOTIFICATIONS */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() => toggleSection("notifications")}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50">
                    <Bell className="h-4 w-4 text-slate-500" />
                  </span>

                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      Notifications
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Manage notification preferences.
                    </p>
                  </div>
                </div>

                <ChevronDown
                  className={[
                    "h-4 w-4 text-slate-400 transition-transform duration-200",
                    openSection === "notifications" ? "rotate-180" : "",
                  ].join(" ")}
                />
              </button>

              {openSection === "notifications" && (
                <div className="border-t border-slate-100 p-6">
                  <div className="space-y-4 text-sm">
                    <label className="flex items-center justify-between">
                      <span className="text-slate-700">Email updates</span>

                      <input
                        type="checkbox"
                        checked={notifyEmail}
                        onChange={(e) => setNotifyEmail(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-amber-600"
                      />
                    </label>

                    <label className="flex items-center justify-between">
                      <span className="text-slate-700">SMS alerts</span>

                      <input
                        type="checkbox"
                        checked={notifySms}
                        onChange={(e) => setNotifySms(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-amber-600"
                      />
                    </label>

                    <label className="flex items-center justify-between">
                      <span className="text-slate-700">
                        In-app notifications
                      </span>

                      <input
                        type="checkbox"
                        checked={notifyInApp}
                        onChange={(e) => setNotifyInApp(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-amber-600"
                      />
                    </label>
                  </div>
                </div>
              )}
            </section>

            {/* PREFERENCES */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <button
                type="button"
                onClick={() => toggleSection("preferences")}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50">
                    <MonitorSmartphone className="h-4 w-4 text-slate-500" />
                  </span>

                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      Preferences
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      UI and language settings.
                    </p>
                  </div>
                </div>

                <ChevronDown
                  className={[
                    "h-4 w-4 text-slate-400 transition-transform duration-200",
                    openSection === "preferences" ? "rotate-180" : "",
                  ].join(" ")}
                />
              </button>

              {openSection === "preferences" && (
                <div className="border-t border-slate-100 p-6">
                  <div className="space-y-4 text-sm">
                    <label className="flex items-center justify-between">
                      <span className="text-slate-700">Dark mode</span>

                      <input
                        type="checkbox"
                        checked={prefDarkMode}
                        onChange={(e) => setPrefDarkMode(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-amber-600"
                      />
                    </label>

                    <div className="space-y-2">
                      <span className="block text-xs font-medium text-slate-600">
                        Language
                      </span>

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setPrefLanguage("en")}
                          className={[
                            "flex-1 rounded-lg border px-3 py-2 text-xs font-medium",
                            prefLanguage === "en"
                              ? "border-amber-400 bg-amber-50 text-amber-700"
                              : "border-slate-200 bg-white text-slate-700",
                          ].join(" ")}
                        >
                          English
                        </button>

                        <button
                          type="button"
                          onClick={() => setPrefLanguage("fa")}
                          className={[
                            "flex-1 rounded-lg border px-3 py-2 text-xs font-medium",
                            prefLanguage === "fa"
                              ? "border-amber-400 bg-amber-50 text-amber-700"
                              : "border-slate-200 bg-white text-slate-700",
                          ].join(" ")}
                        >
                          فارسی
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-xs text-slate-500">
                Changes affect only your admin account.
              </p>

              <button
                type="submit"
                disabled={saving || !hasChanges}
                className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saving ? "Saving..." : "Save changes"}</span>
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default AdminProfile;
