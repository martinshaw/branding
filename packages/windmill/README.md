# Windmill header schema

Deploy `dist/header_schema.ts` as a TypeScript script, then expose it with an HTTP route so browsers can call it without a token.

The route reads the homepage of `https://martinshaw.github.io/`. Each section heading becomes a site-type dropdown option, and the listings in that section become its nested menu items. The consuming app already knows the brand name, current site type, and current site name.

Put the public route URL in the monorepo root `.env` as `BRAND_SCHEMA_URL`.

Local development uses `pnpm --filter @martinshaw/windmill fixture`, which serves the same schema at `http://127.0.0.1:8787/schema`. Put the browser-facing address in the root `.env` as `BRAND_SCHEMA_URL`. With the fixture port forwarded to 49214, that value is `http://127.0.0.1:49214/schema`.
