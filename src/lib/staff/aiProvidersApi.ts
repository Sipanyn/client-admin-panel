import { staffApi } from "./client";

export const AI_DRIVERS = [
  "openai",
  "cloudflare",
  "gemini",
  "anthropic",
  "deepseek",
  "grok",
  "mistral",
  "ollama",
  "openrouter",
] as const;
export type AiDriver = (typeof AI_DRIVERS)[number];

export type AiProvider = {
  id: number;
  name: string;
  driver: AiDriver;
  model: string | null;
  base_url: string | null;
  origin: string | null;
  is_paid: boolean;
  is_active: boolean;
  is_default: boolean;
  has_api_key: boolean;
  config: AiConfig;
};

export type AiProviderInput = {
  name: string;
  driver: AiDriver;
  model?: string;
  base_url?: string;
  origin?: string;
  api_key?: string;
  is_paid: boolean;
  is_active: boolean;
  config?: AiConfig;
};

export type AiConfig = Record<string, unknown>;

// PHP sends an empty config as []
const normalize = (p: AiProvider): AiProvider => {
  const config = !p.config || Array.isArray(p.config) ? {} : p.config;
  return {
    ...p,
    config,
    model: typeof config.text_model === "string" ? config.text_model : null,
  };
};

export const listProviders = async (signal?: AbortSignal) =>
  (await staffApi.get<AiProvider[]>("/admin/ai/providers", { signal })).map(
    normalize,
  );

export const createProvider = async (input: AiProviderInput) =>
  normalize(await staffApi.post<AiProvider>("/admin/ai/providers", input));

export const updateProvider = async (id: number, input: AiProviderInput) =>
  normalize(await staffApi.put<AiProvider>(`/admin/ai/providers/${id}`, input));

export const deleteProvider = (id: number) =>
  staffApi.delete(`/admin/ai/providers/${id}`);

export const setDefaultProvider = (id: number) =>
  staffApi.post(`/admin/ai/providers/${id}/default`);

export const testProvider = (id: number) =>
  staffApi.post<{ text?: string }>(`/admin/ai/providers/${id}/test`);
