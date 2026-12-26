# branding

Martin Shaw identity header, shared by the React sites and the plain HTML sites.

## Packages

- `@martinshaw/windmill` returns the header schema.
- `@martinshaw/header-react` is the React header, built as ESM and CJS.
- `@martinshaw/header-element` is the web component header, built as ESM and CJS.
- `@martinshaw/example-react` is a React site that depends on the React header.
- `@martinshaw/example-html` is an HTML site that depends on the web component.

## Schema URL

Copy `.env.example` to `.env` and set `BRAND_SCHEMA_URL` to the address the browser should request. The header packages embed that URL at build time.

Pass the site palette from the consuming app. The React header takes a `palette` prop, and the web component takes a `palette` attribute. Those colours style the header before the schema response arrives.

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

The React example runs at `http://127.0.0.1:5173`. The HTML example runs at `http://127.0.0.1:5174`.

`.cursorignore` keeps agent file reads off dependencies, build output, and local env files. `.cursorindexingignore` keeps those generated files out of codebase search. `.env.example` stays readable.
