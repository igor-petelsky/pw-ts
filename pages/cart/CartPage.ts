import { BasePage } from '../../base/BasePage';

export class CartPage extends BasePage {
  readonly items = this.page.getByTestId('inventory-item');
  readonly checkoutButton = this.page.getByTestId('checkout');
}
