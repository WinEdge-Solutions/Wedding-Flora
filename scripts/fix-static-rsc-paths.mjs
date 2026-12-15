import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");

/**
 * Next.js 16 static export on Windows emits nested `__next.<seg>/__PAGE__.txt` folders
 * instead of dot-joined `__next.<seg>.__PAGE__.txt` files expected by browser prefetches.
 */
function flattenNextPrefetchDirs(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      const files = [];
      const walk = (sub, parts) => {
        for (const item of fs.readdirSync(sub, { withFileTypes: true })) {
          const nextParts = [...parts, item.name];
          const itemPath = path.join(sub, item.name);
          if (item.isDirectory()) walk(itemPath, nextParts);
          else files.push({ src: itemPath, name: nextParts.join(".") });
        }
      };
      walk(fullPath, [entry.name]);
      for (const f of files) {
        fs.copyFileSync(f.src, path.join(dir, f.name));
      }
      fs.rmSync(fullPath, { recursive: true, force: true });
    } else {
      flattenNextPrefetchDirs(fullPath);
    }
  }
}

flattenNextPrefetchDirs(outDir);
