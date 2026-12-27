import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import test from "node:test";

const require = createRequire(import.meta.url);

test("web component package emits ESM and CJS builds", async () => {
  const esm = await import("../dist/index.js");
  const cjs = require("../dist/index.cjs");
  assert.equal(typeof esm.MartinBrandHeader, "function");
  assert.equal(typeof cjs.registerBrandHeader, "function");
  assert.match(readFileSync(new URL("../dist/index.d.ts", import.meta.url), "utf8"), /MartinBrandHeader/);
  assert.match(readFileSync(new URL("../dist/header-element.js", import.meta.url), "utf8"), /martin-brand-header/);
  assert.match(readFileSync(new URL("../dist/header-element.js", import.meta.url), "utf8"), /data:font\/woff2;base64,/);
  assert.match(readFileSync(new URL("../dist/header-element.js", import.meta.url), "utf8"), /Perfectly Nineties/);
  assert.match(readFileSync(new URL("../dist/header-element.js", import.meta.url), "utf8"), /font-display:block/);
});
