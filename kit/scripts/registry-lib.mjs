// Shared by add.mjs and registry.mjs. Node built-ins only.
// Dependencies are read from each file's imports, so nothing is maintained by hand.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SRC = path.join(ROOT, "src");

/** Folders whose files can be added by name. Order decides which wins on a name clash. */
export const COLLECTIONS = ["ui", "elements", "blocks", "dashboard", "expressive", "sdk"];

/** Always copied: every component relies on these. */
export const BASE_FILES = ["lib/utils.ts", "styles/tokens.css", "hooks/use-reveal.ts"];

/** Assumed to exist in any React project, never added to the install line. */
const PEER = new Set(["react", "react-dom"]);

const EXTS = [".tsx", ".ts", ".css"];

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const versions = { ...pkg.dependencies, ...pkg.devDependencies };

const rel = (abs) => path.relative(SRC, abs).split(path.sep).join("/");

function withExt(p) {
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  for (const ext of EXTS) if (fs.existsSync(p + ext)) return p + ext;
  for (const ext of EXTS) if (fs.existsSync(path.join(p, "index" + ext))) return path.join(p, "index" + ext);
  return null;
}

/** Files that are support code, not items: data, types, hooks, helpers. */
const isSupport = (f) => /\.(data|types)\.ts$/.test(f) || /^use-/.test(f) || f.startsWith("_");

/** Every item that can be added, as { name, collection, group, file }. Walks sub-folders. */
export function listItems() {
  const items = [];
  const walk = (dir, collection, group) => {
    for (const f of fs.readdirSync(dir).sort()) {
      const abs = path.join(dir, f);
      if (fs.statSync(abs).isDirectory()) {
        if (!f.startsWith("_")) walk(abs, collection, group ? `${group}/${f}` : f);
        continue;
      }
      if (!/\.tsx?$/.test(f) || isSupport(f)) continue;
      items.push({ name: f.replace(/\.tsx?$/, ""), collection, group: group ?? "", file: rel(abs) });
    }
  };
  for (const c of COLLECTIONS) {
    const dir = path.join(SRC, "components", c);
    if (fs.existsSync(dir)) walk(dir, c, null);
  }
  return items;
}

/** Full id: "ui/button", "blocks/heroes/dark-launch-hero". */
export const itemId = (i) => [i.collection, i.group, i.name].filter(Boolean).join("/");

/** "button", "ui/button" or "blocks/heroes/dark-launch-hero" -> src-relative file path. */
export function findItem(name) {
  const special = { tokens: "styles/tokens.css", themes: "styles/themes.css", theme: "lib/theme.ts" };
  if (special[name]) return special[name];
  const items = listItems();
  const exact = items.find((i) => itemId(i) === name);
  if (exact) return exact.file;
  // short forms: unique name, or collection/name
  const matches = items.filter((i) => i.name === name || `${i.collection}/${i.name}` === name || itemId(i).endsWith("/" + name));
  if (matches.length === 1) return matches[0].file;
  if (matches.length > 1) throw new Error(`"${name}" is ambiguous: ${matches.map(itemId).join(", ")}`);
  return null;
}

const packageName = (spec) => (spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0]);

/** Parse one file's imports into local files and npm packages. */
function scan(file) {
  const abs = path.join(SRC, file);
  const code = fs.readFileSync(abs, "utf8");
  const local = new Set();
  const packages = new Set();
  const re = /(?:import|export)\s[^"'`]*?from\s*["']([^"']+)["']|import\s*["']([^"']+)["']|@import\s+["']([^"']+)["']/g;
  for (const m of code.matchAll(re)) {
    const spec = m[1] ?? m[2] ?? m[3];
    if (spec.startsWith("@/")) {
      const hit = withExt(path.join(SRC, spec.slice(2)));
      if (hit) local.add(rel(hit));
    } else if (spec.startsWith(".")) {
      const hit = withExt(path.resolve(path.dirname(abs), spec));
      if (hit) local.add(rel(hit));
    } else {
      const name = packageName(spec);
      if (!PEER.has(name)) packages.add(name);
    }
  }
  return { local: [...local], packages: [...packages] };
}

/** Resolve names to the full file closure and npm packages. */
export function resolve(names) {
  const files = new Set();
  const packages = new Set();
  const missing = [];
  const queue = [...BASE_FILES];

  for (const n of names) {
    const f = findItem(n);
    if (f) queue.push(f);
    else missing.push(n);
  }

  while (queue.length) {
    const f = queue.shift();
    if (files.has(f)) continue;
    files.add(f);
    const { local, packages: p } = scan(f);
    p.forEach((x) => packages.add(x));
    local.forEach((x) => !files.has(x) && queue.push(x));
  }
  // Peer dependencies a package needs installed next to it (not visible in imports).
  const COMPANIONS = { "@ui-sdk/react": ["@ui-sdk/core"] };
  for (const [pkg, extra] of Object.entries(COMPANIONS)) if (packages.has(pkg)) extra.forEach((x) => packages.add(x));

  return {
    files: [...files].sort(),
    packages: [...packages].sort().map((p) => (versions[p] ? `${p}@${versions[p]}` : p)),
    missing,
  };
}
