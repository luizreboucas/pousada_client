import { defineConfig, devices } from '@playwright/test';

const integrated = ['E2E_EMAIL', 'E2E_PASSWORD', 'E2E_TENANT_ID', 'E2E_PROPERTY_ID']
  .every((key) => Boolean(process.env[key]));
const requestedPort = process.env.E2E_PORT;
if (requestedPort && (!/^\d{4,5}$/.test(requestedPort) || Number(requestedPort) > 65535)) {
  throw new Error('E2E_PORT deve ser uma porta TCP válida com 4 ou 5 dígitos.');
}
const port = requestedPort ? Number(requestedPort) : integrated ? 3000 : 4317;
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: './e2e',
  use: { baseURL, channel: 'chromium' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'celular', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npm exec vite -- --host localhost --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
