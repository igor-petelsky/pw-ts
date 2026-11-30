import { test } from '../../fixtures/page-fixtures';
import { ErrorMessages } from '../../utils/enums/ErrorMessages.enum';
import { PageUrls } from '../../utils/enums/PageUrls.enum';
import { ProductNames } from '../../utils/enums/ProductNames.enum';
import { checkoutInformation } from '../../utils/test-data/checkout';
import { users } from '../../utils/test-data/users';

test.beforeEach(async ({ loginSteps }) => {
  await loginSteps.openPageByUrl();
  await loginSteps.signIn(users.standard.username, users.standard.password);
});

test('Checkout completes and confirms the order', async ({ inventorySteps, cartSteps, checkoutSteps }) => {
  await inventorySteps.addProductToCart(ProductNames.Backpack);
  await inventorySteps.clickCart();
  await cartSteps.clickCheckout();
  await checkoutSteps.fillInformationAndSubmit(
    checkoutInformation.firstName,
    checkoutInformation.lastName,
    checkoutInformation.postalCode,
  );
  await checkoutSteps.expectUrl(PageUrls.CheckoutStepTwo);
  await checkoutSteps.finish();
  await checkoutSteps.expectUrl(PageUrls.CheckoutComplete);
  await checkoutSteps.expectCompleteHeader('Thank you for your order!');
});

test('Checkout requires last name and postal code', async ({ inventorySteps, cartSteps, checkoutSteps }) => {
  await inventorySteps.addProductToCart(ProductNames.Backpack);
  await inventorySteps.clickCart();
  await cartSteps.clickCheckout();
  await checkoutSteps.fillFirstName(checkoutInformation.firstName);
  await checkoutSteps.fillPostalCode(checkoutInformation.postalCode);
  await checkoutSteps.continue();
  await checkoutSteps.expectError(ErrorMessages.CheckoutLastNameRequired);
  await checkoutSteps.fillLastName(checkoutInformation.lastName);
  await checkoutSteps.clearPostalCode();
  await checkoutSteps.continue();
  await checkoutSteps.expectError(ErrorMessages.CheckoutPostalCodeRequired);
  await checkoutSteps.expectUrl(PageUrls.CheckoutStepOne);
});
