import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Part B - Page Object Model', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Positive - Login with valid credentials using LoginPage', async ({ page }) => {
    // Using LoginPage class - no direct locators in test
    await loginPage.login('standard_user', 'secret_sauce');

    // Assert successful login by checking inventory page
    await expect(page).toHaveURL(/.*inventory/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('Negative - Login with invalid credentials shows error using LoginPage', async () => {
    // Using LoginPage class - no direct locators in test
    await loginPage.login('standard_user', 'invalid_password');

    // Assert error message is visible
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBe(true);

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('password');
  });
});
