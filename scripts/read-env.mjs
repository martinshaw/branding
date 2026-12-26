import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

export function readBrandSchemaUrl(rootDir) {
  if (process.env.BRAND_SCHEMA_URL) {
    return process.env.BRAND_SCHEMA_URL.trim();
  }

  return readEnvFile(resolve(rootDir, ".env")) || readEnvFile(resolve(rootDir, ".env.example"));
}

function readEnvFile(envPath) {
  if (!existsSync(envPath)) {
    return "";
  }

  const lines = readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const index = trimmed.indexOf("=");
    if (index === -1) continue;
    const key = trimmed.slice(0, index).trim();
    if (key !== "BRAND_SCHEMA_URL") continue;
    return trimmed
      .slice(index + 1)
      .trim()
      .replace(/^['"]|['"]$/g, "");
  }

  return "";
}
