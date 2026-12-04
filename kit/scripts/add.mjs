#!/usr/bin/env node
// Copy kit components into another project.
//
//   npm run add -- button dialog --to ../my-app/src
//   npm run add -- blocks/pricing --to ../my-app/src --dry-run
//   npm run add -- --list
//
// Files keep their path under src/, e.g. components/ui/button.tsx.
// Imports use the "@/..." alias, so the target needs "@" pointing at its src folder.
import fs from "node:fs";
import path from "node:path";
import { SRC, listItems, resolve, itemId } from "./registry-lib.mjs";

const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const value = (f) => {
  const i = args.indexOf(f);
  return i >= 0 ? args[i + 1] : undefined;
};

if (flag("--list")) {
  let last = "";
  for (const item of listItems()) {
    if (item.collection !== last) console.log(`\n${(last = item.collection)}/`);
    console.log(`  ${item.name}`);
  }
  console.log("\nplus: tokens (design tokens), themes (accent/font/radius/canvas CSS), theme (lib/theme.ts helpers)");
  process.exit(0);
}

const to = value("--to");
const names = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--to");

if (!names.length || !to) {
  console.log("Usage: npm run add -- <name...> --to <target src dir> [--force] [--dry-run]");
  console.log("       npm run add -- --list");
  process.exit(1);
}

let resolved;
try {
  resolved = resolve(names);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
const { files, packages, missing } = resolved;
if (missing.length) {
  console.error(`Unknown: ${missing.join(", ")}. Run "npm run add -- --list" to see what exists.`);
  process.exit(1);
}

const target = path.resolve(process.cwd(), to);
const dry = flag("--dry-run");
const force = flag("--force");
let copied = 0;
let skipped = 0;

console.log(`${dry ? "Would copy" : "Copying"} into ${target}\n`);
for (const f of files) {
  const dest = path.join(target, f);
  const exists = fs.existsSync(dest);
  if (exists && !force) {
    console.log(`  skip   ${f}  (exists, use --force to overwrite)`);
    skipped++;
    continue;
  }
  console.log(`  ${exists ? "over" : "add "}   ${f}`);
  if (!dry) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(SRC, f), dest);
  }
  copied++;
}

console.log(`\n${copied} ${dry ? "to copy" : "copied"}, ${skipped} skipped.`);
// Pre-release packages (e.g. the UI SDK beta) must stay pinned: npm would otherwise save "^x.y.z-beta.n",
// which lets a later beta in. Print them on their own --save-exact line.
const isPre = (p) => /@[^@]*\d+\.\d+\.\d+-/.test(p);
const stable = packages.filter((p) => !isPre(p));
const pinned = packages.filter(isPre).map((p) => p.replace(/@\^|@~/, "@"));
if (packages.length) {
  console.log(`\nInstall:`);
  if (stable.length) console.log(`  npm i ${stable.join(" ")}`);
  if (pinned.length) console.log(`  npm i --save-exact ${pinned.join(" ")}`);
}
const usesSdk = files.some((f) => f.startsWith("components/sdk/"));
console.log(`
Then, once per project:
  1. In your main CSS file:   @import "tailwindcss";  @import "./styles/tokens.css";
  2. Point "@/*" at src/* in tsconfig paths and your bundler alias.
  3. Wrap the app in <TooltipProvider> if you use tooltips, and mount <Toaster /> for toasts.`);
if (usesSdk) {
  console.log(`  4. UI SDK (beta) items: put  @import "@ui-sdk/core/layer.css";  as the FIRST line of that CSS file
     (above tailwindcss), and keep the @ui-sdk versions pinned. React 19+ required.`);
}
