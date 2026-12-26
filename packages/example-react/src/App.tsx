import { useState } from "react";
import { BrandHeader, type PaletteOverride } from "@martinshaw/header-react";

const SCHEMA_URL = "http://127.0.0.1:49214/schema";

const OVERRIDE: PaletteOverride = {
  background: "#2b1d14",
  foreground: "#f8efe6",
  muted: "#d2b8a4",
  border: "#6a4a38",
  accent: "#ffd7b0",
};

export function App() {
  const [override, setOverride] = useState(false);

  return (
    <div className="page">
      <BrandHeader site="example-react" schemaUrl={SCHEMA_URL} palette={override ? OVERRIDE : undefined} />
      <main>
        <h1>React header example</h1>
        <p>
          This site depends on <code>@martinshaw/header-react</code>. The header loads its schema on
          page load. Click the site type to open the menu, and the site name to return to this site.
        </p>
        <button type="button" onClick={() => setOverride((value) => !value)}>
          {override ? "Use schema palette" : "Override palette"}
        </button>
      </main>
    </div>
  );
}
