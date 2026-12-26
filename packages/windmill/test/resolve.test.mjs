import assert from "node:assert/strict";
import test from "node:test";
import { resolveHeaderSchema, resolveSiteId } from "../dist/catalog.js";

test("site argument selects the Marchive header", () => {
  const schema = resolveHeaderSchema("marchive");
  assert.equal(schema.brandName, "Martin Shaw");
  assert.equal(schema.brandHref, "https://martinshaw.co");
  assert.equal(schema.siteType, "Product");
  assert.equal(schema.siteName, "March-ve");
  assert.equal(schema.siteHref, "https://martinshaw.co/products/marchive");
  assert.deepEqual(
    schema.menu.map((item) => item.label),
    ["Open Source", "Products", "Ideas", "Work"],
  );
  assert.equal(schema.menu.find((item) => item.label === "Ideas")?.href, "https://martinshaw.co/Ideas");
  assert.equal(schema.menu.find((item) => item.label === "Work")?.href, "https://martinshaw.co/Work");
  assert.match(schema.icon, /<svg/);
});

test("host selects the portfolio when site is omitted", () => {
  assert.equal(resolveSiteId(undefined, "martinshaw.co"), "portfolio");
  assert.equal(resolveHeaderSchema(undefined, "martinshaw.github.io").siteName, "Home");
});

test("unknown site and host fall back to the portfolio", () => {
  assert.equal(resolveSiteId("missing", "example.test"), "portfolio");
});
