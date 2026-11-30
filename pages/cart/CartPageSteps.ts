import { Page } from '@playwright/test';
import { BaseStep } from '../../base/BaseStep';
import { CartPage } from './CartPage';

export class CartSteps extends BaseStep {
  private readonly cartPage: CartPage;

  constructor(page: Page) {
    super(page);
    this.cartPage = new CartPage(page);
  }

  async clickCheckout() {
    await this.cartPage.checkoutButton.click();
  }

  async expectProductName(productName: string) {
    await this.expectTextContains(this.cartPage.items, productName);
  }
}
