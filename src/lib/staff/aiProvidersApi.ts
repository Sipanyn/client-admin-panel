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

export const CLOUDFLARE_KEYS = [
  "account_id",
  "gateway_id",
  "text_model",
  "vision_model",
  "image_model",
  "background_removal_model",
] as const;
type CloudflareKey = (typeof CLOUDFLARE_KEYS)[number];
export type AiConfig = Partial<Record<CloudflareKey, string>>;

type ServerProvider = AiProvider &
  Partial<Record<CloudflareKey, string | null>> & {
    api_token_configured?: boolean;
  };

// Server -> form
const normalize = (p: ServerProvider): AiProvider => {
  const cf = p.driver === "cloudflare";
  return {
    id: p.id,
    name: p.name,
    driver: p.driver,
    model: (cf ? p.text_model : p.model) ?? null,
    base_url: p.base_url ?? null,
    origin: p.origin ?? null,
    is_paid: Boolean(p.is_paid),
    is_active: Boolean(p.is_active),
    is_default: Boolean(p.is_default),
    has_api_key: Boolean(cf ? p.api_token_configured : p.has_api_key),
    config: cf
      ? Object.fromEntries(CLOUDFLARE_KEYS.map((k) => [k, p[k] ?? ""]))
      : {},
  };
};

// Form -> server
const toPayload = ({ config, api_key, ...rest }: AiProviderInput) =>
  rest.driver === "cloudflare"
    ? {
        ...rest,
        ...config,
        gateway_id: config?.gateway_id || "default",
        ...(api_key && { api_token: api_key }),
      }
    : { ...rest, api_key };

export const listProviders = async (signal?: AbortSignal) =>
  (await staffApi.get<ServerProvider[]>("/admin/ai/providers", { signal })).map(
    normalize,
  );

export const createProvider = async (input: AiProviderInput) =>
  normalize(
    await staffApi.post<ServerProvider>(
      "/admin/ai/providers",
      toPayload(input),
    ),
  );

export const updateProvider = async (id: number, input: AiProviderInput) =>
  normalize(
    await staffApi.put<ServerProvider>(
      `/admin/ai/providers/${id}`,
      toPayload(input),
    ),
  );

export const deleteProvider = (id: number) =>
  staffApi.delete(`/admin/ai/providers/${id}`);

export const setDefaultProvider = (id: number) =>
  staffApi.post(`/admin/ai/providers/${id}/default`);

export const testProvider = (id: number) =>
  staffApi.post<{ text?: string }>(`/admin/ai/providers/${id}/test`);
