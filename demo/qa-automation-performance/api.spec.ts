import { test, expect } from "@playwright/test";

const idFor = (name: string) => `qa-demo-${name}`;
const documentFor = (id: string) => ({ id, title: `Documento ${id}`, type: "report" });

test.describe("synthetic document API", () => {
  test("returns a healthy service status", async ({ request }) => {
    const response = await request.get("/health");
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ status: "ok", service: "synthetic-document-api" });
  });

  test("creates a valid document and validates its JSON contract", async ({ request }) => {
    const id = idFor("create");
    const response = await request.post("/api/documents", { data: documentFor(id) });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toEqual({ data: { ...documentFor(id), content: null } });
    await request.delete(`/api/documents/${id}`);
  });

  test("rejects missing required fields", async ({ request }) => {
    const response = await request.post("/api/documents", { data: { title: "Incomplete" } });
    expect(response.status()).toBe(400);
    expect(await response.json()).toEqual({
      error: { code: "VALIDATION_ERROR", message: "id, title, and type are required" },
    });
  });

  test("lists and reads an existing document", async ({ request }) => {
    const id = idFor("read");
    await request.post("/api/documents", { data: documentFor(id) });
    const listResponse = await request.get("/api/documents");
    expect(listResponse.status()).toBe(200);
    const list = await listResponse.json();
    expect(list.meta).toEqual({ count: 1 });
    expect(list.data).toContainEqual({ ...documentFor(id), content: null });
    const readResponse = await request.get(`/api/documents/${id}`);
    expect(readResponse.status()).toBe(200);
    expect((await readResponse.json()).data.id).toBe(id);
    await request.delete(`/api/documents/${id}`);
  });

  test("returns a meaningful 404 for an unknown document", async ({ request }) => {
    const response = await request.get(`/api/documents/${idFor("missing")}`);
    expect(response.status()).toBe(404);
    expect(await response.json()).toEqual({
      error: { code: "DOCUMENT_NOT_FOUND", message: "Document not found" },
    });
  });

  test("deletes an existing document and confirms the result", async ({ request }) => {
    const id = idFor("delete");
    await request.post("/api/documents", { data: documentFor(id) });
    const deleteResponse = await request.delete(`/api/documents/${id}`);
    expect(deleteResponse.status()).toBe(200);
    expect(await deleteResponse.json()).toEqual({ data: { id, deleted: true } });
    expect((await request.get(`/api/documents/${id}`)).status()).toBe(404);
  });

  test("executes an independent create, query, and delete flow", async ({ request }) => {
    const id = idFor("flow");
    const create = await request.post("/api/documents", {
      data: { ...documentFor(id), content: { source: "synthetic" } },
    });
    expect(create.status()).toBe(201);
    expect((await request.get(`/api/documents/${id}`)).status()).toBe(200);
    const deleted = await request.delete(`/api/documents/${id}`);
    expect(deleted.status()).toBe(200);
    expect((await request.get(`/api/documents/${id}`)).status()).toBe(404);
  });
});
