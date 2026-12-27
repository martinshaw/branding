# branding

Martin Shaw identity header, shared by the React sites and the plain HTML sites.

## Packages

- `@martinshaw/windmill` builds the site-type dropdown from the section headings on `https://martinshaw.github.io/`, with each section's listings as the nested menu items.
- `@martinshaw/header-react` is the React header, built as ESM and CJS.
- `@martinshaw/header-element` is the web component header, built as ESM and CJS.
- `@martinshaw/example-react` is a React site that depends on the React header.
- `@martinshaw/example-html` is an HTML site that depends on the web component.

## Schema URL

Copy `.env.example` to `.env` and set `BRAND_SCHEMA_URL` to the address the browser should request. The header packages embed that URL at build time.

The header embeds Source Sans 3, the current release of Source Sans Pro, and Perfectly Nineties Regular for the brand name. Header text stays hidden until those fonts are ready so the labels do not flash in a fallback face. Example pages declare the same font in the document head, with `font-display: block`, so body text waits for the embedded face instead of swapping from a fallback. A consuming page can link `@martinshaw/header-core/fonts.css` before first paint when its own text should use the same face.

Pass the brand name, current site type, current site name, and palette from the consuming app. The React header takes those as props, and the web component takes them as attributes. The header shows them immediately. The schema request only loads the site-type menu and its nested items.

The local fixture listens on `http://127.0.0.1:8787/schema`. The example `.env` requests `http://127.0.0.1:49214/schema`, which is the forwarded address for that fixture.

## Develop

```bash
pnpm install
cp .env.example .env
pnpm build
pnpm dev:fixture
pnpm dev:react
pnpm dev:html
```

The React example runs at `http://127.0.0.1:5173`. The HTML example runs at `http://127.0.0.1:5174`. Each example has a palette switcher that changes the header colours.

`.cursorignore` keeps agent file reads off dependencies, build output, and local env files. `.cursorindexingignore` keeps those generated files out of codebase search. `.env.example` stays readable.
