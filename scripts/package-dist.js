import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { spawnSync } from "node:child_process";

const projectRoot = process.cwd();
const distDir = path.join(projectRoot, "dist");
const archivePath = path.join(projectRoot, "dist.zip");
const excludedDirs = process.argv
  .slice(2)
  .map((value) =>
    path.posix.normalize(
      value
        .trim()
        .replaceAll("\\", "/")
        .replace(/^\.\//, "")
        .replace(/\/+$/, ""),
    ),
  );

if (!fs.existsSync(distDir)) {
  console.error("dist directory not found. Run npm run build first.");
  process.exit(1);
}

const excludePatterns = [];
for (const directory of excludedDirs) {
  const resolvedDir = path.resolve(distDir, directory);
  const relativeDir = path.relative(distDir, resolvedDir);

  if (
    !directory ||
    directory === "." ||
    relativeDir.startsWith(`..${path.sep}`) ||
    relativeDir === ".." ||
    path.isAbsolute(relativeDir)
  ) {
    console.error(
      `Invalid dist directory to exclude: ${directory || "(empty)"}`,
    );
    process.exit(1);
  }

  if (!fs.existsSync(resolvedDir) || !fs.statSync(resolvedDir).isDirectory()) {
    console.error(`Directory not found in dist: ${directory}`);
    process.exit(1);
  }

  excludePatterns.push(`${directory}/`, `${directory}/*`);
}

if (fs.existsSync(archivePath)) {
  fs.unlinkSync(archivePath);
}

const result = spawnSync(
  "zip",
  [
    "-r",
    "-X",
    archivePath,
    ".",
    "-x",
    "*.DS_Store",
    "*__MACOSX*",
    ...excludePatterns,
  ],
  {
    cwd: distDir,
    stdio: "inherit",
  },
);

if (result.error) {
  console.error(`Could not create dist.zip: ${result.error.message}`);
  process.exit(1);
}

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

console.log(`Created ${archivePath}`);
if (excludedDirs.length > 0) {
  console.log(`Excluded from archive: ${excludedDirs.join(", ")}`);
}
