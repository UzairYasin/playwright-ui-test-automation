# Sauce Demo - Playwright Test Automation

**Student:** M Uzair  
**Student ID:** SE-231080

## How to Run Tests

```bash
npm test
```

For more detailed execution options:
- Run specific test file: `npx playwright test tests/basics.spec.ts`
- Run with UI mode: `npx playwright test --ui`
- Run with headed browser: `npx playwright test --headed`

## Project Structure

- `pages/` - Page Object Model classes (LoginPage, InventoryPage, CartPage, CheckoutPage, BasePage)
- `tests/` - Test files (basics.spec.ts for Part A, login.spec.ts for Part B)
- `playwright.config.ts` - Playwright configuration
- `package.json` - Project dependencies

## Test Coverage

### Part A - Automation Basics (6 tests)
1. Login with valid credentials
2. Login with invalid password
3. Add 2 items to cart
4. Complete checkout
5. Logout
6. Sort products by price

### Part B - Page Object Model (2 tests)
1. Positive login test using LoginPage
2. Negative login test using LoginPage

## Application Credentials

- **URL:** https://www.saucedemo.com
- **Username:** standard_user
- **Password:** secret_sauce
