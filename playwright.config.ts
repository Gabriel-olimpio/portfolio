import { defineConfig } from '@playwright/test';
export default defineConfig({ testDir: './tests/e2e', timeout: 20000, expect: { timeout: 2500 }, workers: 2, use: { baseURL: 'http://127.0.0.1:3140', viewport: {width: 1280,height: 900} }, webServer: {command: 'npm run dev -- --hostname 127.0.0.1 --port 3140',url:'http://127.0.0.1:3140',reuseExistingServer:true,timeout:120000} });
