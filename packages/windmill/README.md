# Windmill header schema

Deploy `dist/header_schema.ts` as a TypeScript script, then expose it with an HTTP route so browsers can call it without a token.

The route should pass query parameters through to `main`:

- `site`: optional site id (`portfolio`, `marchive`, `example-react`, `example-html`)
- `host`: optional host, used when `site` is omitted

Put the public route URL in the monorepo root `.env` as `BRAND_SCHEMA_URL`.

Local development uses `pnpm --filter @martinshaw/windmill fixture`, which serves the same schema at `http://127.0.0.1:8787/schema`. Put the browser-facing address in the root `.env` as `BRAND_SCHEMA_URL`. With the fixture port forwarded to 49214, that value is `http://127.0.0.1:49214/schema`.
