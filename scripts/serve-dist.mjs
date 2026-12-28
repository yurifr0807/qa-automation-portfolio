import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distRoot = path.join(projectRoot, "dist");
const basePath = "/qa-automation-portfolio";
const port = Number(process.env.PORT ?? 4173);

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

function safePath(urlPath) {
  const pathname = decodeURIComponent(new URL(urlPath, "http://127.0.0.1").pathname);
  if (!pathname.startsWith(basePath)) return null;
  const relativePath = pathname.slice(basePath.length).replace(/^\/+/, "");
  const target = path.resolve(distRoot, relativePath);
  return target.startsWith(distRoot) ? target : null;
}

const server = createServer(async (request, response) => {
  try {
    const target = safePath(request.url ?? "/");
    if (!target) {
      response.writeHead(404).end("Not found");
      return;
    }

    let filePath = target;
    let statusCode = 200;
    try {
      const details = await stat(filePath);
      if (details.isDirectory()) filePath = path.join(filePath, "index.html");
    } catch {
      filePath = path.join(distRoot, "404.html");
      statusCode = 404;
    }

    const body = await readFile(filePath);
    response.writeHead(statusCode, {
      "content-type": contentTypes[path.extname(filePath)] ?? "application/octet-stream",
    });
    response.end(body);
  } catch {
    response.writeHead(500).end("Internal server error");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Serving dist at http://127.0.0.1:${port}${basePath}/`);
});
