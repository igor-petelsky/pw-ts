import { test } from '../../fixtures/page-fixtures';
import { ErrorMessages } from '../../utils/enums/ErrorMessages.enum';
import { PageTitles } from '../../utils/enums/PageTitles.enum';
import { PageUrls } from '../../utils/enums/PageUrls.enum';
import { users } from '../../utils/test-data/users';

test.beforeEach(async ({ loginSteps }) => {
  await loginSteps.openPageByUrl(PageUrls.Login);
});

test('Successful sign in opens the product catalog', async ({ loginSteps, inventorySteps }) => {
  await loginSteps.signIn(users.standard.username, users.standard.password);
  await inventorySteps.expectUrl(PageUrls.Inventory);
  await inventorySteps.expectTitle(PageTitles.Products);
  await inventorySteps.expectItemsCount(6);
});

test('Invalid password displays an error', async ({ loginSteps }) => {
  await loginSteps.signIn(users.standard.username, 'wrong_password');
  await loginSteps.expectErrorEquals(ErrorMessages.InvalidCredentials);
  await loginSteps.expectUrl(PageUrls.Login);
});

test('Locked-out user cannot sign in', async ({ loginSteps }) => {
  await loginSteps.signIn(users.lockedOut.username, users.lockedOut.password);
  await loginSteps.expectErrorEquals(ErrorMessages.LockedOutUser);
  await loginSteps.expectUrl(PageUrls.Login);
});
