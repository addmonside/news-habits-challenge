import type { IncomingMessage, ServerResponse } from "node:http";
import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vitest/config";

/**
 * Прокси для внешних RSS/HTML: клиент шлёт `/api/fetch?url=...&encoding=...`,
 * сервер (dev/preview) забирает контент, декодирует (напр. koi8-r) и отдаёт
 * как UTF-8. Обходит CORS и нестандартные кодировки.
 */
function fetchProxy(): Plugin {
  const handle = (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    if (url.pathname !== "/api/fetch") {
      next();
      return;
    }

    const target = url.searchParams.get("url");
    if (!target || !/^https?:\/\//.test(target)) {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ error: "bad url" }));
      return;
    }

    const encoding = url.searchParams.get("encoding") ?? "utf-8";
    void (async () => {
      try {
        const upstream = await fetch(target, {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
          },
          signal: AbortSignal.timeout(15000),
        });
        if (!upstream.ok) {
          res.statusCode = 502;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify({ error: `upstream status ${upstream.status}` }));
          return;
        }
        const buffer = await upstream.arrayBuffer();
        const text = new TextDecoder(encoding).decode(buffer);
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");
        res.end(text);
      } catch {
        res.statusCode = 502;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ error: "fetch failed" }));
      }
    })();
  };

  return {
    name: "fetch-proxy",
    configureServer(server) {
      server.middlewares.use(handle);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handle);
    },
  };
}

export default defineConfig({
  // Для GitHub Pages сборка идёт в подпапку: VITE_BASE=/news-habits-challenge/
  base: process.env.VITE_BASE || "/",
  plugins: [react(), tailwindcss(), fetchProxy()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 3000,
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
});
