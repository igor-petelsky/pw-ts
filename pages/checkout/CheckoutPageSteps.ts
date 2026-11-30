import { Page } from '@playwright/test';
import { BaseStep } from '../../base/BaseStep';
import { CheckoutPage } from './CheckoutPage';

export class CheckoutSteps extends BaseStep {
  private readonly checkoutPage: CheckoutPage;

  constructor(page: Page) {
    super(page);
    this.checkoutPage = new CheckoutPage(page);
  }

  async fillInformationAndSubmit(firstName: string, lastName: string, postalCode: string) {
    await this.checkoutPage.firstName.fill(firstName);
    await this.checkoutPage.lastName.fill(lastName);
    await this.checkoutPage.postalCode.fill(postalCode);
    await this.checkoutPage.continueButton.click();
  }

  async fillFirstName(firstName: string) {
    await this.checkoutPage.firstName.fill(firstName);
  }

  async fillLastName(lastName: string) {
    await this.checkoutPage.lastName.fill(lastName);
  }

  async fillPostalCode(postalCode: string) {
    await this.checkoutPage.postalCode.fill(postalCode);
  }

  async clearPostalCode() {
    await this.checkoutPage.postalCode.clear();
  }

  async continue() {
    await this.checkoutPage.continueButton.click();
  }

  async finish() {
    await this.checkoutPage.finishButton.click();
  }

  async expectError(text: string) {
    await this.expectTextEquals(this.checkoutPage.errorMessage, text);
  }

  async expectCompleteHeader(text: string) {
    await this.expectTextEquals(this.checkoutPage.completeHeader, text);
  }
}
