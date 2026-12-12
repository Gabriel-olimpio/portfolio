import { test, expect } from "@playwright/test";
test("um clique abre o GabrielOS com os três destaques em ordem", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Ver projetos", exact: true }).click();
  await expect(page.getByRole("heading", { name: "GabrielOS" })).toBeVisible();
  await expect(page.locator(".folders h2")).toHaveText([
    "GenFit",
    "Sistema de Reserva de Salas",
    "BarberAlgo",
  ]);
  await page.locator("#genfit").press("Enter");
  await expect(
    page.getByRole("heading", { name: "Minha contribuição" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Voltar à pasta" }).click();
  await expect(page.locator("#genfit")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "GenFit", exact: true }),
  ).toBeVisible();
  await page.goBack();
  await expect(page.locator("#genfit")).toBeFocused();
});
test("pasta compartilhável cabe no celular e chega ao contato", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/projetos/genfit");
  await expect(
    page.getByRole("heading", { name: "Minha contribuição" }),
  ).toBeVisible();
  await expect(page.locator("figure img")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await page
    .getByRole("link", { name: "Contato", exact: true })
    .first()
    .click();
  await expect(page.locator("#contato")).toBeInViewport();
  expect((await page.goto("/projetos/projeto-inexistente"))?.status()).toBe(
    404,
  );
});
