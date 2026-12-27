import { resolveHeaderSchema } from "./catalog";

/**
 * Windmill HTTP route entrypoint.
 * Site-type options are the homepage section headings, and each nested item is a listing in that section.
 * Work has no nested items, and the open-source section is labelled Open-Source.
 */
export async function main() {
  return resolveHeaderSchema();
}
