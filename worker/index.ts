/**
 * CORS-прокси для статического деплоя (GitHub Pages).
 *
 * Повторяет поведение dev-прокси из `vite.config.ts`: забирает внешний
 * RSS/HTML по `?url=...`, добавляет CORS-заголовки и отдаёт байты как есть —
 * кодировку (koi8-r и др.) декодирует клиент.
 *
 * Деплой: `bunx wrangler deploy` (см. README, раздел «Деплой»).
 */

const DEFAULT_ALLOWED_HOSTS = [
  "habr.com",
  "nplus1.ru",
  "www.kommersant.ru",
  "www.interfax.ru",
  "tass.ru",
  "subscribe.ru",
];

const REQUEST_TIMEOUT_MS = 15_000;
const CACHE_SECONDS = 300;

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

const USER_AGENT =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

interface Env {
  /** Дополнительные хосты через запятую (через `wrangler.toml` → [vars]). */
  ALLOWED_HOSTS?: string;
}

function jsonError(message: string, status: number): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json; charset=utf-8" },
  });
}

function allowedHosts(env: Env): string[] {
  const extra = (env.ALLOWED_HOSTS ?? "")
    .split(",")
    .map((host) => host.trim())
    .filter(Boolean);
  return [...DEFAULT_ALLOWED_HOSTS, ...extra];
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== "GET") {
      return jsonError("method not allowed", 405);
    }

    const target = new URL(request.url).searchParams.get("url");
    if (!target) {
      return jsonError("url is required", 400);
    }

    let upstreamUrl: URL;
    try {
      upstreamUrl = new URL(target);
    } catch {
      return jsonError("bad url", 400);
    }

    if (upstreamUrl.protocol !== "http:" && upstreamUrl.protocol !== "https:") {
      return jsonError("bad url", 400);
    }
    if (!allowedHosts(env).includes(upstreamUrl.hostname)) {
      return jsonError(`host not allowed: ${upstreamUrl.hostname}`, 403);
    }

    try {
      const upstream = await fetch(upstreamUrl, {
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "application/rss+xml, application/xml, text/html;q=0.9, */*;q=0.8",
        },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      const body = await upstream.arrayBuffer();
      return new Response(body, {
        status: upstream.status,
        headers: {
          ...CORS_HEADERS,
          "Content-Type": upstream.headers.get("content-type") ?? "application/octet-stream",
          "Cache-Control": `public, max-age=${CACHE_SECONDS}`,
        },
      });
    } catch {
      return jsonError("fetch failed", 502);
    }
  },
};
