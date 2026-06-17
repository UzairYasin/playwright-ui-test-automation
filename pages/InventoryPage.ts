import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  private cartBadge = 'span[data-test="shopping-cart-badge"]';
  private cartLink = 'a[data-test="shopping-cart-link"]';
  private addToCartButtons = 'button[data-test*="add-to-cart"]';
  private productName = '.inventory_item_name';
  private productPrice = '.inventory_item_price';
  private sortDropdown = 'select.product_sort_container';
  private burgerMenuButton = 'button[id="react-burger-menu-btn"]';
  private logoutLink = 'a[id="logout_sidebar_link"]';

  constructor(page: Page) {
    super(page);
  }

  async getCartBadgeCount() {
    const badgeText = await this.page.locator(this.cartBadge).textContent();
    return badgeText ? parseInt(badgeText, 10) : 0;
  }

  async addItemToCart(itemIndex: number = 0) {
    const buttons = await this.page.locator(this.addToCartButtons);
    await buttons.nth(itemIndex).click();
  }

  async addMultipleItemsToCart(count: number) {
    for (let i = 0; i < count; i++) {
      await this.addItemToCart(i);
    }
  }

  async goToCart() {
    await this.page.click(this.cartLink);
  }

  async sortByPriceLowToHigh() {
    await this.page.selectOption(this.sortDropdown, 'lohi');
  }

  async getFirstProductPrice() {
    const prices = await this.page.locator(this.productPrice).allTextContents();
    if (prices.length > 0) {
      return parseFloat(prices[0].replace('$', ''));
    }
    return 0;
  }

  async getLastProductPrice() {
    const prices = await this.page.locator(this.productPrice).allTextContents();
    if (prices.length > 0) {
      return parseFloat(prices[prices.length - 1].replace('$', ''));
    }
    return 0;
  }

  async openBurgerMenu() {
    await this.page.click(this.burgerMenuButton);
  }

  async logout() {
    await this.openBurgerMenu();
    await this.page.click(this.logoutLink);
  }
}
