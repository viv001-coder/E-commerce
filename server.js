const http = require("http");
const fs = require("fs");
const path = require("path");

const rootDir = __dirname;
const port = process.env.PORT || 3000;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function send(res, statusCode, body, contentType) {
  res.writeHead(statusCode, { "Content-Type": contentType });
  res.end(body);
}

http
  .createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    let filePath = path.join(rootDir, urlPath === "/" ? "index.html" : urlPath);

    if (!path.extname(filePath)) {
      filePath = path.join(filePath, "index.html");
    }

    const normalizedPath = path.normalize(filePath);
    if (!normalizedPath.startsWith(rootDir)) {
      send(res, 403, "Forbidden", "text/plain; charset=utf-8");
      return;
    }

    fs.readFile(normalizedPath, (error, data) => {
      if (error) {
        send(res, 404, "404 - File not found", "text/plain; charset=utf-8");
        return;
      }

      const ext = path.extname(normalizedPath).toLowerCase();
      const contentType = mimeTypes[ext] || "application/octet-stream";
      send(res, 200, data, contentType);
    });
  })
  .listen(port, () => {
    console.log(`Local site running at http://localhost:${port}`);
  });
