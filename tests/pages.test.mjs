import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("home returns 200 and shows the under construction title", async () => {
  const response = await fetch(baseUrl);

  expect(response.status).toBe(200);
  expect(await response.text()).toContain("Em construção");
});

test("unknown address returns 404", async () => {
  const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);

  expect(response.status).toBe(404);
});
