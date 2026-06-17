import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private baseURL = 'https://www.saucedemo.com';
  private usernameInput = 'input[data-test="username"]';
  private passwordInput = 'input[data-test="password"]';
  private loginButton = 'input[data-test="login-button"]';
  private errorMessage = 'h3[data-test="error"]';

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await super.goto(this.baseURL);
  }

  async login(username: string, password: string) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async getErrorMessage() {
    return await this.page.locator(this.errorMessage).textContent();
  }

  async isErrorMessageVisible() {
    return await this.page.locator(this.errorMessage).isVisible();
  }
}
