import { test, expect } from "@playwright/test";

test("a página inicial abre em inglês por padrão", async ({ page }) => {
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

test("o seletor troca a página equivalente e mantém a escolha", async ({
  page,
}) => {
  await page.goto("/experiencia");
  await page.getByRole("link", { name: "Português (Brasil)" }).click();
  await expect(page).toHaveURL(/\/pt-br\/experiencia$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("main")).toContainText("Onde trabalhei");

  await page.goto("/");
  await page.waitForURL(/\/pt-br$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("main")).toContainText("Engenharia da Computação");

  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("as rotas espelhadas em português abrem o mesmo projeto", async ({
  page,
}) => {
  await page.goto("/pt-br/projetos/genfit");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(
    page.getByRole("heading", { name: "Minha contribuição" }),
  ).toBeVisible();
  await expect(page.locator("figure img")).toBeVisible();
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
  const rotas = [
    "/",
    "/sobre",
    "/experiencia",
    "/hobbies",
    "/projetos",
    "/pt-br",
    "/pt-br/sobre",
    "/pt-br/experiencia",
    "/pt-br/hobbies",
    "/pt-br/projetos",
  ];
  for (const rota of rotas) {
    await page.goto(rota);
    const largura = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(largura, rota).toBe(320);
  }
});
