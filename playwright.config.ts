import { defineConfig } from "@playwright/test";
const producao = process.env.TESTAR_PRODUCAO === "1";
const porta = producao ? 3141 : 3140;
const baseURL = `http://127.0.0.1:${porta}`;

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 20000,
  workers: 2,
  use: {
    baseURL,
    viewport: { width: 1280, height: 900 },
  },
  webServer: {
    command: `npm run ${producao ? "start" : "dev"} -- --hostname 127.0.0.1 --port ${porta}`,
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120000,
  },
});
