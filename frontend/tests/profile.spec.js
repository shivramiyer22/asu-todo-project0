import { test, expect } from './setup';

test.describe('Profile Management', () => {
  test('should display user profile', async ({ authenticatedPage: page }) => {
    await page.goto('http://localhost:3000/profile');
    
    // Verify profile info displays
    await expect(page.getByText('test.user1@gmail.com')).toBeVisible();
    await expect(page.getByText('Test User 1')).toBeVisible();
  });

  test('should update profile information', async ({ authenticatedPage: page }) => {
    await page.goto('http://localhost:3000/profile');
    
    // Click edit
    await page.click('text=Edit Profile');
    
    // Update name
    await page.fill('[name="full_name"]', 'Updated Name');
    
    // Save
    await page.click('button[type="submit"]:has-text("Save Changes")');
    
    // Verify update
    await expect(page.getByText('Updated Name')).toBeVisible();
  });
});



