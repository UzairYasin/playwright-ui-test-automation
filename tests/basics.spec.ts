import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Part A - Automation Basics', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
  });

  test('1. Login with valid credentials - assert landing on inventory page', async ({
    page,
  }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    // Assert that we landed on inventory page by checking the URL and page title
    await expect(page).toHaveURL(/.*inventory/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('2. Login with invalid password - assert error message is visible', async () => {
    await loginPage.login('standard_user', 'wrong_password');
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBe(true);
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('password');
  });

  test('3. Add 2 items to cart - assert cart badge shows count 2', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addMultipleItemsToCart(2);
    const cartCount = await inventoryPage.getCartBadgeCount();
    expect(cartCount).toBe(2);
  });

  test('4. Complete checkout - assert "Thank you for your order!" is visible', async ({
    page,
  }) => {
    const checkoutPage = new CheckoutPage(page);
    const cartPage = new CartPage(page);

    // Login and add items
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addMultipleItemsToCart(1);

    // Go to cart
    await inventoryPage.goToCart();
    await cartPage.clickCheckout();

    // Fill checkout info
    await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');

    // Complete order
    await checkoutPage.completeOrder();

    // Assert success message
    const isSuccessVisible = await checkoutPage.isSuccessMessageVisible();
    expect(isSuccessVisible).toBe(true);
    const successText = await checkoutPage.getSuccessMessage();
    expect(successText).toContain('Thank you for your order');
  });

  test('5. Logout - open burger menu and click Logout - assert redirected to login page', async ({
    page,
  }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.logout();
    // Assert redirected to login page
    await expect(page).toHaveURL(/.*saucedemo/);
    await expect(page.locator('input[data-test="username"]')).toBeVisible();
  });

  test('6. Sort products by Price (Low to High) - assert first product price is lower than last', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.sortByPriceLowToHigh();

    const firstPrice = await inventoryPage.getFirstProductPrice();
    const lastPrice = await inventoryPage.getLastProductPrice();

    expect(firstPrice).toBeLessThan(lastPrice);
  });
});
