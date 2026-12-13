import { describe, expect, it } from "vitest";
import {
  horoscopeArchiveUrl,
  horoscopeRssUrl,
  parseHoroscopeSource,
  parseNewsSources,
} from "./env";

const VALID_SOURCES = `[
  {"id":"habr","label":"Хабр","url":"https://habr.com/ru/rss/articles/all/?fl=ru"},
  {"id":"tass","label":"ТАСС","url":"https://tass.ru/rss/v2.xml","encoding":"koi8-r"}
]`;

describe("parseNewsSources", () => {
  it("разбирает JSON-массив источников", () => {
    expect(parseNewsSources(VALID_SOURCES)).toEqual([
      { id: "habr", label: "Хабр", url: "https://habr.com/ru/rss/articles/all/?fl=ru" },
      { id: "tass", label: "ТАСС", url: "https://tass.ru/rss/v2.xml", encoding: "koi8-r" },
    ]);
  });

  it("возвращает пустой список для пустого значения", () => {
    expect(parseNewsSources("   ")).toEqual([]);
  });

  it("возвращает пустой список для битого JSON", () => {
    expect(parseNewsSources("[{oops")).toEqual([]);
  });

  it("отбрасывает источники с невалидным URL", () => {
    expect(parseNewsSources(`[{"id":"x","label":"X","url":"not-a-url"}]`)).toEqual([]);
  });

  it("требует уникальные id", () => {
    const duplicated = `[
      {"id":"same","label":"A","url":"https://example.com/a.xml"},
      {"id":"same","label":"B","url":"https://example.com/b.xml"}
    ]`;
    expect(parseNewsSources(duplicated)).toEqual([]);
  });
});

describe("parseHoroscopeSource", () => {
  it("разбирает шаблоны URL и кодировку", () => {
    expect(
      parseHoroscopeSource(
        "https://subscribe.ru/archive/rest.hscope.hl{latin}/index.rss",
        "https://subscribe.ru/archive/rest.hscope.hl{latin}/{year}.html",
        "koi8-r",
      ),
    ).toEqual({
      rssUrl: "https://subscribe.ru/archive/rest.hscope.hl{latin}/index.rss",
      archiveUrl: "https://subscribe.ru/archive/rest.hscope.hl{latin}/{year}.html",
      encoding: "koi8-r",
    });
  });

  it("подставляет знак и год в шаблоны", () => {
    const source = parseHoroscopeSource(
      "https://subscribe.ru/archive/rest.hscope.hl{latin}/index.rss",
      "https://subscribe.ru/archive/rest.hscope.hl{latin}/{year}.html",
    );
    if (!source) throw new Error("ожидался источник");

    expect(horoscopeRssUrl(source, "leo")).toBe(
      "https://subscribe.ru/archive/rest.hscope.hlleo/index.rss",
    );
    expect(horoscopeArchiveUrl(source, "leo", 2026)).toBe(
      "https://subscribe.ru/archive/rest.hscope.hlleo/2026.html",
    );
  });

  it("возвращает null без обязательных переменных", () => {
    expect(parseHoroscopeSource("", "")).toBeNull();
  });

  it("требует плейсхолдер {latin}", () => {
    expect(
      parseHoroscopeSource("https://example.com/rss.xml", "https://example.com/{year}.html"),
    ).toBeNull();
  });
});
