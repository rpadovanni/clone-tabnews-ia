import { describe, expect, test } from "vitest";

import { BASE_URL } from "./base-url.js";

describe("GET /api/v1/status", () => {
  test("retorna data, versão, máximo e conexões abertas do banco", async () => {
    const response = await fetch(`${BASE_URL}/api/v1/status`);
    expect(response.status).toBe(200);

    const body = await response.json();
    expect(new Date(body.updated_at).toISOString()).toBe(body.updated_at);

    const { database } = body.dependencies;
    expect(database.version).toMatch(/^19\./);
    expect(database.max_connections).toBeGreaterThan(0);
    expect(database.opened_connections).toBeGreaterThanOrEqual(1);
  });
});

describe("GET /api/v1/status sem asserção", () => {
  test("chama a rota mas não verifica nada", async () => {
    await fetch(`${BASE_URL}/api/v1/status`);
  });
});
