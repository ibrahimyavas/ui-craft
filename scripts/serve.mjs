#!/usr/bin/env node
// Serves the plugin folder over http so the preview pages can load kit CSS by relative path.
//   node scripts/serve.mjs [port]      → http://localhost:4319/skills/ui-craft/build/preview/preview.html
//                                        http://localhost:4319/skills/ui-craft/motion/preview/motion-preview.html
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 4319);
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };

http
  .createServer((req, res) => {
    const url = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname);
    const file = path.normalize(path.join(ROOT, url === "/" ? "/skills/ui-craft/build/preview/preview.html" : url));
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end("not found");
      return;
    }
    res.writeHead(200, { "content-type": (TYPES[path.extname(file)] ?? "application/octet-stream") + "; charset=utf-8", "cache-control": "no-store" });
    fs.createReadStream(file).pipe(res);
  })
  .listen(PORT, "127.0.0.1", () => console.log(`ui-craft previews on http://localhost:${PORT}/`));
