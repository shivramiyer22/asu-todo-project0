import { test, expect } from './setup';

test.describe('Navigation & UI', () => {
  test('should navigate between pages', async ({ authenticatedPage: page }) => {
    // Dashboard
    await page.click('text=Dashboard');
    expect(page.url()).toContain('/');
    
    // Profile
    await page.click('text=Profile');
    await page.waitForURL('**/profile');
    expect(page.url()).toContain('/profile');
  });

  test('should display navbar correctly', async ({ authenticatedPage: page }) => {
    // Verify logo
    await expect(page.getByText('TODO App')).toBeVisible();
    
    // Verify user menu
    await expect(page.getByText('Test User 1')).toBeVisible();
  });

  test('should be responsive', async ({ authenticatedPage: page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Verify mobile menu button visible
    await expect(page.locator('[aria-label="Mobile menu"]')).toBeVisible();
  });
});



