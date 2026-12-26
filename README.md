# branding

Martin Shaw identity header, shared by the React sites and the plain HTML sites.

## Packages

- `@martinshaw/windmill` returns the header schema.
- `@martinshaw/header-react` is the React header, built as ESM and CJS.
- `@martinshaw/header-element` is the web component header, built as ESM and CJS.
- `@martinshaw/example-react` is a React site that depends on the React header.
- `@martinshaw/example-html` is an HTML site that depends on the web component.

## Schema URL

Copy `.env.example` to `.env` and set `BRAND_SCHEMA_URL` to the public Windmill HTTP route. The header packages embed that URL at build time.

Until the route exists, the example sites call the local fixture at `http://127.0.0.1:49214/schema`.

## Develop

```bash
pnpm install
pnpm build
pnpm dev:fixture
pnpm dev:react
pnpm dev:html
```

The React example runs at `http://127.0.0.1:5173`. The HTML example runs at `http://127.0.0.1:5174`.
