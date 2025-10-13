import { test, expect } from '@playwright/test';

test.describe('Frontend Error Handling', () => {
  test('should show proper error message for non-existent user login', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    
    // Try to login with non-existent user
    await page.fill('[name="email"]', 'nonexistent@example.com');
    await page.fill('[name="password"]', 'WrongPassword');
    await page.click('button[type="submit"]');
    
    // Should show error toast with helpful message
    await expect(page.getByText(/invalid email or password/i)).toBeVisible();
    
    // Check that the error message suggests signing up
    await expect(page.getByText(/sign up for a new account/i)).toBeVisible();
  });

  test('should show detailed error message for signup failure', async ({ page }) => {
    await page.goto('http://localhost:3000/signup');
    
    // Try to signup with invalid data
    await page.fill('[name="fullName"]', 'Test User');
    await page.fill('[name="email"]', 'invalid-email');
    await page.fill('[name="password"]', '123');
    await page.fill('[name="confirmPassword"]', '456');
    await page.click('button[type="submit"]');
    
    // Should show validation errors
    await expect(page.getByText(/invalid email address/i)).toBeVisible();
    await expect(page.getByText(/password must be at least 6 characters/i)).toBeVisible();
    await expect(page.getByText(/passwords do not match/i)).toBeVisible();
  });

  test('should redirect to login when accessing protected route', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    
    // Should redirect to login
    await page.waitForURL('http://localhost:3000/login');
    expect(page.url()).toBe('http://localhost:3000/login');
  });

  test('should show loading state during authentication', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    
    // Fill form and submit
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="password"]', 'password');
    await page.click('button[type="submit"]');
    
    // Should show loading state
    await expect(page.getByText('Signing In...')).toBeVisible();
  });

  test('should display signup form correctly', async ({ page }) => {
    await page.goto('http://localhost:3000/signup');
    
    // Verify form elements are present
    await expect(page.getByText('Create Account')).toBeVisible();
    await expect(page.locator('[name="fullName"]')).toBeVisible();
    await expect(page.locator('[name="email"]')).toBeVisible();
    await expect(page.locator('[name="password"]')).toBeVisible();
    await expect(page.locator('[name="confirmPassword"]')).toBeVisible();
    await expect(page.getByText('Create Account')).toBeVisible();
  });

  test('should display login form correctly', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    
    // Verify form elements are present
    await expect(page.getByText('Sign In')).toBeVisible();
    await expect(page.locator('[name="email"]')).toBeVisible();
    await expect(page.locator('[name="password"]')).toBeVisible();
    await expect(page.getByText('Sign In')).toBeVisible();
  });

  test('should navigate between login and signup pages', async ({ page }) => {
    // Start at login
    await page.goto('http://localhost:3000/login');
    
    // Click signup link
    await page.click('text=Sign up here');
    await page.waitForURL('http://localhost:3000/signup');
    
    // Click login link
    await page.click('text=Sign in here');
    await page.waitForURL('http://localhost:3000/login');
  });
});



