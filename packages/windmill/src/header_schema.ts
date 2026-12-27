import { resolveHeaderSchema } from "./catalog";

/**
 * Windmill HTTP route entrypoint.
 * Site-type options are the homepage section headings, and each nested item is a listing in that section.
 */
export async function main() {
  return resolveHeaderSchema();
}
