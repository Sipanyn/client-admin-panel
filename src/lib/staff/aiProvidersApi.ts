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
  config: { account_id?: string; gateway_name?: string };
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
  config?: { account_id?: string; gateway_name?: string };
};

// PHP sends an empty config as [] and booleans can arrive as 0/1.
const normalize = (p: AiProvider): AiProvider => ({
  ...p,
  is_paid: Boolean(p.is_paid),
  is_active: Boolean(p.is_active),
  is_default: Boolean(p.is_default),
  has_api_key: Boolean(p.has_api_key),
  config: Array.isArray(p.config) || !p.config ? {} : p.config,
});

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
