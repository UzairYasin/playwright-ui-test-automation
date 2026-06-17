import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  private firstNameInput = 'input[data-test="firstName"]';
  private lastNameInput = 'input[data-test="lastName"]';
  private zipInput = 'input[data-test="postalCode"]';
  private continueButton = 'input[data-test="continue"]';
  private finishButton = 'button[data-test="finish"]';
  private successMessage = 'h2[class*="complete-header"]';

  constructor(page: Page) {
    super(page);
  }

  async fillCheckoutInfo(firstName: string, lastName: string, zip: string) {
    await this.page.fill(this.firstNameInput, firstName);
    await this.page.fill(this.lastNameInput, lastName);
    await this.page.fill(this.zipInput, zip);
    await this.page.click(this.continueButton);
  }

  async completeOrder() {
    await this.page.click(this.finishButton);
  }

  async getSuccessMessage() {
    return await this.page.locator(this.successMessage).textContent();
  }

  async isSuccessMessageVisible() {
    return await this.page.locator(this.successMessage).isVisible();
  }
}
