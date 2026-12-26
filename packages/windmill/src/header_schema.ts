import { resolveHeaderSchema } from "./catalog";

/**
 * Windmill HTTP route entrypoint.
 * The response lists the site-type dropdown options and their nested menu items.
 */
export async function main() {
  return resolveHeaderSchema();
}
