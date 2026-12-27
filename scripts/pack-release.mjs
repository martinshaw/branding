import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "release");
const packages = [
  { name: "@martinshaw/header-core", file: "martinshaw-header-core" },
  { name: "@martinshaw/header-react", file: "martinshaw-header-react", dependsOnCore: true },
  { name: "@martinshaw/header-element", file: "martinshaw-header-element", dependsOnCore: true },
];

function run(command, args, cwd = root) {
  const result = spawnSync(command, args, { cwd, stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

function readVersion(packageDir) {
  return JSON.parse(readFileSync(resolve(root, packageDir, "package.json"), "utf8")).version;
}

const versions = new Set([
  readVersion("packages/header-core"),
  readVersion("packages/header-react"),
  readVersion("packages/header-element"),
]);
if (versions.size !== 1) {
  console.error("Header package versions must match before packing a release.");
  process.exit(1);
}

const version = [...versions][0];
const releaseBase = (
  process.env.RELEASE_BASE_URL ||
  `https://github.com/martinshaw/branding/releases/download/v${version}`
).replace(/\/$/, "");
const coreTarballUrl = `${releaseBase}/martinshaw-header-core-${version}.tgz`;

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

run("pnpm", ["build"]);

for (const entry of packages) {
  run("pnpm", ["--filter", entry.name, "pack", "--pack-destination", outDir]);
  if (!entry.dependsOnCore) continue;

  const tarball = resolve(outDir, `${entry.file}-${version}.tgz`);
  const extractDir = mkdtempSync(join(tmpdir(), "branding-pack-"));
  run("tar", ["-xzf", tarball, "-C", extractDir]);
  const manifestPath = join(extractDir, "package", "package.json");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  manifest.dependencies = {
    ...manifest.dependencies,
    "@martinshaw/header-core": coreTarballUrl,
  };
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  rmSync(tarball);
  run("tar", ["-czf", tarball, "-C", extractDir, "package"]);
  rmSync(extractDir, { recursive: true, force: true });
}

const tarballs = readdirSync(outDir).filter((file) => file.endsWith(".tgz")).sort();
const expected = packages.map((entry) => `${entry.file}-${version}.tgz`).sort();
if (tarballs.join("\n") !== expected.join("\n")) {
  console.error(`Unexpected release tarballs:\n${tarballs.join("\n")}`);
  process.exit(1);
}

for (const file of tarballs) {
  console.log(resolve(outDir, file));
}
