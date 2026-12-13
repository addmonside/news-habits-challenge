import { localHoroscope } from "@/services/horoscope/model/horoscopes";
import { fetchText } from "@/shared/api/http";
import { parseFeed } from "@/shared/api/rss";
import { horoscopeArchiveUrl, horoscopeRssUrl, resolveHoroscopeSource } from "@/shared/model/env";
import type { HoroscopeEntry } from "@/shared/model/types";
import { ZODIAC_SIGNS } from "@/shared/model/zodiac-signs";

/**
 * Гороскоп — развлекательный контент. Если в env задан внешний RSS
 * (VITE_HOROSCOPE_*), он используется как источник; при отсутствии или ошибке
 * показывается локальный детерминированный текст для знака и даты.
 */

const HOROSCOPE_SOURCE = resolveHoroscopeSource();
/** Внешний источник не должен задерживать появление локального гороскопа. */
const HOROSCOPE_REMOTE_TIMEOUT_MS = 4_000;

function signCode(signId: string): string {
  const sign = ZODIAC_SIGNS.find((item) => item.id === signId);
  return sign?.latin ?? signId;
}

/** Извлекает `YYYY-MM-DD` из ссылки выпуска subscribe.ru. */
function dateFromUrl(url: string): string | null {
  const match = url.match(/\/(\d{4})(\d{2})\/(\d{2})\d{6}\.html/);
  if (!match) return null;
  return `${match[1]}-${match[2]}-${match[3]}`;
}

/** Очищает текст гороскопа от служебных заголовков и подвала. */
export function cleanHoroscopeText(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&#\d+;/g, " ")
    .replace(/\s+/g, " ")
    .replace(/^\([сc]\)\s*Horo\.Ru[\s\S]*?Гороскоп\s*/i, "")
    .replace(/^\d{1,2}\s+[а-яё]+(?:\s*\/\s*\d{1,2}\s+[а-яё]+)*\s*/i, "")
    .replace(/Любовный\s+гороскоп\s+для\s+других\s+знаков\s+зодиака[\s\S]*$/i, "")
    .replace(/\.\.\.\s*$/, "")
    .trim();
}

/** Находит гороскоп в ленте RSS (последние ~10 дней). */
async function fromRss(signId: string, dateKey: string): Promise<string | null> {
  if (!HOROSCOPE_SOURCE) return null;
  const xml = await fetchText(
    horoscopeRssUrl(HOROSCOPE_SOURCE, signCode(signId)),
    HOROSCOPE_SOURCE.encoding,
    HOROSCOPE_REMOTE_TIMEOUT_MS,
  );
  const entries = parseFeed(xml);
  for (const entry of entries) {
    if (dateFromUrl(entry.link) !== dateKey) continue;
    const text = cleanHoroscopeText(entry.description);
    if (text) return text;
  }
  return null;
}

/** Догружает прошлые даты из годового архива subscribe.ru. */
async function fromArchive(signId: string, dateKey: string): Promise<string | null> {
  if (!HOROSCOPE_SOURCE) return null;
  const year = Number(dateKey.slice(0, 4));
  const html = await fetchText(
    horoscopeArchiveUrl(HOROSCOPE_SOURCE, signCode(signId), year),
    HOROSCOPE_SOURCE.encoding,
    HOROSCOPE_REMOTE_TIMEOUT_MS,
  );

  const linkPattern = /href="([^"]*\/(\d{4})(\d{2})\/(\d{2})\d{6}\.html)"/g;
  let issueUrl: string | null = null;
  let match = linkPattern.exec(html);
  while (match !== null) {
    const date = `${match[2]}-${match[3]}-${match[4]}`;
    if (date === dateKey) {
      issueUrl = match[1];
      break;
    }
    match = linkPattern.exec(html);
  }
  if (!issueUrl) return null;

  const issueHtml = await fetchText(
    issueUrl,
    HOROSCOPE_SOURCE.encoding,
    HOROSCOPE_REMOTE_TIMEOUT_MS,
  );
  const marker = issueHtml.search(/\([сc]\)\s*Horo\.Ru/i);
  if (marker === -1) return null;
  const text = cleanHoroscopeText(issueHtml.slice(marker));
  return text || null;
}

/**
 * Возвращает гороскоп на указанную дату. Внешний источник опционален:
 * при любой ошибке используется локальный развлекательный текст.
 */
export async function fetchHoroscope(signId: string, dateKey: string): Promise<HoroscopeEntry> {
  let remoteText: string | null = null;
  try {
    remoteText = (await fromRss(signId, dateKey)) ?? (await fromArchive(signId, dateKey));
  } catch {
    remoteText = null;
  }

  return {
    date: dateKey,
    signId,
    text: remoteText ?? localHoroscope(signId, dateKey),
    source: remoteText ? "remote" : "local",
  };
}
