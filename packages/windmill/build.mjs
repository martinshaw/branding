import * as esbuild from "esbuild";
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("dist", { recursive: true });

const bundled = await esbuild.build({
  entryPoints: ["src/header_schema.ts"],
  bundle: true,
  format: "esm",
  platform: "neutral",
  target: "es2022",
  write: false,
  loader: { ".svg": "text" },
});

const code = bundled.outputFiles[0].text;
writeFileSync("dist/header_schema.ts", code);

await esbuild.build({
  entryPoints: ["src/catalog.ts", "src/homepage.ts"],
  bundle: true,
  format: "esm",
  platform: "node",
  target: "es2022",
  outdir: "dist",
  loader: { ".svg": "text" },
});
