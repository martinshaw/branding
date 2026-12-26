import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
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

export type BrandHeaderProps = {
  site?: string;
  schemaUrl?: string;
  palette?: PaletteOverride;
};

export function BrandHeader({ site, schemaUrl, palette }: BrandHeaderProps) {
  const menuId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const [schema, setSchema] = useState<HeaderSchema | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [fontReady, setFontReady] = useState(brandFontReady);

  useEffect(() => {
    let active = true;
    ensureBrandFont().then(() => {
      if (active) setFontReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const url = schemaUrl || embeddedSchemaUrl();
    setSchema(null);
    setError(null);

    fetchHeaderSchema(url, {
      site,
      host: window.location.host,
      signal: controller.signal,
    })
      .then((next) => setSchema(next))
      .catch((reason: unknown) => {
        if (controller.signal.aborted) return;
        setError(reason instanceof Error ? reason.message : "Could not load the header schema.");
      });

    return () => controller.abort();
  }, [schemaUrl, site]);

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const colours = resolvePalette(palette, schema?.palette);
  const style = paletteStyle(colours) as CSSProperties;

  return (
    <header
      className="brand-header"
      ref={rootRef}
      style={style}
      aria-busy={!schema && !error}
      data-font-pending={fontReady ? undefined : "true"}
    >
      <style>{HEADER_CSS}</style>
      {!schema ? (
        <p className="brand-status">{error ?? "Loading header"}</p>
      ) : (
        <>
          <div className="brand-segment">
            <span
              className="brand-icon"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: schema.icon }}
            />
            <a className="brand-name" href={schema.brandHref}>
              {schema.brandName}
            </a>
          </div>
          <div className="brand-segment brand-type">
            <button
              type="button"
              className="brand-type-button"
              aria-expanded={open}
              aria-haspopup="menu"
              aria-controls={menuId}
              onClick={() => setOpen((value) => !value)}
            >
              {schema.siteType}
            </button>
            <ul className="brand-menu" id={menuId} role="menu" hidden={!open}>
              {schema.menu.map((item) => (
                <li key={item.href} role="none">
                  <a role="menuitem" href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="brand-segment">
            <a className="brand-site" href={schema.siteHref}>
              {schema.siteName}
            </a>
          </div>
        </>
      )}
    </header>
  );
}
