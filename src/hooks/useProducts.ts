import { useTranslation } from "react-i18next";
import { api } from "@/lib/api";
import { useApi } from "./useApi";

export function useProducts() {
  const { i18n } = useTranslation();
  const lang = i18n.language.split("-")[0];

  return useApi(
    (signal) => api.get<unknown[]>("/products", { params: { lang }, signal }),
    [lang],
  );
}
