import { test, expect } from "@playwright/test";

test("a página inicial apresenta o Gabriel em inglês por padrão", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", { name: "Gabriel André", exact: true }),
  ).toBeVisible();
  await expect(page.locator("main")).toContainText("Computer Engineering");
  await expect(page.getByRole("link", { name: "LinkedIn" }).first()).toHaveAttribute(
    "href",
    /linkedin\.com/,
  );
  await expect(page.getByRole("link", { name: "GitHub" }).first()).toHaveAttribute(
    "href",
    /github\.com/,
  );
});

test("o seletor troca para português e mantém a escolha", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Português (Brasil)" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("main")).toContainText(
    "Engenharia da Computação",
  );

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("main")).toContainText(
    "Engenharia da Computação",
  );

  await page.getByRole("button", { name: "English" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("main")).toContainText("Computer Engineering");
});

test("a lista de projetos abre a página de um projeto", async ({ page }) => {
  await page.goto("/projetos");
  await page.getByRole("link", { name: "GenFit", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "My contribution" }),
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
