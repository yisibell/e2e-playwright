import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  use: {
    browserName: 'chromium',
    baseURL: 'https://demo.playwright.dev/todomvc/',
    trace: 'retain-on-failure',
  },
})
