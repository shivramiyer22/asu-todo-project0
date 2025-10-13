import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should signup a new user', async ({ page }) => {
    await page.goto('http://localhost:3000/signup');
    
    const timestamp = Date.now();
    await page.fill('[name="fullName"]', 'Test User');
    await page.fill('[name="email"]', `test${timestamp}@example.com`);
    await page.fill('[name="password"]', 'Test123!');
    await page.fill('[name="confirmPassword"]', 'Test123!');
    
    await page.click('button[type="submit"]');
    
    // Should redirect to login
    await page.waitForURL('http://localhost:3000/login');
    expect(page.url()).toBe('http://localhost:3000/login');
  });

  test('should login with valid credentials', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    
    await page.fill('[name="email"]', 'test.user1@gmail.com');
    await page.fill('[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    
    // Should redirect to dashboard
    await page.waitForURL('http://localhost:3000/');
    expect(page.url()).toBe('http://localhost:3000/');
  });

  test('should show error with invalid credentials', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    
    await page.fill('[name="email"]', 'wrong@example.com');
    await page.fill('[name="password"]', 'WrongPassword');
    await page.click('button[type="submit"]');
    
    // Should show error toast
    await expect(page.getByText(/invalid email or password/i)).toBeVisible();
  });

  test('should logout successfully', async ({ page }) => {
    // Login first
    await page.goto('http://localhost:3000/login');
    await page.fill('[name="email"]', 'test.user1@gmail.com');
    await page.fill('[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('http://localhost:3000/');
    
    // Logout
    await page.click('[aria-label="User menu"]');
    await page.click('text=Sign Out');
    
    // Should redirect to login
    await page.waitForURL('http://localhost:3000/login');
    expect(page.url()).toBe('http://localhost:3000/login');
  });

  test('should redirect to login when accessing protected route', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    // Should redirect to login
    await page.waitForURL('http://localhost:3000/login');
    expect(page.url()).toBe('http://localhost:3000/login');
  });
});



