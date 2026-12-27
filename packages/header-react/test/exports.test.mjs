import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import test from "node:test";

const require = createRequire(import.meta.url);

test("react package emits ESM and CJS builds", async () => {
  const esm = await import("../dist/index.js");
  const cjs = require("../dist/index.cjs");
  assert.equal(typeof esm.BrandHeader, "function");
  assert.equal(typeof cjs.BrandHeader, "function");
  assert.match(readFileSync(new URL("../dist/index.d.ts", import.meta.url), "utf8"), /BrandHeader/);
  assert.match(readFileSync(new URL("../dist/index.js", import.meta.url), "utf8"), /Source Sans 3/);
  assert.match(readFileSync(new URL("../dist/index.js", import.meta.url), "utf8"), /Perfectly Nineties/);
  assert.match(readFileSync(new URL("../dist/index.js", import.meta.url), "utf8"), /font-display:block/);
});
