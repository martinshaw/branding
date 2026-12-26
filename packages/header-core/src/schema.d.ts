import type { HeaderSchema, MenuItem, Palette, PaletteOverride } from "./types";
export declare function isPalette(value: unknown): value is Palette;
export declare function isMenuItem(value: unknown): value is MenuItem;
export declare function parseHeaderSchema(value: unknown): HeaderSchema;
export declare function mergePalette(base: Palette, override?: PaletteOverride | null): Palette;
export declare function schemaRequestUrl(baseUrl: string, site?: string, host?: string): string;
export declare function fetchHeaderSchema(baseUrl: string, options?: {
    site?: string;
    host?: string;
    signal?: AbortSignal;
}): Promise<HeaderSchema>;
export declare function paletteStyle(palette: Palette): Record<string, string>;
