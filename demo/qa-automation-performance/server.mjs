import { createServer } from "node:http";

const host = "127.0.0.1";
const port = Number(process.env.PORT || 4174);
const documents = new Map();

function sendJson(response, status, body) {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  response.end(JSON.stringify(body));
}

function errorBody(code, message) {
  return { error: { code, message } };
}

async function readBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  if (chunks.length === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return null;
  }
}

function documentFrom(body) {
  if (!body || typeof body !== "object") return null;
  const id = typeof body.id === "string" ? body.id.trim() : "";
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const type = typeof body.type === "string" ? body.type.trim() : "";
  if (!id || !title || !type) return null;
  return { id, title, type, content: body.content ?? null };
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://${host}:${port}`);
  const parts = url.pathname.split("/").filter(Boolean);

  if (request.method === "GET" && url.pathname === "/health") {
    return sendJson(response, 200, { status: "ok", service: "synthetic-document-api" });
  }

  if (request.method === "POST" && url.pathname === "/__shutdown") {
    sendJson(response, 202, { status: "shutting-down" });
    return shutdown();
  }

  if (parts[0] !== "api" || parts[1] !== "documents") {
    return sendJson(response, 404, errorBody("NOT_FOUND", "Route not found"));
  }

  if (request.method === "GET" && parts.length === 2) {
    return sendJson(response, 200, {
      data: [...documents.values()],
      meta: { count: documents.size },
    });
  }

  if (request.method === "POST" && parts.length === 2) {
    const body = await readBody(request);
    const document = documentFrom(body);
    if (!document) {
      return sendJson(
        response,
        400,
        errorBody("VALIDATION_ERROR", "id, title, and type are required"),
      );
    }
    if (documents.has(document.id)) {
      return sendJson(response, 409, errorBody("DUPLICATE_DOCUMENT", "Document already exists"));
    }
    documents.set(document.id, document);
    return sendJson(response, 201, { data: document });
  }

  const id = decodeURIComponent(parts[2] || "");
  if (!id || parts.length !== 3) {
    return sendJson(response, 404, errorBody("NOT_FOUND", "Document not found"));
  }

  if (request.method === "GET") {
    const document = documents.get(id);
    return document
      ? sendJson(response, 200, { data: document })
      : sendJson(response, 404, errorBody("DOCUMENT_NOT_FOUND", "Document not found"));
  }

  if (request.method === "DELETE") {
    if (!documents.has(id)) {
      return sendJson(response, 404, errorBody("DOCUMENT_NOT_FOUND", "Document not found"));
    }
    documents.delete(id);
    return sendJson(response, 200, { data: { id, deleted: true } });
  }

  return sendJson(response, 405, errorBody("METHOD_NOT_ALLOWED", "Method not allowed"));
});

server.listen(port, host, () => {
  console.log(`Synthetic document API listening on http://${host}:${port}`);
});

function shutdown() {
  server.closeAllConnections();
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
