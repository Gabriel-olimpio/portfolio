import { test, expect } from "@playwright/test";
test.use({ javaScriptEnabled: false });
test("a orla e os atalhos profissionais funcionam em HTML", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "Ver projetos", exact: true }),
  ).toHaveAttribute("href", "/projetos");
  await expect(
    page.getByRole("link", { name: "Contato", exact: true }).first(),
  ).toHaveAttribute("href", "/resumo#contato");
  await page
    .getByRole("link", { name: "Contato", exact: true })
    .first()
    .click();
  await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();
});

test("a apresentação profissional já aparece na orla", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".intro")).toContainText(
    "Engenharia da Computação",
  );
});
