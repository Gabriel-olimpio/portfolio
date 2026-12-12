import { expect, test } from "@playwright/test";
test("entra no laboratório e abre o computador", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".stage")).toHaveAttribute("data-motor", "pronto", {
    timeout: 30000,
  });
  await page.getByRole("button", { name: "Entrar no laboratório" }).click();
  await expect(
    page.getByRole("button", { name: "Usar computador" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Usar computador" }).press("Enter");
  await expect(page.getByRole("heading", { name: "GabrielOS" })).toBeVisible();
});
test("Snow, controles e saída do interior funcionam no celular", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Ver Snow de perto" }).click();
  await expect(page.getByRole("dialog")).toContainText("Snow");
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Ver Snow de perto" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Controles", exact: true }).click();
  await expect(page.getByRole("dialog")).toContainText("WASD");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Entrar no laboratório" }).click();
  await page.getByRole("button", { name: "Sair para a orla" }).click();
  await expect(
    page.getByRole("button", { name: "Entrar no laboratório" }),
  ).toBeVisible();
});
test("leitura continua disponível se o motor falhar ao carregar o personagem", async ({
  page,
}) => {
  await page.route("**/cidade/passos.png", (r) => r.abort());
  await page.goto("/");
  await expect(page.locator(".stage")).toHaveAttribute(
    "data-motor",
    "indisponivel",
    { timeout: 30000 },
  );
  await page.getByRole("link", { name: "Ver projetos", exact: true }).click();
  await expect(page).toHaveURL(/projetos(?:\?origem=laboratorio)?$/);
});
test("perda de contexto preserva os atalhos", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".stage")).toHaveAttribute("data-motor", "pronto", {
    timeout: 30000,
  });
  await page.locator(".motor canvas").dispatchEvent("contextlost");
  await expect(page.locator(".stage")).toHaveAttribute(
    "data-motor",
    "indisponivel",
  );
  await page
    .getByRole("link", { name: "Contato", exact: true })
    .first()
    .click();
  await expect(page.locator("#contato")).toBeInViewport();
});

test("continua no laboratório quando o motor termina de carregar", async ({
  page,
}) => {
  let liberar!: () => void;
  const espera = new Promise<void>((resolve) => {
    liberar = resolve;
  });
  let avisar!: () => void;
  const carregamento = new Promise<void>((resolve) => {
    avisar = resolve;
  });
  await page.route("**/_next/static/chunks/**/*.js", async (route) => {
    const resposta = await route.fetch();
    if ((await resposta.text()).includes("/cidade/passos.png")) {
      avisar();
      await espera;
    }
    await route.fulfill({ response: resposta });
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await carregamento;
  try {
    await page.getByRole("button", { name: "Entrar no laboratório" }).click();
    await expect(
      page.getByRole("button", { name: "Usar computador" }),
    ).toBeVisible();
  } finally {
    liberar();
  }
  await expect(page.locator(".stage")).toHaveAttribute("data-motor", "pronto");
  await page.getByRole("button", { name: "Usar computador" }).click();
  await expect(page).toHaveURL(/\/projetos\?origem=laboratorio$/);
});

test("mapa ampliado mantém o foco até sair", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Ampliar mapa" }).click();
  await page.getByRole("button", { name: "Controles", exact: true }).focus();
  await page.keyboard.press("Tab");
  await expect
    .poll(() =>
      page
        .locator(".expanded")
        .evaluate((el) => el.contains(document.activeElement)),
    )
    .toBe(true);
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Ampliar mapa" }),
  ).toBeFocused();
});

test("fechar Snow após interação manual devolve o foco ao mapa", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const palco = page.locator(".stage");
  await expect(palco).toHaveAttribute("data-motor", "pronto");
  const banco = page.getByRole("button", { name: "Ver Snow de perto" });
  await banco.click();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Controles", exact: true }).click();
  await page.keyboard.press("Escape");
  await palco.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toContainText("Snow");
  await page.keyboard.press("Escape");
  await expect(palco).toBeFocused();
});
test("quem entrou pelo computador volta ao laboratório após ler uma pasta", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Entrar no laboratório" }).click();
  await page.getByRole("button", { name: "Usar computador" }).click();
  await page.locator("#genfit").click();
  await page.getByRole("link", { name: "Voltar à pasta" }).click();
  await page.getByRole("link", { name: "Voltar ao laboratório" }).click();
  await expect(
    page.getByRole("button", { name: "Usar computador" }),
  ).toBeFocused();
});
