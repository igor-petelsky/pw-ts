import { expect, Page } from "@playwright/test";
import { BaseStep } from "../../base/BaseStep";
import { ProductSortOptions } from "../../utils/enums/ProductSortOptions.enum";
import { InventoryPage } from "./InventoryPage";

export class InventorySteps extends BaseStep {
  private readonly inventoryPage: InventoryPage;

  constructor(page: Page) {
    super(page);
    this.inventoryPage = new InventoryPage(page);
  }

  async expectTitle(text: string) {
    await this.expectTextEquals(this.inventoryPage.title, text);
  }

  async expectItemsCount(expectedCount: number) {
    await expect(this.inventoryPage.items).toHaveCount(expectedCount);
  }

  async selectSortOption(option: ProductSortOptions) {
    await this.inventoryPage.sortContainer.selectOption(option);
  }

  async productNames() {
    return this.inventoryPage.items
      .getByTestId("inventory-item-name")
      .allTextContents();
  }

  async productPrices() {
    const prices = await this.inventoryPage.itemPrices.allTextContents();
    return prices.map((price) => Number(price.replace("$", "")));
  }

  async addProductToCart(productName: string) {
    const product = this.inventoryPage.items.filter({ hasText: productName });
    await product.getByRole("button", { name: "Add to cart" }).click();
  }

  async expectCartBadge(text: string) {
    await this.expectTextEquals(this.inventoryPage.cartBadge, text);
  }

  async clickCart() {
    await this.inventoryPage.cartButton.click();
  }

  async expectProductsSorted(sortOption: ProductSortOptions) {
    const values =
      sortOption === ProductSortOptions.NameAscending ||
      sortOption === ProductSortOptions.NameDescending
        ? await this.productNames()
        : await this.productPrices();

    const sortedValues = [...values].sort((a, b) => {
      switch (sortOption) {
        case ProductSortOptions.NameAscending:
          return String(a).localeCompare(String(b));

        case ProductSortOptions.NameDescending:
          return String(b).localeCompare(String(a));

        case ProductSortOptions.PriceLowToHigh:
          return Number(a) - Number(b);

        case ProductSortOptions.PriceHighToLow:
          return Number(b) - Number(a);
      }
    });

    expect(values).toEqual(sortedValues);
  }
}
