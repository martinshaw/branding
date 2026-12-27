import * as esbuild from "esbuild";
import { mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readBrandSchemaUrl } from "../../scripts/read-env.mjs";

const packageDir = dirname(fileURLToPath(import.meta.url));
const root = resolve(packageDir, "../..");
const schemaUrl = readBrandSchemaUrl(root);
mkdirSync("dist", { recursive: true });

const shared = {
  entryPoints: ["src/index.ts"],
  bundle: true,
  platform: "browser",
  target: "es2022",
  loader: { ".svg": "text" },
  define: {
    __BRAND_SCHEMA_URL__: JSON.stringify(schemaUrl),
  },
};

await esbuild.build({ ...shared, format: "esm", outfile: "dist/index.js" });
await esbuild.build({ ...shared, format: "cjs", outfile: "dist/index.cjs" });
await esbuild.build({ ...shared, format: "esm", outfile: "dist/header-element.js" });

const types = spawnSync(
  "pnpm",
  ["exec", "tsc", "-p", "tsconfig.build.json"],
  { stdio: "inherit", cwd: packageDir },
);
if (types.status !== 0) process.exit(types.status ?? 1);
