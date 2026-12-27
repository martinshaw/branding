import type { HeaderSchema } from "@martinshaw/header-core";
import { fetchHomepageMenu } from "./homepage";

export async function resolveHeaderSchema(): Promise<HeaderSchema> {
  return { menu: await fetchHomepageMenu() };
}
