import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

test('test', async ({ page }) => {
  await page.goto('https://uat.thelifedao.io/app/sign-in');
  await page.getByRole('textbox', { name: 'Enter your email' }).fill(process.env.USER_EMAIL);
  await page.getByRole('textbox', { name: 'Enter your password' }).fill(process.env.USER_PASSWORD);
  await page.locator('form').getByRole('button', { name: 'Log In' }).click();
  await expect(page.getByRole('heading', { name: 'Logout' })).toBeVisible();
  await page.getByRole('heading', { name: 'Logout' }).click();
});
