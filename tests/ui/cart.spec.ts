import { test } from '../../fixtures/page-fixtures';
import { ProductNames } from '../../utils/enums/ProductNames.enum';
import { users } from '../../utils/test-data/users';

test.beforeEach(async ({ loginSteps }) => {
  await loginSteps.openPageByUrl();
  await loginSteps.signIn(users.standard.username, users.standard.password);
});

test('Added product is shown in the cart', async ({ inventorySteps, cartSteps }) => {
  const productName = ProductNames.Backpack;
  await inventorySteps.addProductToCart(productName);
  await inventorySteps.expectCartBadge('1');
  await inventorySteps.clickCart();
  await cartSteps.expectProductName(productName);
});
