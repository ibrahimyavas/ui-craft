#!/usr/bin/env node
// Builds the uploadable packages from skills/ui-craft into dist/. No dependencies (Node 22.2+).
//   node tools/package.mjs
//   dist/ui-craft-chatgpt.zip  full skill, one top-level folder
//   dist/ui-craft-gemini.zip   light skill without the kit, SKILL.md at the top, only file types the Gemini app accepts
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILL = path.join(REPO, "skills", "ui-craft");
const tracked = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard", "."], { cwd: SKILL, encoding: "utf8" })
  .split("\0").filter((f) => f && fs.existsSync(path.join(SKILL, f))).sort();
const read = (f) => fs.readFileSync(path.join(SKILL, f));
const base = tracked.filter((f) => !f.startsWith("evals/"));

// Full package: without tests and without the kit's own preview app.
const full = base
  .filter((f) => !/^kit\/(src\/playground\/|index\.html|vite\.config|tsconfig|public\/)/.test(f))
  .map((f) => [`ui-craft/${f}`, read(f)]);

// Light package.
const KEEP = {
  "kit/THIRD_PARTY_LICENSES.md": "kit/THIRD_PARTY_LICENSES.md",
  "kit/src/styles/tokens.css": "kit/src/styles/tokens.css",
  "kit/src/components/expressive/hero-motion.css": "kit/src/components/expressive/hero-motion.css",
  "kit/src/lib/motion.ts": "kit/src/lib/motion.txt",
  "kit/src/lib/theme.ts": "kit/src/lib/theme.txt",
  "kit/src/lib/fonts.ts": "kit/src/lib/fonts.txt",
  "kit/src/hooks/use-view-transition.ts": "kit/src/hooks/use-view-transition.txt",
};
const DROP = new Set(["scripts/build-catalog.mjs", "build/references/kit-catalog.md", "effects/references/kit-parts.md", "build/references/sdk-components.md"]);
const light = [];
for (const f of base) {
  if (DROP.has(f) || (f.startsWith("kit/") && !KEEP[f])) continue;
  const name = KEEP[f] ?? f.replace(/\.mjs$/, ".js");
  let data = read(f);
  if (/\.(md|js|mjs)$/.test(f)) {
    let text = data.toString("utf8").replace(/(scripts\/(?:contrast|palette-to-theme|check-diagram|serve))\.mjs/g, "$1.js");
    for (const [from, to] of Object.entries(KEEP)) text = text.replaceAll(from, to);
    data = Buffer.from(text);
  }
  light.push([name, data]);
}
light.push(["scripts/package.json", Buffer.from('{ "type": "module" }\n')]);
light.push(["LICENSE.txt", fs.readFileSync(path.join(REPO, "LICENSE"))]);
full.push(["ui-craft/LICENSE.txt", fs.readFileSync(path.join(REPO, "LICENSE"))]);

const GEMINI_OK = /\.(md|txt|css|html|js|json|svg|png|jpg|webp)$/;
const bad = light.filter(([f]) => !GEMINI_OK.test(f)).map(([f]) => f);
if (bad.length) throw new Error(`Not accepted by the Gemini app: ${bad.join(", ")}`);
if (full.length > 500) throw new Error(`${full.length} files; OpenAI allows 500 per skill`);

function zip(files) {
  const parts = [], dir = [];
  let offset = 0;
  for (const [name, data] of files) {
    const n = Buffer.from(name), body = zlib.deflateRawSync(data, { level: 9 });
    const h = Buffer.alloc(26); // fields shared by the local and the central header
    h.writeUInt16LE(20, 0); h.writeUInt16LE(0x0800, 2); h.writeUInt16LE(8, 4);
    h.writeUInt16LE(0, 6); h.writeUInt16LE(0x5c21, 8); // fixed date (2026-01-01), so equal input gives an equal zip
    h.writeUInt32LE(zlib.crc32(data), 10); h.writeUInt32LE(body.length, 14); h.writeUInt32LE(data.length, 18);
    h.writeUInt16LE(n.length, 22);
    parts.push(Buffer.from("PK\x03\x04", "latin1"), h, n, body);
    const tail = Buffer.alloc(14); tail.writeUInt32LE(offset, 10);
    dir.push(Buffer.from("PK\x01\x02\x14\x00", "latin1"), h, tail, n);
    offset += 30 + n.length + body.length;
  }
  const central = Buffer.concat(dir), end = Buffer.alloc(22);
  end.write("PK\x05\x06", 0, "latin1"); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(central.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, central, end]);
}

fs.mkdirSync(path.join(REPO, "dist"), { recursive: true });
for (const [name, files] of [["chatgpt", full], ["gemini", light]]) {
  const out = zip(files);
  fs.writeFileSync(path.join(REPO, "dist", `ui-craft-${name}.zip`), out);
  console.log(`dist/ui-craft-${name}.zip  ${files.length} files, ${(out.length / 1024).toFixed(0)} KB`);
}
