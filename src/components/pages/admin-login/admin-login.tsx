import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import LanguageSwitch from "@/base/language-switch/language-switch";
import Logo from "@/base/logo/Logo";
import { ApiError } from "@/lib/staff/client";
import { useStaffAuthStore } from "@/stores/staffAuthStore";

const fieldClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-wood focus:ring-2 focus:ring-wood/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100";

export default function AdminLogin() {
  const { t, i18n } = useTranslation("admin");
  const align = i18n.language === "fa" ? "text-right" : "text-left";
  const navigate = useNavigate();
  const login = useStaffAuthStore((s) => s.login);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const schema = useMemo(
    () =>
      z.object({
        email: z
          .string()
          .min(1, t("login.enterEmail"))
          .email(t("login.invalidEmail")),
        password: z.string().min(1, t("login.enterPassword")),
      }),
    [t],
  );
  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setServerError("");
    try {
      await login(values.email, values.password);
      navigate("/admin/dashboard", { replace: true });
    } catch (error) {
      if (error instanceof ApiError && error.status === 422 && error.errors) {
        if (error.errors.email)
          setError("email", { message: error.errors.email[0] });
        if (error.errors.password)
          setError("password", { message: error.errors.password[0] });
      } else if (error instanceof ApiError && error.status === 401) {
        setServerError(t("login.invalidCredentials"));
      } else if (error instanceof ApiError && error.status === 403) {
        setServerError(t("login.noAccessAccount"));
      } else if (error instanceof ApiError && error.status === 429) {
        setServerError(t("login.tooManyAttempts"));
      } else {
        setServerError(t("login.genericError"));
      }
    }
  };

  return (
    <main className="relative grid min-h-dvh place-items-center bg-gray-50 p-4 dark:bg-neutral-800">
      <LanguageSwitch className="absolute inset-e-4 top-4" />

      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>

        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-800 dark:bg-neutral-900">
          <h1 className="text-xl font-medium text-gray-900 dark:text-neutral-100">
            {t("login.title")}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-neutral-400">
            {t("login.subtitle")}
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-6 flex flex-col gap-4"
          >
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-sm text-gray-700 dark:text-neutral-300"
              >
                {t("login.email")}
              </label>
              <input
                id="admin-email"
                type="email"
                dir="ltr"
                autoComplete="username"
                placeholder={t("login.emailPlaceholder")}
                aria-invalid={errors.email ? true : undefined}
                {...register("email")}
                className={`${fieldClass} ${align}`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-sm text-gray-700 dark:text-neutral-300"
              >
                {t("login.password")}
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  dir="ltr"
                  autoComplete="current-password"
                  aria-invalid={errors.password ? true : undefined}
                  {...register("password")}
                  className={`${fieldClass} px-11 ${align}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={
                    showPassword
                      ? t("login.hidePassword")
                      : t("login.showPassword")
                  }
                  className="absolute inset-e-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-wood"
                >
                  <i
                    className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
                  />
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.password.message}
                </p>
              )}
            </div>

            {serverError && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400"
              >
                {serverError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 min-h-12 w-full cursor-pointer rounded-xl bg-linear-to-r from-wood to-wood-dark text-sm font-medium text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? t("login.submitting") : t("login.submit")}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
