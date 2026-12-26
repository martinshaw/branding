import { resolveHeaderSchema } from "./catalog";

/**
 * Windmill HTTP route entrypoint.
 * Map the request query onto these arguments:
 * - site: optional site id, such as marchive or example-react
 * - host: optional request host, used when site is omitted
 */
export async function main(site?: string, host?: string) {
  return resolveHeaderSchema(site, host);
}
