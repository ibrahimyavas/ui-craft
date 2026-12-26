#!/usr/bin/env node
// Deterministic checks for diagram mode SVGs (in .html, .svg, .tsx/.jsx). No dependencies.
//   node scripts/check-diagram.mjs <file> [more files]
// Exit code 1 when any error is found. Warnings do not fail.
import fs from "node:fs";
import path from "node:path";

const files = process.argv.slice(2);
if (!files.length) {
  console.log("Usage: node scripts/check-diagram.mjs <file.html|file.svg|file.tsx> [...]");
  process.exit(2);
}

const BUDGET = { nodes: 9, arrows: 12, accent: 2 };
const BANNED = [
  [/<filter\b/i, "SVG <filter> (shadows/glows are banned)"],
  [/\bfilter\s*=\s*["{]/i, "filter attribute (shadows/glows are banned)"],
  [/drop-shadow/i, "drop-shadow"],
  [/box-shadow/i, "box-shadow"],
  [/<(linear|radial)Gradient\b/i, "gradient inside a diagram"],
  [/feGaussianBlur/i, "blur"],
  [/writing-mode/i, "vertical text (writing-mode)"],
];

const attr = (tag, name) => {
  const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{\\s*["'\`]?([^}"'\`]*)["'\`]?\\s*\\})`, "i");
  const m = re.exec(tag);
  return m ? (m[1] ?? m[2] ?? m[3] ?? "").trim() : null;
};
const cls = (tag) => attr(tag, "class") ?? attr(tag, "className") ?? "";
const num = (v) => (v != null && /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : null);
const groupBody = (svg, name) => {
  const re = new RegExp(`<g\\b[^>]*(?:class|className)\\s*=\\s*["'{][^>]*\\b${name}\\b[^>]*>([\\s\\S]*?)</g>`, "i");
  return re.exec(svg)?.[1] ?? "";
};
const tags = (body, names) => [...body.matchAll(new RegExp(`<(${names})\\b[^>]*>`, "gi"))].map((m) => m[0]);

let failed = false;

for (const file of files) {
  const src = fs.readFileSync(file, "utf8");
  const svgs = [...src.matchAll(/<svg\b[\s\S]*?<\/svg>/gi)].map((m) => m[0]);
  console.log(`\n${path.basename(file)}: ${svgs.length} svg`);
  if (!svgs.length) { console.log("  ERROR no <svg> found"); failed = true; continue; }

  // duplicate ids across the whole file
  const ids = [...src.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]);
  const dupes = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];

  svgs.forEach((svg, n) => {
    const errors = [], warns = [];
    const open = /<svg\b[^>]*>/i.exec(svg)[0];
    const label = attr(open, "aria-labelledby");
    const hidden = attr(open, "aria-hidden") === "true";

    if (!hidden) {
      if (attr(open, "role") !== "img") errors.push('root <svg> needs role="img" (or aria-hidden="true" if decorative)');
      if (!label) errors.push("root <svg> needs aria-labelledby=\"<slug>-title <slug>-desc\"");
      const first = /<svg\b[^>]*>\s*(?:<!--[\s\S]*?-->\s*)*<([a-zA-Z]+)/.exec(svg)?.[1];
      if (first !== "title") errors.push(`<title> must be the first child (found <${first}>)`);
      const title = /<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(svg);
      if (title && title[1].trim().length > 60) warns.push(`title is ${title[1].trim().length} chars (keep ≤ 60)`);
      if (!/<desc\b/i.test(svg)) errors.push("missing <desc> (one sentence about the content)");
      for (const ref of (label ?? "").split(/\s+/).filter(Boolean)) {
        if (!ids.includes(ref)) errors.push(`aria-labelledby points to missing id "${ref}"`);
      }
      for (const bare of ["title", "desc"]) if (ids.includes(bare)) errors.push(`bare id "${bare}": prefix ids with the diagram slug`);
    }
    for (const d of dupes) if (svg.includes(`"${d}"`)) errors.push(`duplicate id "${d}" in the file`);

    const vb = (attr(open, "viewBox") ?? "").split(/[\s,]+/).map(Number);
    if (vb.length !== 4 || vb.some(Number.isNaN)) errors.push("root <svg> needs a numeric viewBox");
    const [vx, vy, vw, vh] = vb;

    for (const [re, what] of BANNED) if (re.test(svg)) errors.push(`banned: ${what}`);

    // raw colours instead of token classes
    const raw = [...svg.matchAll(/\b(fill|stroke)\s*=\s*["'{]\s*["']?(#[0-9a-f]{3,8}|rgba?\([^)]*\))/gi)].length;
    if (raw) warns.push(`${raw} raw colour attribute(s): use the dg-* classes so the diagram follows the theme`);

    // budget
    const nodeTags = tags(groupBody(svg, "dg-nodes"), "rect").filter((t) => /\bdg-node\b/.test(cls(t)));
    const arrowTags = tags(groupBody(svg, "dg-arrows"), "path|line|polyline").filter((t) => /\bdg-arrow\b/.test(cls(t)));
    const accent = nodeTags.filter((t) => /\bis-focal\b/.test(cls(t))).length + arrowTags.filter((t) => /\bis-main\b/.test(cls(t))).length;
    if (!nodeTags.length && !arrowTags.length) warns.push('no <g class="dg-nodes"> / <g class="dg-arrows"> groups found: budget and grid checks skipped');
    if (nodeTags.length > BUDGET.nodes) errors.push(`${nodeTags.length} nodes (budget ${BUDGET.nodes}): split into overview + detail`);
    if (arrowTags.length > BUDGET.arrows) errors.push(`${arrowTags.length} arrows (budget ${BUDGET.arrows})`);
    if (accent > BUDGET.accent) errors.push(`${accent} accent elements (is-focal + is-main; budget ${BUDGET.accent})`);

    // geometry: 4px grid, radius, inside viewBox
    for (const t of nodeTags) {
      const [x, y, w, h, rx] = ["x", "y", "width", "height", "rx"].map((k) => num(attr(t, k)));
      const off = [["x", x], ["y", y], ["width", w], ["height", h]].filter(([, v]) => v != null && v % 4 !== 0);
      if (off.length) errors.push(`node at (${x},${y}) off the 4px grid: ${off.map(([k, v]) => `${k}=${v}`).join(", ")}`);
      if (rx != null && rx > 10) warns.push(`node at (${x},${y}) has rx=${rx} (max 6 for nodes, 8 zones, 20 ovals)`);
      if (vb.length === 4 && x != null && w != null && (x < vx || y < vy || x + w > vx + vw || y + h > vy + vh)) {
        errors.push(`node at (${x},${y}) extends outside the viewBox`);
      }
    }
    for (const t of tags(svg, "text")) {
      const [x, y] = ["x", "y"].map((k) => num(attr(t, k)));
      if (vb.length === 4 && x != null && y != null && (x < vx || y < vy || x > vx + vw || y > vy + vh)) errors.push(`text at (${x},${y}) is outside the viewBox`);
    }

    console.log(`  svg #${n + 1}: ${nodeTags.length} nodes, ${arrowTags.length} arrows, ${accent} accent`);
    for (const e of errors) console.log(`    ERROR ${e}`);
    for (const w of warns) console.log(`    warn  ${w}`);
    if (!errors.length) console.log("    ok");
    if (errors.length) failed = true;
  });
}
process.exit(failed ? 1 : 0);
