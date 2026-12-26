declare const __BRAND_SCHEMA_URL__: string | undefined;

export function embeddedSchemaUrl(): string {
  return typeof __BRAND_SCHEMA_URL__ === "string" ? __BRAND_SCHEMA_URL__ : "";
}
