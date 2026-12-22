#!/usr/bin/env node
/**
 * Nitro's Vercel output bundles the PGLite JS, but the WASM filesystem images
 * stay next to the package unless they are copied beside the server module.
 * The embedded fallback looks up `./pglite.data`, `./pglite.wasm`, and
 * `./initdb.wasm` relative to `_libs/electric-sql__pglite.mjs`.
 *
 * Hosted Postgres (`DATABASE_URL`) does not load these files. The copy keeps
 * the no-database production preview and any fallback deploy working.
 */
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = join(root, "node_modules/@electric-sql/pglite/dist");
const targetDir = join(root, ".vercel/output/functions/__server.func/_libs");
const files = ["pglite.data", "pglite.wasm", "initdb.wasm"];

if (!existsSync(targetDir)) {
  console.log("[pglite] no Vercel server output — skipping asset copy.");
  process.exit(0);
}

mkdirSync(targetDir, { recursive: true });
for (const file of files) {
  const from = join(sourceDir, file);
  if (!existsSync(from)) {
    console.error(`[pglite] missing ${from}`);
    process.exit(1);
  }
  copyFileSync(from, join(targetDir, file));
  console.log(`[pglite] copied ${file}`);
}
