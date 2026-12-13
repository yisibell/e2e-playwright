import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    browserName: 'chromium',
    baseURL: 'https://demo.playwright.dev/todomvc/',
    trace: 'retain-on-failure',
  },
})
