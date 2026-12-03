import { defineConfig } from '@playwright/test'

// Local runs use the installed Chrome by default, so `npm test` works without
// downloading a 200 MB browser. CI keeps Playwright's bundled Chromium.
const browserChannel = process.env.PLAYWRIGHT_CHANNEL ?? (process.env.CI ? undefined : 'chrome')

// The shared page is tested against the production bundle by default: it is
// several times faster than Vite's unbundled dev server and matches what
// recipients actually download. Set PLAYWRIGHT_DEV=1 to test against dev.
const useDevServer = Boolean(process.env.PLAYWRIGHT_DEV)
const webServerCommand = useDevServer
  ? 'npm run dev -- --host 127.0.0.1 --port 4173'
  : 'npm run build && npm run preview -- --host 127.0.0.1 --port 4173'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
    ...(browserChannel ? { channel: browserChannel } : {}),
  },
  webServer: {
    command: webServerCommand,
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
})
