export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080/api/v1"
).replace(/\/$/, "");

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

type CsrfResponse = { token: string };

let currentUser: { username: string; role: string } | null = null;

function emit(name: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(name));
  }
}

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;

  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${name}=`));

  if (!cookie) return null;

  return decodeURIComponent(cookie.substring(name.length + 1));
}

async function getCsrfToken(): Promise<string> {
  const response = await fetch(
    `${API_BASE_URL}/admin/auth/csrf`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new ApiError(
      "دریافت توکن امنیتی ناموفق بود.",
      response.status,
    );
  }

  const result = (await response.json()) as CsrfResponse;
  const cookieToken = getCookie("XSRF-TOKEN");

  if (!cookieToken) {
    throw new Error("CSRF Cookie در مرورگر دریافت نشد.");
  }

  if (cookieToken !== result.token) {
    throw new Error("مقدار CSRF Cookie با پاسخ سرور مطابقت ندارد.");
  }

  return cookieToken;
}

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const method = (init.method ?? "GET").toUpperCase();
  const headers = new Headers(init.headers);

  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (
    !path.startsWith("/public/") &&
    !["GET", "HEAD", "OPTIONS"].includes(method) &&
    !path.endsWith("/auth/login")
  ) {
    const token = await getCsrfToken();
    headers.set("X-XSRF-TOKEN", token);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    method,
    headers,
    credentials: "include",
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get("content-type") ?? "";

  const payload: unknown = contentType.includes("json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const problem =
      payload && typeof payload === "object"
        ? (payload as {
            detail?: string;
            title?: string;
            code?: string;
          })
        : null;

    throw new ApiError(
      problem?.detail ||
        problem?.title ||
        (typeof payload === "string" && payload) ||
        "ارتباط با سرویس انجام نشد.",
      response.status,
      problem?.code,
    );
  }

  return payload as T;
}

export function getCurrentUser() {
  return currentUser;
}

export async function checkSession() {
  try {
    currentUser = await apiRequest<{
      username: string;
      role: string;
    }>("/admin/auth/me");

    emit("dermarin-auth-change");
    return currentUser;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      currentUser = null;
      emit("dermarin-auth-change");
      return null;
    }

    throw error;
  }
}

export async function login(username: string, password: string) {
  currentUser = await apiRequest<{
    username: string;
    role: string;
  }>("/admin/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });

  emit("dermarin-auth-change");
  emit("dermarin-admin-change");

  return currentUser;
}

export async function logout() {
  await apiRequest<void>("/admin/auth/logout", {
    method: "POST",
  });

  currentUser = null;

  emit("dermarin-auth-change");
}

export function apiErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "ارتباط با سرویس انجام نشد.";
}