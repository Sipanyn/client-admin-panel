const BASE_URL = import.meta.env.VITE_API_URL as string | undefined;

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

const TOKEN_KEY = "staff_token";
export const getStaffToken = () => sessionStorage.getItem(TOKEN_KEY);
export const setStaffToken = (token: string | null) =>
  token
    ? sessionStorage.setItem(TOKEN_KEY, token)
    : sessionStorage.removeItem(TOKEN_KEY);

let unauthorizedHandler: (() => void) | null = null;
export const setStaffUnauthorizedHandler = (fn: () => void) => {
  unauthorizedHandler = fn;
};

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
  const isForm = body instanceof FormData;

  if (!BASE_URL)
    throw new Error("VITE_API_URL is not set. Add it to your .env file.");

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
  if (body !== undefined && !isForm)
    headers["Content-Type"] = "application/json";
  const token = getStaffToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, {
    method,
    headers,
    body:
      body === undefined
        ? undefined
        : isForm
          ? (body as FormData)
          : JSON.stringify(body),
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

export const staffApi = {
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
