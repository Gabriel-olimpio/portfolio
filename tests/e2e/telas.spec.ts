import { test, expect } from "@playwright/test";

for (const width of [320, 768, 1024, 1440]) {
  test("percurso público em " + width + " px", async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator(".stage")).toHaveAttribute(
      "data-motor",
      "pronto",
      { timeout: 15000 },
    );
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".folder")).toHaveCount(3);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.screenshot({
      path: info.outputPath("orla.png"),
      fullPage: true,
    });
    await page.getByRole("link", { name: "Ver projetos", exact: true }).click();
    await page.locator("#reserva-de-salas").click();
    await expect(
      page.getByRole("heading", { name: "Minha contribuição" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Falar com Gabriel" }).click();
    await expect(page.locator("#contato a").first()).toBeInViewport();
  });
}
