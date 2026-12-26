import { BrandHeader, type Palette } from "@martinshaw/header-react";

const PALETTE: Palette = {
  background: "#1c2430",
  foreground: "#f4f7fb",
  muted: "#b7c3d4",
  border: "#3c4b60",
  accent: "#9ec1ff",
};

export function App() {
  return (
    <div className="page">
      <BrandHeader
        site="example-react"
        brandName="Martin Shaw"
        siteType="Product"
        siteName="March-ve"
        siteHref="/"
        palette={PALETTE}
      />
      <main>
        <h1>React header example</h1>
        <p>
          This site depends on <code>@martinshaw/header-react</code>. The header shows this site's
          brand name, site type, site name, and palette immediately, then loads the site-type menu.
          Click the site type to open the menu, and the site name to return to this site.
        </p>
      </main>
    </div>
  );
}
