import { test } from '../../fixtures/page-fixtures';
import { ProductSortOptions } from '../../utils/enums/ProductSortOptions.enum';
import { users } from '../../utils/test-data/users';

test.beforeEach(async ({ loginSteps }) => {
  await loginSteps.openPageByUrl();
  await loginSteps.signIn(users.standard.username, users.standard.password);
});

test('Products can be sorted by name Z-A', async ({ inventorySteps }) => {
  await inventorySteps.selectSortOption(ProductSortOptions.NameDescending);
  await inventorySteps.expectProductsSorted(ProductSortOptions.NameDescending);
});

test('Products can be sorted by price low to high', async ({ inventorySteps }) => {
  await inventorySteps.selectSortOption(ProductSortOptions.PriceLowToHigh);
  await inventorySteps.expectProductsSorted(ProductSortOptions.PriceLowToHigh);
});
