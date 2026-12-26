import type { HeaderSchema, MenuItem, Palette } from "@martinshaw/header-core";
import { KAMON_SVG } from "@martinshaw/header-core";

export const MENU: MenuItem[] = [
  { label: "Open Source", href: "https://martinshaw.co/Open-Source" },
  { label: "Products", href: "https://martinshaw.co/Products" },
  { label: "Ideas", href: "https://martinshaw.co/Ideas" },
  { label: "Work", href: "https://martinshaw.co/Work" },
];

const PORTFOLIO_PALETTE: Palette = {
  background: "#191a1a",
  foreground: "#f2f2f2",
  muted: "#b7b7b7",
  border: "#3a3b3c",
  accent: "#ffffff",
};

type SiteEntry = Omit<HeaderSchema, "brandName" | "brandHref" | "icon" | "menu"> & {
  hosts?: string[];
};

export const SITES: Record<string, SiteEntry> = {
  portfolio: {
    siteType: "Portfolio",
    siteName: "Home",
    siteHref: "https://martinshaw.co/",
    palette: PORTFOLIO_PALETTE,
    hosts: ["martinshaw.co", "www.martinshaw.co", "martinshaw.github.io"],
  },
  marchive: {
    siteType: "Product",
    siteName: "March-ve",
    siteHref: "https://martinshaw.co/products/marchive",
    palette: {
      background: "#10241c",
      foreground: "#e7f6ee",
      muted: "#9dceb6",
      border: "#2c5a45",
      accent: "#f4fff8",
    },
  },
  "example-react": {
    siteType: "Product",
    siteName: "March-ve",
    siteHref: "/",
    palette: {
      background: "#1c2430",
      foreground: "#f4f7fb",
      muted: "#b7c3d4",
      border: "#3c4b60",
      accent: "#9ec1ff",
    },
  },
  "example-html": {
    siteType: "Open Source",
    siteName: "Header HTML",
    siteHref: "/",
    palette: {
      background: "#f6f1e7",
      foreground: "#1d1a16",
      muted: "#6d6458",
      border: "#d9cfc0",
      accent: "#8a3b12",
    },
  },
};

export function resolveSiteId(site?: string, host?: string): string {
  const requested = site?.trim().toLowerCase();
  if (requested && SITES[requested]) return requested;

  const hostname = host?.trim().toLowerCase().replace(/:\d+$/, "");
  if (hostname) {
    for (const [id, entry] of Object.entries(SITES)) {
      if (entry.hosts?.includes(hostname)) return id;
    }
  }

  return "portfolio";
}

export function resolveHeaderSchema(site?: string, host?: string): HeaderSchema {
  const entry = SITES[resolveSiteId(site, host)];
  return {
    brandName: "Martin Shaw",
    brandHref: "https://martinshaw.co",
    icon: KAMON_SVG,
    siteType: entry.siteType,
    siteName: entry.siteName,
    siteHref: entry.siteHref,
    palette: entry.palette,
    menu: MENU,
  };
}
