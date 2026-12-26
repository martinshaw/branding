import type { HeaderSchema, MenuItem } from "@martinshaw/header-core";

export const MENU: MenuItem[] = [
  {
    label: "Open Source",
    href: "https://martinshaw.co/Open-Source",
    items: [{ label: "Header HTML", href: "/" }],
  },
  {
    label: "Products",
    href: "https://martinshaw.co/Products",
    items: [{ label: "March-ve", href: "https://martinshaw.co/products/marchive" }],
  },
  { label: "Ideas", href: "https://martinshaw.co/Ideas" },
  { label: "Work", href: "https://martinshaw.co/Work" },
];

export function resolveHeaderSchema(): HeaderSchema {
  return { menu: MENU };
}
