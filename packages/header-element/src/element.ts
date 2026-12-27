import {
  HEADER_CSS,
  KAMON_SVG,
  brandFontReady,
  embeddedSchemaUrl,
  ensureBrandFont,
  fetchHeaderSchema,
  paletteStyle,
  resolvePalette,
  type MenuItem,
} from "@martinshaw/header-core";
import type { PaletteOverride } from "./types";

const TAG = "martin-brand-header";

function parsePalette(value: string | null): PaletteOverride | undefined {
  if (!value) return undefined;
  try {
    const parsed = JSON.parse(value) as PaletteOverride;
    return parsed && typeof parsed === "object" ? parsed : undefined;
  } catch {
    return undefined;
  }
}

const ElementBase: typeof HTMLElement =
  typeof HTMLElement === "undefined" ? (class {} as typeof HTMLElement) : HTMLElement;

export class MartinBrandHeader extends ElementBase {
  static observedAttributes = [
    "brand-name",
    "brand-href",
    "site-type",
    "site-name",
    "site-href",
    "site",
    "schema-url",
    "palette",
  ];

  #menu: MenuItem[] | null = null;
  #error: string | null = null;
  #open = false;
  #palette: PaletteOverride | undefined;
  #abort: AbortController | null = null;
  #fontReady = brandFontReady();

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    void ensureBrandFont().then(() => {
      this.#fontReady = true;
      if (this.isConnected) this.render();
    });
  }

  get palette(): PaletteOverride | undefined {
    return this.#palette ?? parsePalette(this.getAttribute("palette"));
  }

  set palette(value: PaletteOverride | undefined) {
    this.#palette = value;
    this.render();
  }

  connectedCallback() {
    this.render();
    this.load();
    document.addEventListener("mousedown", this.onDocumentPointer);
    document.addEventListener("keydown", this.onDocumentKey);
  }

  disconnectedCallback() {
    this.#abort?.abort();
    document.removeEventListener("mousedown", this.onDocumentPointer);
    document.removeEventListener("keydown", this.onDocumentKey);
  }

  attributeChangedCallback(name: string) {
    if (!this.isConnected) return;
    if (name === "palette" || name === "brand-name" || name === "brand-href" || name === "site-type" || name === "site-name" || name === "site-href") {
      this.render();
      return;
    }
    this.load();
  }

  private onDocumentPointer = (event: MouseEvent) => {
    if (!this.#open) return;
    if (!event.composedPath().includes(this)) {
      this.#open = false;
      this.render();
    }
  };

  private onDocumentKey = (event: KeyboardEvent) => {
    if (event.key === "Escape" && this.#open) {
      this.#open = false;
      this.render();
    }
  };

  private async load() {
    this.#abort?.abort();
    const controller = new AbortController();
    this.#abort = controller;
    this.#menu = null;
    this.#error = null;
    this.#open = false;
    this.render();

    const url = this.getAttribute("schema-url") || embeddedSchemaUrl();
    try {
      const schema = await fetchHeaderSchema(url, {
        site: this.getAttribute("site") || undefined,
        host: window.location.host,
        signal: controller.signal,
      });
      this.#menu = schema.menu;
    } catch (reason) {
      if (controller.signal.aborted) return;
      this.#error = reason instanceof Error ? reason.message : "Could not load the header menu.";
    }
    this.render();
  }

  private render() {
    const shadow = this.shadowRoot;
    if (!shadow) return;

    const colours = resolvePalette(this.palette);
    const vars = paletteStyle(colours);
    const style = `--brand-background:${vars["--brand-background"]};--brand-foreground:${vars["--brand-foreground"]};--brand-muted:${vars["--brand-muted"]};--brand-border:${vars["--brand-border"]};--brand-accent:${vars["--brand-accent"]};`;
    const brandName = this.getAttribute("brand-name") || "Martin Shaw";
    const brandHref = this.getAttribute("brand-href") || "https://martinshaw.co";
    const siteType = this.getAttribute("site-type") || "";
    const siteName = this.getAttribute("site-name") || "";
    const siteHref = this.getAttribute("site-href") || "/";

    const menuBody = !this.#menu
      ? `<li role="none"><span class="brand-menu-status">${escapeText(this.#error ?? "Loading menu")}</span></li>`
      : this.#menu.map((item) => renderMenuItem(item)).join("");

    shadow.innerHTML = `
      <style>${HEADER_CSS}</style>
      <header class="brand-header" style="${style}" aria-busy="${!this.#menu && !this.#error}" data-font-pending="${this.#fontReady ? "false" : "true"}">
        <div class="brand-segment">
          <span class="brand-segment-border" aria-hidden="true"></span>
          <span class="brand-icon" aria-hidden="true">${KAMON_SVG}</span>
          <a class="brand-name" href="${escapeAttr(brandHref)}">${escapeText(brandName)}</a>
        </div>
        <div class="brand-segment brand-type">
          <span class="brand-segment-border" aria-hidden="true"></span>
          <button type="button" class="brand-type-button" aria-expanded="${this.#open}" aria-haspopup="menu">
            ${escapeText(siteType)}
          </button>
          <ul class="brand-menu" role="menu" ${this.#open ? "" : "hidden"}>
            ${menuBody}
          </ul>
        </div>
        <div class="brand-segment">
          <span class="brand-segment-border" aria-hidden="true"></span>
          <a class="brand-site" href="${escapeAttr(siteHref)}">${escapeText(siteName)}</a>
        </div>
      </header>
    `;

    shadow.querySelector(".brand-type-button")?.addEventListener("click", () => {
      this.#open = !this.#open;
      this.render();
    });
  }
}

function renderMenuItem(item: MenuItem): string {
  const hasChildren = Boolean(item.items?.length);
  const nested = hasChildren
    ? `<ul class="brand-submenu" role="menu">${item.items?.map((child) => renderMenuItem(child)).join("")}</ul>`
    : "";
  const branch = hasChildren ? ` class="brand-menu-branch" aria-haspopup="menu"` : "";
  return `<li role="none"><a role="menuitem" href="${escapeAttr(item.href)}"${branch}>${escapeText(item.label)}</a>${nested}</li>`;
}

function escapeText(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}

function escapeAttr(value: string): string {
  return escapeText(value);
}

export function registerBrandHeader(tag = TAG) {
  if (typeof customElements === "undefined") return;
  if (!customElements.get(tag)) {
    customElements.define(tag, MartinBrandHeader);
  }
}

registerBrandHeader();
