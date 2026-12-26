import assert from "node:assert/strict";
import test from "node:test";
import { resolveHeaderSchema } from "../dist/catalog.js";

test("schema returns site type options and nested menu items", () => {
  const schema = resolveHeaderSchema();
  assert.deepEqual(
    schema.menu.map((item) => item.label),
    ["Open Source", "Products", "Ideas", "Work"],
  );
  assert.equal(schema.menu.find((item) => item.label === "Ideas")?.href, "https://martinshaw.co/Ideas");
  assert.equal(schema.menu.find((item) => item.label === "Work")?.href, "https://martinshaw.co/Work");
  assert.deepEqual(schema.menu.find((item) => item.label === "Products")?.items, [
    { label: "March-ve", href: "https://martinshaw.co/products/marchive" },
  ]);
  assert.equal(schema.brandName, undefined);
  assert.equal(schema.siteType, undefined);
  assert.equal(schema.siteName, undefined);
});
