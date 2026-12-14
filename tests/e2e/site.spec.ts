import { test, expect } from "@playwright/test";

test("a página inicial apresenta o Gabriel e as redes", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Gabriel André", exact: true }),
  ).toBeVisible();
  await expect(page.locator("main")).toContainText(
    "Engenharia da Computação",
  );
  await expect(page.getByRole("link", { name: "LinkedIn" }).first()).toHaveAttribute(
    "href",
    /linkedin\.com/,
  );
  await expect(page.getByRole("link", { name: "GitHub" }).first()).toHaveAttribute(
    "href",
    /github\.com/,
  );
});

test("a lista de projetos abre a página de um projeto", async ({ page }) => {
  await page.goto("/projetos");
  await page.getByRole("link", { name: "GenFit", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Minha contribuição" }),
  ).toBeVisible();
  await expect(page.locator("figure img")).toBeVisible();
});

test("as páginas cabem na largura do celular", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const rota of ["/", "/sobre", "/experiencia", "/hobbies", "/projetos"]) {
    await page.goto(rota);
    const largura = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(largura, rota).toBe(320);
  }
});
