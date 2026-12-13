/**
 * Build-time конфигурация из Vite env (`VITE_*`). Источники новостей и
 * гороскопа задаются в `.env` (см. `.env.example`) и валидируются Zod.
 *
 * Внимание: значения `VITE_*` попадают в бандл — секретов здесь быть не должно.
 */
import { z } from "zod";

const newsSourceSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  url: z.url(),
  encoding: z.string().min(1).optional(),
});

export type NewsSource = z.infer<typeof newsSourceSchema>;

const newsSourcesSchema = z
  .array(newsSourceSchema)
  .min(1)
  .refine((sources) => new Set(sources.map((source) => source.id)).size === sources.length, {
    message: "id источников должны быть уникальными",
  });

const horoscopeSourceSchema = z.object({
  rssUrl: z.url(),
  archiveUrl: z.url(),
  encoding: z.string().min(1).default("koi8-r"),
});

export interface HoroscopeSource {
  rssUrl: string;
  archiveUrl: string;
  encoding: string;
}

function readEnv(key: string): string {
  const value = (import.meta.env as Record<string, unknown>)[key];
  return typeof value === "string" ? value.trim() : "";
}

function reportInvalid(name: string, issues: z.ZodError["issues"]): void {
  const details = issues
    .map((issue) => `${issue.path.join(".") || "(root)"}: ${issue.message}`)
    .join("; ");
  console.error(`[env] ${name} невалиден — ${details}`);
}

/** Разбирает JSON-массив RSS-источников из `VITE_NEWS_SOURCES`. */
export function parseNewsSources(raw: string): NewsSource[] {
  const value = raw.trim();
  if (!value) {
    console.error("[env] VITE_NEWS_SOURCES не задан — новости будут недоступны.");
    return [];
  }

  let json: unknown;
  try {
    json = JSON.parse(value);
  } catch (error) {
    console.error(`[env] VITE_NEWS_SOURCES — некорректный JSON: ${String(error)}`);
    return [];
  }

  const parsed = newsSourcesSchema.safeParse(json);
  if (!parsed.success) {
    reportInvalid("VITE_NEWS_SOURCES", parsed.error.issues);
    return [];
  }

  return parsed.data;
}

/**
 * Разбирает шаблоны URL гороскопа: `{latin}` — латинское имя знака,
 * `{year}` — год архива.
 */
export function parseHoroscopeSource(
  rawRssUrl: string,
  rawArchiveUrl: string,
  rawEncoding = "koi8-r",
): HoroscopeSource | null {
  const rssUrl = rawRssUrl.trim();
  const archiveUrl = rawArchiveUrl.trim();
  const encoding = rawEncoding.trim() || "koi8-r";

  // Внешний источник опционален: без него приложение использует локальный гороскоп.
  if (!rssUrl && !archiveUrl) return null;
  if (!rssUrl || !archiveUrl) {
    console.error(
      "[env] VITE_HOROSCOPE_RSS_URL / VITE_HOROSCOPE_ARCHIVE_URL должны быть заданы вместе.",
    );
    return null;
  }

  const parsed = horoscopeSourceSchema.safeParse({ rssUrl, archiveUrl, encoding });
  if (!parsed.success) {
    reportInvalid("VITE_HOROSCOPE_*", parsed.error.issues);
    return null;
  }

  if (!rssUrl.includes("{latin}") || !archiveUrl.includes("{latin}")) {
    console.error("[env] VITE_HOROSCOPE_*: в шаблонах URL должен быть плейсхолдер {latin}.");
    return null;
  }

  return parsed.data;
}

export function horoscopeRssUrl(source: HoroscopeSource, latin: string): string {
  return source.rssUrl.replaceAll("{latin}", latin);
}

export function horoscopeArchiveUrl(source: HoroscopeSource, latin: string, year: number): string {
  return source.archiveUrl.replaceAll("{latin}", latin).replaceAll("{year}", String(year));
}

export function resolveNewsSources(raw = readEnv("VITE_NEWS_SOURCES")): NewsSource[] {
  return parseNewsSources(raw);
}

export function resolveHoroscopeSource(
  rawRssUrl = readEnv("VITE_HOROSCOPE_RSS_URL"),
  rawArchiveUrl = readEnv("VITE_HOROSCOPE_ARCHIVE_URL"),
  rawEncoding = readEnv("VITE_HOROSCOPE_ENCODING"),
): HoroscopeSource | null {
  return parseHoroscopeSource(rawRssUrl, rawArchiveUrl, rawEncoding);
}
