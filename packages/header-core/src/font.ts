declare const __BRAND_FONT_CSS__: string | undefined;

const STYLE_ID = "martin-brand-font";
const FONT_FAMILY = "Source Sans 3";
const BRAND_NAME_FAMILY = "Perfectly Nineties";

export const BRAND_FONT_CSS =
  typeof __BRAND_FONT_CSS__ === "string" ? __BRAND_FONT_CSS__ : "";

let pending: Promise<void> | null = null;

export function brandFontReady(): boolean {
  if (typeof document === "undefined" || !document.fonts) return true;
  return (
    document.fonts.check(`400 1em "${FONT_FAMILY}"`) &&
    document.fonts.check(`700 1em "${FONT_FAMILY}"`) &&
    document.fonts.check(`400 1em "${BRAND_NAME_FAMILY}"`)
  );
}

export function ensureBrandFont(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  if (!pending) pending = loadBrandFont();
  return pending;
}

async function loadBrandFont(): Promise<void> {
  if (BRAND_FONT_CSS && !document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = BRAND_FONT_CSS;
    document.head.prepend(style);
  }

  if (!document.fonts) return;

  try {
    await Promise.all([
      document.fonts.load(`400 1em "${FONT_FAMILY}"`),
      document.fonts.load(`700 1em "${FONT_FAMILY}"`),
      document.fonts.load(`400 1em "${BRAND_NAME_FAMILY}"`),
    ]);
  } catch {
    // Leave the fallback stack in place if the embedded font cannot be decoded.
  }
}
