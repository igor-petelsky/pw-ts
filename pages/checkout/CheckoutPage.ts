import { BasePage } from '../../base/BasePage';

export class CheckoutPage extends BasePage {
  readonly firstName = this.page.getByTestId('firstName');
  readonly lastName = this.page.getByTestId('lastName');
  readonly postalCode = this.page.getByTestId('postalCode');
  readonly continueButton = this.page.getByTestId('continue');
  readonly errorMessage = this.page.getByTestId('error');
  readonly finishButton = this.page.getByTestId('finish');
  readonly completeHeader = this.page.getByTestId('complete-header');
}
