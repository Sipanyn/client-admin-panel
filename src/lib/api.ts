const BASE_URL = import.meta.env.VITE_API_URL as string | undefined;

// Errors
export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(
    message: string,
    status: number,
    errors?: Record<string, string[]>,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

// Token
// The API uses Sanctum bearer tokens
const TOKEN_KEY = "auth_token";
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token: string | null) =>
  token
    ? localStorage.setItem(TOKEN_KEY, token)
    : localStorage.removeItem(TOKEN_KEY);

let unauthorizedHandler: (() => void) | null = null;
export const setUnauthorizedHandler = (fn: () => void) => {
  unauthorizedHandler = fn;
};

// Core request
type Options = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  params?: Record<string, string | number | undefined>;
  body?: unknown;
  signal?: AbortSignal;
};

type ApiJson = {
  status?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
  data?: unknown;
  [key: string]: unknown;
} | null;

async function request<T>(path: string, opts: Options = {}): Promise<T> {
  const { method = "GET", params, body, signal } = opts;

  if (!BASE_URL) {
    throw new Error("VITE_API_URL is not set. Add it to your .env file.");
  }

  const url = new URL(
    BASE_URL.replace(/\/$/, "") + path,
    window.location.origin,
  );
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) url.searchParams.set(key, String(value));
    });
  }

  const headers: Record<string, string> = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
  });

  let json: ApiJson = null;
  try {
    json = await res.json();
  } catch {
    // The server returned something that isn't JSON (for example an HTML error page)
  }

  if (res.status === 401 && token) unauthorizedHandler?.();

  if (!res.ok || json?.status === false) {
    const firstError = json?.errors
      ? Object.values(json.errors)[0]?.[0]
      : undefined;
    throw new ApiError(
      json?.message ?? firstError ?? `Request failed (${res.status})`,
      res.status,
      json?.errors,
    );
  }

  return (json && "data" in json ? json.data : json) as T;
}

export const api = {
  get: <T>(path: string, opts?: Omit<Options, "method" | "body">) =>
    request<T>(path, { ...opts, method: "GET" }),
  post: <T>(
    path: string,
    body?: unknown,
    opts?: Omit<Options, "method" | "body">,
  ) => request<T>(path, { ...opts, method: "POST", body }),
  put: <T>(
    path: string,
    body?: unknown,
    opts?: Omit<Options, "method" | "body">,
  ) => request<T>(path, { ...opts, method: "PUT", body }),
  delete: <T>(path: string, opts?: Omit<Options, "method" | "body">) =>
    request<T>(path, { ...opts, method: "DELETE" }),
};
