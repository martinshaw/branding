import {
  HEADER_CSS,
  brandFontReady,
  embeddedSchemaUrl,
  ensureBrandFont,
  fetchHeaderSchema,
  paletteStyle,
  resolvePalette,
  type HeaderSchema,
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
  static observedAttributes = ["site", "schema-url", "palette"];

  #schema: HeaderSchema | null = null;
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
    if (name === "palette") {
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
    this.#schema = null;
    this.#error = null;
    this.#open = false;
    this.render();

    const url = this.getAttribute("schema-url") || embeddedSchemaUrl();
    try {
      this.#schema = await fetchHeaderSchema(url, {
        site: this.getAttribute("site") || undefined,
        host: window.location.host,
        signal: controller.signal,
      });
    } catch (reason) {
      if (controller.signal.aborted) return;
      this.#error = reason instanceof Error ? reason.message : "Could not load the header schema.";
    }
    this.render();
  }

  private render() {
    const shadow = this.shadowRoot;
    if (!shadow) return;

    const schema = this.#schema;
    const colours = resolvePalette(this.palette, schema?.palette);
    const vars = paletteStyle(colours);
    const style = `--brand-background:${vars["--brand-background"]};--brand-foreground:${vars["--brand-foreground"]};--brand-muted:${vars["--brand-muted"]};--brand-border:${vars["--brand-border"]};--brand-accent:${vars["--brand-accent"]};`;

    const body = !schema
      ? `<p class="brand-status">${this.#error ?? "Loading header"}</p>`
      : `
        <div class="brand-segment">
          <span class="brand-icon" aria-hidden="true">${schema.icon}</span>
          <a class="brand-name" href="${escapeAttr(schema.brandHref)}">${escapeText(schema.brandName)}</a>
        </div>
        <div class="brand-segment brand-type">
          <button type="button" class="brand-type-button" aria-expanded="${this.#open}" aria-haspopup="menu">
            ${escapeText(schema.siteType)}
          </button>
          <ul class="brand-menu" role="menu" ${this.#open ? "" : "hidden"}>
            ${schema.menu
              .map(
                (item) =>
                  `<li role="none"><a role="menuitem" href="${escapeAttr(item.href)}">${escapeText(item.label)}</a></li>`,
              )
              .join("")}
          </ul>
        </div>
        <div class="brand-segment">
          <a class="brand-site" href="${escapeAttr(schema.siteHref)}">${escapeText(schema.siteName)}</a>
        </div>
      `;

    shadow.innerHTML = `
      <style>${HEADER_CSS}</style>
      <header class="brand-header" style="${style}" aria-busy="${!schema && !this.#error}" data-font-pending="${this.#fontReady ? "false" : "true"}">
        ${body}
      </header>
    `;

    shadow.querySelector(".brand-type-button")?.addEventListener("click", () => {
      this.#open = !this.#open;
      this.render();
    });
  }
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
