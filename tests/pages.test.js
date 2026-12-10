import { describe, expect, test } from "vitest";

import { BASE_URL } from "./base-url.js";

describe("páginas", () => {
  test("home retorna 200 e mostra 'Em construção'", async () => {
    const response = await fetch(BASE_URL);
    expect(response.status).toBe(200);
    expect(await response.text()).toMatch(/em constru(ç|&#xE7;)ão/i);
  });

  test("endereço inexistente retorna 404", async () => {
    const response = await fetch(`${BASE_URL}/nao-existe`);
    expect(response.status).toBe(404);
  });
});
