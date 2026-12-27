import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = Number(process.env.PORT) || 3000;
const OUT_DIR = path.resolve(process.cwd(), "out");
const RESUME_URL =
  "https://drive.google.com/file/d/1zPoU_TYWAA84uZKhkZo91gT70_AnCwlB/view?usp=sharing";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".vtt": "text/vtt; charset=utf-8",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function safeResolve(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const clean = decoded.replace(/\\/g, "/");
  const candidate = path.resolve(OUT_DIR, "." + clean);
  if (!candidate.startsWith(OUT_DIR)) return null;
  return candidate;
}

const server = http.createServer((req, res) => {
  const reqPath = (req.url || "/").split("?")[0];

  if (reqPath === "/resume" || reqPath === "/resume/") {
    res.writeHead(302, { Location: RESUME_URL });
    res.end();
    return;
  }

  let filePath = safeResolve(reqPath);
  if (!filePath) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    const idx = path.join(filePath, "index.html");
    if (fs.existsSync(idx)) {
      filePath = idx;
    }
  } else if (!fs.existsSync(filePath)) {
    const htmlAlt = filePath + ".html";
    const dirIdx = path.join(filePath, "index.html");
    if (fs.existsSync(htmlAlt)) {
      filePath = htmlAlt;
    } else if (fs.existsSync(dirIdx)) {
      filePath = dirIdx;
    } else {
      const notFound = path.join(OUT_DIR, "404.html");
      if (fs.existsSync(notFound)) {
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        fs.createReadStream(notFound).pipe(res);
        return;
      }
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const cache =
    ext === ".html"
      ? "no-cache, must-revalidate"
      : "public, max-age=3600";

  res.writeHead(200, {
    "Content-Type": contentType,
    "Cache-Control": cache,
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Static export server listening at http://localhost:${PORT}`);
  console.log(`Serving directory: ${OUT_DIR}`);
});
