import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const root = process.cwd();
const appDir = path.join(root, "app");
const apiDir = path.join(appDir, "api");
const backupDir = path.join(root, ".tmp-api-export-backup");
const outDir = path.join(root, "out");
const nextDir = path.join(root, ".next");

function restoreApi() {
  if (fs.existsSync(backupDir) && !fs.existsSync(apiDir)) {
    fs.renameSync(backupDir, apiDir);
  }
}

/**
 * Next.js 16.5 static export uses path.relative() which emits Windows backslashes
 * for nested __next.* RSC segment paths, creating `__next.dir/__PAGE__.txt`
 * subdirectories instead of dotted `__next.dir.__PAGE__.txt` filenames.
 * Flattening those on Windows guarantees parity with Linux (GitHub Actions).
 */
function flattenWindowsSegmentDirs(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      const files = [];
      const walk = (sub, parts) => {
        for (const item of fs.readdirSync(sub, { withFileTypes: true })) {
          const nextPath = path.join(sub, item.name);
          if (item.isDirectory()) {
            walk(nextPath, [...parts, item.name]);
          } else {
            files.push({ src: nextPath, flatName: `${parts.join(".")}.${item.name}` });
          }
        }
      };
      walk(full, [entry.name]);
      for (const f of files) {
        fs.copyFileSync(f.src, path.join(dir, f.flatName));
      }
      fs.rmSync(full, { recursive: true, force: true });
    } else {
      flattenWindowsSegmentDirs(full);
    }
  }
}

restoreApi();

try {
  // Remove stale dynamic .next/types cache before static export
  fs.rmSync(path.join(nextDir, "types"), { recursive: true, force: true });
  fs.rmSync(outDir, { recursive: true, force: true });

  if (fs.existsSync(apiDir)) {
    fs.renameSync(apiDir, backupDir);
  }

  execSync("npx next build", {
    cwd: root,
    stdio: "inherit",
    env: {
      ...process.env,
      GITHUB_PAGES: "true",
    },
  });

  if (fs.existsSync(outDir)) {
    flattenWindowsSegmentDirs(outDir);
    fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");
  }
} finally {
  restoreApi();
}
