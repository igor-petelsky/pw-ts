import { Page } from '@playwright/test';
import { BaseStep } from '../../base/BaseStep';
import { LoginPage } from './LoginPage';

export class LoginSteps extends BaseStep {
  private readonly loginPage: LoginPage;

  constructor(page: Page) {
    super(page);
    this.loginPage = new LoginPage(page);
  }

  async signIn(username: string, password: string) {
    await this.loginPage.username.fill(username);
    await this.loginPage.password.fill(password);
    await this.loginPage.loginButton.click();
  }

  async expectErrorEquals(text: string) {
    await this.expectTextEquals(this.loginPage.errorMessage, text);
  }

  async expectErrorContains(text: string) {
    await this.expectTextContains(this.loginPage.errorMessage, text);
  }
}
