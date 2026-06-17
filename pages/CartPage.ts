import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private checkoutButton = 'button[data-test="checkout"]';

  constructor(page: Page) {
    super(page);
  }

  async clickCheckout() {
    await this.page.click(this.checkoutButton);
  }
}
