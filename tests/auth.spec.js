import { test, expect } from '@playwright/test';

test('user can register and log in', async ({ page }) => {
  const email = `e2e${Date.now()}@example.com`;
  const password = 'TestPass123!';

  await page.goto('http://localhost:5173/COMP229-Group-Project/register');

  await page.fill('input[name="firstName"]', 'Test');
  await page.fill('input[name="lastName"]', 'User');
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', password);
  await page.fill('input[name="confirmPassword"]', password);

  await page.getByRole('button', { name: /create account/i }).click();

  await expect(page.getByRole('status')).toContainText('Registration successful');

  await page.goto('http://localhost:5173/COMP229-Group-Project/login');

  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', password);

  await page.getByRole('button', { name: /login/i }).click();

  await expect(page).toHaveURL(/\/COMP229-Group-Project\/?$/);
});

test('user cannot log in with an incorrect password', async ({ page }) => {
  await page.goto('http://localhost:5173/COMP229-Group-Project/login');

  await page.fill('input[name="email"]', 'wronguser@example.com');
  await page.fill('input[name="password"]', 'WrongPassword123!');

  await page.getByRole('button', { name: /login/i }).click();

  await expect(page.getByRole('status')).toContainText(
    'Invalid email or password'
  );
});
test('dashboard page loads', async ({ page }) => {
  await page.goto('http://localhost:5173/COMP229-Group-Project/dashboard');

  await expect(page.locator('body')).not.toBeEmpty();
});
test('job tracker page loads', async ({ page }) => {
  await page.goto('http://localhost:5173/COMP229-Group-Project/jobs');

  await expect(page.locator('body')).not.toBeEmpty();
});

 test('appointments page loads', async ({ page }) => {
  await page.goto('http://localhost:5173/COMP229-Group-Project/appointments');

  await expect(page.locator('body')).not.toBeEmpty();
});