import { BasePage } from '../../base/BasePage';

export class LoginPage extends BasePage {
  readonly username = this.page.getByTestId('username');
  readonly password = this.page.getByTestId('password');
  readonly loginButton = this.page.getByTestId('login-button');
  readonly errorMessage = this.page.getByTestId('error');
}
