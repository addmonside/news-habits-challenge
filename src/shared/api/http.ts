/**
 * HTTP-клиент для внешних источников. Идёт через встроенный прокси
 * `/api/fetch` (см. vite.config.ts), который обходит CORS и декодирует
 * нестандартные кодировки (koi8-r и др.).
 */

const PROXY_ENDPOINT = "/api/fetch";

export class FetchError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FetchError";
  }
}

export async function fetchText(url: string, encoding = "utf-8"): Promise<string> {
  const params = new URLSearchParams({ url, encoding });
  const response = await fetch(`${PROXY_ENDPOINT}?${params.toString()}`);

  if (!response.ok) {
    throw new FetchError(`Источник недоступен (HTTP ${response.status})`);
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const body = (await response.json()) as { error?: string };
    throw new FetchError(body.error ?? "Источник недоступен");
  }

  return response.text();
}
