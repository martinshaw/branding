import type { MenuItem } from "@martinshaw/header-core";

export const HOMEPAGE_URL = "https://martinshaw.github.io/";

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

export function menuFromHomepage(html: string, baseUrl = HOMEPAGE_URL): MenuItem[] {
  const menu: MenuItem[] = [];

  for (const section of html.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/g)) {
    const heading = section[2].match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/);
    if (!heading) continue;

    const headingLabel = textContent(heading[1]);
    if (!headingLabel) continue;

    const id = attribute(section[1], "id");
    const label = id === "usable" ? "Open-Source" : headingLabel;
    const href = id ? new URL(`#${id}`, baseUrl).toString() : baseUrl;
    const items = id === "work" ? [] : listingsFromSection(section[2], href, baseUrl);
    menu.push(items.length ? { label, href, items } : { label, href });
  }

  if (!menu.length) {
    throw new Error("Homepage did not contain any section listings.");
  }

  return menu;
}

export async function fetchHomepageMenu(baseUrl = HOMEPAGE_URL): Promise<MenuItem[]> {
  const response = await fetch(baseUrl, { headers: { Accept: "text/html" } });
  if (!response.ok) {
    throw new Error(`Homepage request failed with ${response.status}.`);
  }
  return menuFromHomepage(await response.text(), baseUrl);
}

function listingsFromSection(sectionHtml: string, sectionHref: string, baseUrl: string): MenuItem[] {
  const listings: MenuItem[] = [];

  for (const heading of sectionHtml.matchAll(/<h[34]\b([^>]*)>([\s\S]*?)<\/h[34]>/g)) {
    const className = attribute(heading[1], "class") || "";
    if (!/\b(project__name|role__org)\b/.test(className)) continue;

    const label = textContent(heading[2]);
    if (!label) continue;

    const link = heading[2].match(/<a\b[^>]*href="([^"]+)"/);
    listings.push({
      label,
      href: link ? absoluteUrl(link[1], baseUrl) : sectionHref,
    });
  }

  if (listings.length) return listings;

  for (const item of sectionHtml.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)) {
    const labelMatch = item[1].match(/contact__label[^>]*>([\s\S]*?)<\/span>/);
    const label = textContent(labelMatch?.[1] || "");
    const links = [...item[1].matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    if (!links.length) continue;

    for (const link of links) {
      const linkLabel = textContent(link[2]);
      listings.push({
        label: links.length > 1 && linkLabel ? `${label} ${linkLabel}`.trim() : label || linkLabel,
        href: absoluteUrl(link[1], baseUrl),
      });
    }
  }

  return listings;
}

function attribute(source: string, name: string): string | undefined {
  return source.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}

function textContent(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function decodeEntities(value: string): string {
  return value.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (entity, body: string) => {
    if (body[0] === "#") {
      const code = body[1] === "x" || body[1] === "X" ? Number.parseInt(body.slice(2), 16) : Number.parseInt(body.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : entity;
    }
    return NAMED_ENTITIES[body] ?? entity;
  });
}

function absoluteUrl(href: string, baseUrl: string): string {
  return new URL(href, baseUrl).toString();
}
