import type { HeaderSchema, MenuItem, Palette, PaletteOverride } from "./types";

const PALETTE_KEYS: (keyof Palette)[] = [
  "background",
  "foreground",
  "muted",
  "border",
  "accent",
];

export function isPalette(value: unknown): value is Palette {
  if (!value || typeof value !== "object") return false;
  const palette = value as Record<string, unknown>;
  return PALETTE_KEYS.every((key) => typeof palette[key] === "string" && palette[key]);
}

export function isMenuItem(value: unknown): value is MenuItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.label === "string" && typeof item.href === "string";
}

export function parseHeaderSchema(value: unknown): HeaderSchema {
  if (!value || typeof value !== "object") {
    throw new Error("Header schema must be an object.");
  }

  const schema = value as Record<string, unknown>;
  const required = ["brandName", "brandHref", "icon", "siteType", "siteName", "siteHref"] as const;
  for (const key of required) {
    if (typeof schema[key] !== "string" || schema[key] === "") {
      throw new Error(`Header schema is missing ${key}.`);
    }
  }

  if (schema.palette !== undefined && !isPalette(schema.palette)) {
    throw new Error("Header schema palette is incomplete.");
  }

  if (!Array.isArray(schema.menu) || !schema.menu.every(isMenuItem)) {
    throw new Error("Header schema menu must be a list of label and href items.");
  }

  return {
    brandName: schema.brandName as string,
    brandHref: schema.brandHref as string,
    icon: schema.icon as string,
    siteType: schema.siteType as string,
    siteName: schema.siteName as string,
    siteHref: schema.siteHref as string,
    ...(isPalette(schema.palette) ? { palette: schema.palette } : {}),
    menu: schema.menu,
  };
}

export const DEFAULT_PALETTE: Palette = {
  background: "#191a1a",
  foreground: "#f2f2f2",
  muted: "#b7b7b7",
  border: "#3a3b3c",
  accent: "#f2f2f2",
};

export function mergePalette(base: Palette, override?: PaletteOverride | null): Palette {
  if (!override) return base;
  return { ...base, ...override };
}

export function resolvePalette(
  appPalette?: PaletteOverride | null,
  schemaPalette?: Palette | null,
): Palette {
  if (appPalette) return mergePalette(DEFAULT_PALETTE, appPalette);
  if (schemaPalette) return schemaPalette;
  return DEFAULT_PALETTE;
}

export function schemaRequestUrl(baseUrl: string, site?: string, host?: string): string {
  const url = new URL(baseUrl, typeof window === "undefined" ? "http://localhost" : window.location.href);
  if (site) url.searchParams.set("site", site);
  if (host) url.searchParams.set("host", host);
  return url.toString();
}

export async function fetchHeaderSchema(
  baseUrl: string,
  options: { site?: string; host?: string; signal?: AbortSignal } = {},
): Promise<HeaderSchema> {
  if (!baseUrl) {
    throw new Error("No schema URL is configured.");
  }

  const response = await fetch(schemaRequestUrl(baseUrl, options.site, options.host), {
    signal: options.signal,
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Schema request failed with ${response.status}.`);
  }

  return parseHeaderSchema(await response.json());
}

export function paletteStyle(palette: Palette): Record<string, string> {
  return {
    "--brand-background": palette.background,
    "--brand-foreground": palette.foreground,
    "--brand-muted": palette.muted,
    "--brand-border": palette.border,
    "--brand-accent": palette.accent,
  };
}
