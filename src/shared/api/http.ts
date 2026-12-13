/**
 * HTTP-клиент для внешних источников.
 *
 * - dev/preview: встроенный прокси `/api/fetch` (см. vite.config.ts) — обходит
 *   CORS и декодирует нестандартные кодировки (koi8-r и др.) на сервере.
 * - production (GitHub Pages): браузер ходит через внешний CORS-прокси из
 *   `VITE_CORS_PROXY` (шаблон с `{url}`), а кодировку декодирует сам через
 *   TextDecoder — так же поддерживается koi8-r.
 */

const DEV_PROXY_ENDPOINT = "/api/fetch";
const REQUEST_TIMEOUT_MS = 8_000;

export class FetchError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FetchError";
  }
}

function proxyEndpoint(url: string): string {
  const template = (import.meta.env.VITE_CORS_PROXY as string | undefined)?.trim();
  if (!template) {
    throw new FetchError("Не настроен CORS-прокси (VITE_CORS_PROXY)");
  }
  return template.replace("{url}", encodeURIComponent(url));
}

export async function fetchText(
  url: string,
  encoding = "utf-8",
  timeoutMs = REQUEST_TIMEOUT_MS,
): Promise<string> {
  const signal = AbortSignal.timeout(timeoutMs);
  const response = import.meta.env.DEV
    ? await fetch(`${DEV_PROXY_ENDPOINT}?${new URLSearchParams({ url, encoding }).toString()}`, {
        signal,
      })
    : await fetch(proxyEndpoint(url), { signal });

  if (!response.ok) {
    throw new FetchError(`Источник недоступен (HTTP ${response.status})`);
  }

  // В dev прокси уже отдаёт UTF-8, в production декодируем байты на клиенте.
  if (import.meta.env.DEV) {
    return response.text();
  }

  let decoder: TextDecoder;
  try {
    decoder = new TextDecoder(encoding);
  } catch {
    throw new FetchError(`Неподдерживаемая кодировка: ${encoding}`);
  }

  return decoder.decode(await response.arrayBuffer());
}
