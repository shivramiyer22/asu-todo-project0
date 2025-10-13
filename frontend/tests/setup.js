import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  // Authenticated context
  authenticatedPage: async ({ page }, use) => {
    // Login before each test
    await page.goto('http://localhost:3000/login');
    await page.fill('[name="email"]', 'test.user1@gmail.com');
    await page.fill('[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('http://localhost:3000/');
    await use(page);
  }
});

export { expect };



