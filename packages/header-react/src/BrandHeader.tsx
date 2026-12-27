import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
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

export type BrandHeaderProps = {
  brandName?: string;
  brandHref?: string;
  siteType: string;
  siteName: string;
  siteHref?: string;
  site?: string;
  schemaUrl?: string;
  palette?: PaletteOverride;
};

export function BrandHeader({
  brandName = "Martin Shaw",
  brandHref = "https://martinshaw.co",
  siteType,
  siteName,
  siteHref = "/",
  site,
  schemaUrl,
  palette,
}: BrandHeaderProps) {
  const menuId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState<MenuItem[] | null>(null);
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
    setMenu(null);
    setError(null);

    fetchHeaderSchema(url, {
      site,
      host: window.location.host,
      signal: controller.signal,
    })
      .then((schema) => setMenu(schema.menu))
      .catch((reason: unknown) => {
        if (controller.signal.aborted) return;
        setError(reason instanceof Error ? reason.message : "Could not load the header menu.");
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

  const colours = resolvePalette(palette);
  const style = paletteStyle(colours) as CSSProperties;

  return (
    <header
      className="brand-header"
      ref={rootRef}
      style={style}
      aria-busy={!menu && !error}
      data-font-pending={fontReady ? undefined : "true"}
    >
      <style>{HEADER_CSS}</style>
      <div className="brand-segment">
        <span className="brand-segment-border" aria-hidden="true" />
        <span
          className="brand-icon"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: KAMON_SVG }}
        />
        <a className="brand-name" href={brandHref}>
          {brandName}
        </a>
      </div>
      <div className="brand-segment brand-type">
        <span className="brand-segment-border" aria-hidden="true" />
        <button
          type="button"
          className="brand-type-button"
          aria-expanded={open}
          aria-haspopup="menu"
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          {siteType}
        </button>
        <ul className="brand-menu" id={menuId} role="menu" hidden={!open}>
          {!menu ? (
            <li role="none">
              <span className="brand-menu-status">{error ?? "Loading menu"}</span>
            </li>
          ) : (
            menu.map((item) => (
              <MenuBranch key={`${item.label}:${item.href}`} item={item} onNavigate={() => setOpen(false)} />
            ))
          )}
        </ul>
      </div>
      <div className="brand-segment">
        <span className="brand-segment-border" aria-hidden="true" />
        <a className="brand-site" href={siteHref}>
          {siteName}
        </a>
      </div>
    </header>
  );
}

function MenuBranch({ item, onNavigate }: { item: MenuItem; onNavigate: () => void }) {
  const hasChildren = Boolean(item.items?.length);
  return (
    <li role="none">
      <a
        role="menuitem"
        href={item.href}
        className={hasChildren ? "brand-menu-branch" : undefined}
        aria-haspopup={hasChildren ? "menu" : undefined}
        onClick={onNavigate}
      >
        {item.label}
      </a>
      {item.items?.length ? (
        <ul className="brand-submenu" role="menu">
          {item.items.map((child) => (
            <MenuBranch key={`${child.label}:${child.href}`} item={child} onNavigate={onNavigate} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}
