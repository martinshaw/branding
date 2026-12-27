import { useState } from "react";
import { BrandHeader } from "@martinshaw/header-react";
import { DEFAULT_PALETTE_ID, PALETTES } from "./palettes";

export function App() {
  const [paletteId, setPaletteId] = useState(DEFAULT_PALETTE_ID);
  const selected = PALETTES.find((item) => item.id === paletteId) ?? PALETTES[0];

  return (
    <div className="page">
      <BrandHeader
        site="example-react"
        brandName="Martin Shaw"
        siteType="Recent"
        siteName="Branding Example Site"
        siteHref="/"
        palette={selected.palette}
      />
      <main>
        <h1>React header example</h1>
        <p>
          This site depends on <code>@martinshaw/header-react</code>. The header shows this site's
          brand name, site type, site name, and palette immediately, then loads the site-type menu.
          Click the site type to open the menu, and the site name to return to this site.
        </p>
        <fieldset className="palette-switcher">
          <legend>Palette</legend>
          {PALETTES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === selected.id}
              onClick={() => setPaletteId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </fieldset>
      </main>
    </div>
  );
}
