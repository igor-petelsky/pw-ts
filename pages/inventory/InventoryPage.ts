import { BasePage } from '../../base/BasePage';

export class InventoryPage extends BasePage {
  readonly title = this.page.getByTestId('title');
  readonly items = this.page.getByTestId('inventory-item');
  readonly itemPrices = this.page.getByTestId('inventory-item-price');
  readonly sortContainer = this.page.getByTestId('product-sort-container');
  readonly cartButton = this.page.getByTestId('shopping-cart-link');
  readonly cartBadge = this.page.getByTestId('shopping-cart-badge');
}
