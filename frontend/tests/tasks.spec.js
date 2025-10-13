import { test, expect } from './setup';

test.describe('Task Management', () => {
  test('should create a new task', async ({ authenticatedPage: page }) => {
    // Click new task button
    await page.click('text=New Task');
    
    // Fill form
    await page.fill('[name="title"]', 'Test Task');
    await page.fill('[name="description"]', 'Test Description');
    await page.selectOption('[name="priority"]', 'high');
    await page.fill('[name="deadline"]', '2025-12-31');
    
    // Add label
    await page.fill('input[placeholder="Label name"]', 'Test Label');
    await page.click('button:has-text("Add")');
    
    // Submit
    await page.click('button[type="submit"]:has-text("Create Task")');
    
    // Verify task appears
    await expect(page.getByText('Test Task')).toBeVisible();
    await expect(page.getByText('Test Description')).toBeVisible();
  });

  test('should edit an existing task', async ({ authenticatedPage: page }) => {
    // Find and click edit button on first task
    await page.click('button[aria-label="Edit task"]').first();
    
    // Modify title
    await page.fill('[name="title"]', 'Updated Task Title');
    
    // Submit
    await page.click('button[type="submit"]:has-text("Update Task")');
    
    // Verify update
    await expect(page.getByText('Updated Task Title')).toBeVisible();
  });

  test('should delete a task', async ({ authenticatedPage: page }) => {
    const taskTitle = 'Task to Delete';
    
    // Create task first
    await page.click('text=New Task');
    await page.fill('[name="title"]', taskTitle);
    await page.click('button[type="submit"]:has-text("Create Task")');
    
    // Delete task
    await page.click(`button[aria-label="Delete task"]:near(:text("${taskTitle}"))`);
    
    // Verify task is gone
    await expect(page.getByText(taskTitle)).not.toBeVisible();
  });

  test('should toggle task completion', async ({ authenticatedPage: page }) => {
    // Click checkbox on first incomplete task
    await page.click('input[type="checkbox"]').first();
    
    // Verify success toast
    await expect(page.getByText(/marked as complete/i)).toBeVisible();
  });

  test('should filter tasks by priority', async ({ authenticatedPage: page }) => {
    // Select high priority filter
    await page.selectOption('[aria-label="Priority filter"]', 'high');
    
    // Verify only high priority tasks visible
    const tasks = await page.$$('[data-priority="high"]');
    expect(tasks.length).toBeGreaterThan(0);
  });

  test('should search tasks', async ({ authenticatedPage: page }) => {
    // Enter search term
    await page.fill('input[placeholder*="Search"]', 'urgent');
    
    // Verify filtered results
    await expect(page.getByText(/urgent/i)).toBeVisible();
  });
});



