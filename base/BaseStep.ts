import { expect, Locator, Page } from '@playwright/test';

export class BaseStep {
  constructor(protected readonly page: Page) {}

  async openPageByUrl(path = '/') {
    await this.page.goto(path);
  }

  async expectUrl(url: string) {
    await expect(this.page).toHaveURL(url);
  }

  async expectTextEquals(locator: Locator, text: string) {
    await expect(locator).toHaveText(text);
  }

  async expectTextContains(locator: Locator, text: string) {
    await expect(locator).toContainText(text);
  }
}
