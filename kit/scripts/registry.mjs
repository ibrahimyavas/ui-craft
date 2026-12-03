#!/usr/bin/env node
// Writes registry.json: every addable item with its files and npm packages.
// It is generated from imports, so run `npm run registry` after adding components.
import fs from "node:fs";
import path from "node:path";
import { ROOT, BASE_FILES, listItems, resolve, itemId } from "./registry-lib.mjs";

const base = resolve([]);
const items = {};
for (const item of listItems()) {
  const r = resolve([itemId(item)]);
  items[itemId(item)] = {
    files: r.files.filter((f) => !base.files.includes(f)),
    packages: r.packages.filter((p) => !base.packages.includes(p)),
  };
}

const registry = { base: { files: BASE_FILES, packages: base.packages }, items };
fs.writeFileSync(path.join(ROOT, "registry.json"), JSON.stringify(registry, null, 2) + "\n");
console.log(`registry.json: ${Object.keys(items).length} items`);
