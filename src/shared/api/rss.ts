/**
 * Разбор RSS/Atom в браузере через DOMParser.
 */

export interface ParsedEntry {
  title: string;
  link: string;
  pubDate: string | null;
  description: string;
}

function textOf(node: Element | null): string {
  return node?.textContent?.trim() ?? "";
}

function firstLink(item: Element): string {
  const links = Array.from(item.querySelectorAll("link"));
  if (links.length === 0) return "";
  const alternate = links.find(
    (l) => !l.getAttribute("rel") || l.getAttribute("rel") === "alternate",
  );
  return (alternate ?? links[0]).getAttribute("href") ?? alternate?.textContent?.trim() ?? "";
}

export function parseFeed(xml: string): ParsedEntry[] {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  if (doc.querySelector("parsererror")) {
    throw new Error("Не удалось разобрать RSS");
  }

  // RSS 2.0
  const rssItems = Array.from(doc.querySelectorAll("channel > item"));
  if (rssItems.length > 0) {
    return rssItems.map((item) => ({
      title: textOf(item.querySelector("title")),
      link: firstLink(item),
      pubDate: textOf(item.querySelector("pubDate")) || textOf(item.querySelector("date")) || null,
      description:
        textOf(item.querySelector("description")) ||
        textOf(item.querySelector("content\\:encoded")) ||
        textOf(item.querySelector("encoded")),
    }));
  }

  // Atom
  const atomEntries = Array.from(doc.querySelectorAll("feed > entry"));
  return atomEntries.map((entry) => ({
    title: textOf(entry.querySelector("title")),
    link: firstLink(entry),
    pubDate:
      textOf(entry.querySelector("published")) || textOf(entry.querySelector("updated")) || null,
    description: textOf(entry.querySelector("summary")) || textOf(entry.querySelector("content")),
  }));
}
