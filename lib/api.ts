const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

function readXsrfToken(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : undefined;
}

export async function ensureSanctumCsrf(): Promise<void> {
  await fetch(`${API_URL}/sanctum/csrf-cookie`, {
    credentials: "include",
    mode: "cors",
  });
}

export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const method = (init.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    await ensureSanctumCsrf();
  }

  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  headers.set("X-Requested-With", "XMLHttpRequest");

  if (method !== "GET" && method !== "HEAD") {
    const xsrf = readXsrfToken();
    if (xsrf) {
      headers.set("X-XSRF-TOKEN", xsrf);
    }
  }

  const url = path.startsWith("http") ? path : `${API_URL}/api${path}`;

  return fetch(url, {
    ...init,
    credentials: "include",
    headers,
    mode: "cors",
  });
}

export async function apiJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await apiFetch(path, init);
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const message =
      data?.message ??
      (typeof data === "object" && data?.errors
        ? JSON.stringify(data.errors)
        : res.statusText);
    throw new Error(message || `HTTP ${res.status}`);
  }
  return data as T;
}

export { API_URL };
