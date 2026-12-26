import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const files = ["source-sans-3-regular.woff2", "source-sans-3-bold.woff2"];

for (const example of ["example-html", "example-react"]) {
  const dest = resolve(root, "packages", example, "public/fonts");
  mkdirSync(dest, { recursive: true });
  for (const file of files) {
    copyFileSync(resolve(root, "packages/header-core/fonts", file), resolve(dest, file));
  }
}
