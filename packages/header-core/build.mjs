import * as esbuild from "esbuild";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readBrandSchemaUrl } from "../../scripts/read-env.mjs";

const packageDir = dirname(fileURLToPath(import.meta.url));
const root = resolve(packageDir, "../..");
const schemaUrl = readBrandSchemaUrl(root);
mkdirSync("dist/fonts", { recursive: true });

function embeddedFace(file, weight) {
  const data = readFileSync(resolve(packageDir, "fonts", file)).toString("base64");
  return `@font-face{font-family:"Source Sans 3";src:url("data:font/woff2;base64,${data}") format("woff2");font-weight:${weight};font-style:normal;font-display:block;}`;
}

const fontCss = [
  embeddedFace("source-sans-3-regular.woff2", 400),
  embeddedFace("source-sans-3-bold.woff2", 700),
].join("");

for (const file of ["source-sans-3-regular.woff2", "source-sans-3-bold.woff2", "OFL.txt"]) {
  copyFileSync(resolve(packageDir, "fonts", file), resolve(packageDir, "dist/fonts", file));
}
copyFileSync(resolve(packageDir, "fonts.css"), resolve(packageDir, "dist/fonts.css"));

const shared = {
  entryPoints: ["src/index.ts"],
  bundle: true,
  platform: "neutral",
  target: "es2022",
  loader: { ".svg": "text" },
  define: {
    __BRAND_SCHEMA_URL__: JSON.stringify(schemaUrl),
    __BRAND_FONT_CSS__: JSON.stringify(fontCss),
  },
};

await esbuild.build({ ...shared, format: "esm", outfile: "dist/index.js" });
await esbuild.build({ ...shared, format: "cjs", outfile: "dist/index.cjs" });

const types = spawnSync("pnpm", ["exec", "tsc", "-p", "tsconfig.json", "--emitDeclarationOnly", "--declaration", "--outDir", "dist"], {
  stdio: "inherit",
  cwd: resolve(dirname(fileURLToPath(import.meta.url))),
});
if (types.status !== 0) process.exit(types.status ?? 1);
