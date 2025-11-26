const { test, expect } = require('@playwright/test');

test('register and login flow', async ({ page }) => {
  const base = process.env.E2E_BASE_URL || 'http://localhost:5173';
  const email = `e2e+${Date.now()}@example.com`;
  await page.goto(`${base}/register`);
  await page.fill('input[name="username"]', 'e2e_user');
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', 'password123');
  await page.selectOption('select[name="role"]', 'waiter');
  await page.click('button[type="submit"]');
  // after successful register should redirect to login
  await page.waitForURL(`${base}/login`, { timeout: 5000 });

  // login
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  // expect redirect to waiter or admin
  await page.waitForURL(/.*\/(waiter|admin)/, { timeout: 5000 });
  expect(page.url()).toMatch(/\/(waiter|admin)$/);
});
