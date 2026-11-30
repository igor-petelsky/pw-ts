import { expect, test as base } from '@playwright/test';
import { CartSteps } from '../pages/cart/CartPageSteps';
import { CheckoutSteps } from '../pages/checkout/CheckoutPageSteps';
import { InventorySteps } from '../pages/inventory/InventoryPageSteps';
import { LoginSteps } from '../pages/login/LoginPageSteps';

interface PageSteps {
  loginSteps: LoginSteps;
  inventorySteps: InventorySteps;
  cartSteps: CartSteps;
  checkoutSteps: CheckoutSteps;
}

export const test = base.extend<PageSteps>({
  loginSteps: async ({ page }, use) => use(new LoginSteps(page)),
  inventorySteps: async ({ page }, use) => use(new InventorySteps(page)),
  cartSteps: async ({ page }, use) => use(new CartSteps(page)),
  checkoutSteps: async ({ page }, use) => use(new CheckoutSteps(page)),
});

export { expect };
