// @ts-check
const { test: setup } = require('@playwright/test');
require('dotenv').config();

const AUTH_FILE = 'playwright/.auth/user.json';
const ADMIN_AUTH_FILE = 'playwright/.auth/admin.json';

/**
 * Authentication setup — runs before all browser test projects.
 * Saves authenticated browser state to storageState files.
 * Tests reuse this state so they don't need to log in every time.
 *
 * Usage in playwright.config.js:
 *   { name: 'setup', testMatch: '*.setup.js' }
 *   { name: 'chromium', dependencies: ['setup'], use: { storageState: AUTH_FILE } }
 */

setup('authenticate as user', async ({ page }) => {
  const email = process.env.TEST_USER_EMAIL;
  const password = process.env.TEST_USER_PASSWORD;

  if (!email || !password) {
    throw new Error(
      'TEST_USER_EMAIL and TEST_USER_PASSWORD must be set in .env file'
    );
  }

  await page.goto('/login');
  await page.getByLabel(/email/i).fill(email);
  await page.getByLabel(/password/i).fill(password);
  await page.getByRole('button', { name: /log\s*in|sign\s*in|submit/i }).click();

  // Wait for successful login — URL should change away from login page
  await page.waitForURL('**/!(login|signin|sign-in)', {
    waitUntil: 'networkidle',
  });

  // Save authenticated state
  await page.context().storageState({ path: AUTH_FILE });
});

setup('authenticate as admin', async ({ page }) => {
  const email = process.env.TEST_ADMIN_EMAIL;
  const password = process.env.TEST_ADMIN_PASSWORD;

  // Admin auth is optional — skip if credentials not provided
  if (!email || !password) {
    setup.skip();
    return;
  }

  await page.goto('/login');
  await page.getByLabel(/email/i).fill(email);
  await page.getByLabel(/password/i).fill(password);
  await page.getByRole('button', { name: /log\s*in|sign\s*in|submit/i }).click();

  await page.waitForURL('**/!(login|signin|sign-in)', {
    waitUntil: 'networkidle',
  });

  await page.context().storageState({ path: ADMIN_AUTH_FILE });
});
