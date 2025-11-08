import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://uat.thelifedao.io/app/sign-up?lang=en');
  await page.getByRole('textbox', { name: 'Invite code/link' }).fill('UkfKjK');
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByRole('textbox', { name: 'Enter your email' }).fill('doublezero45@gmail.com');
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('Homecoming300.');
  await page.getByRole('textbox', { name: 'Repeat Password' }).fill('Homecoming300.');
  await page.getByRole('button', { name: 'Sign Up' }).click();
  await expect(page.getByText('A verification link sent to:')).toBeVisible();
});



