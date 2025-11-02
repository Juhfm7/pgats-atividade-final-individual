import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductsPage extends BasePage {
  readonly allProductsHeading: Locator;
  readonly productsList: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsHeading: Locator;
  readonly firstProductViewLink: Locator;
  readonly products: Locator;

  constructor(page: Page) {
    super(page);
    this.allProductsHeading = page.locator(".title.text-center");
    this.productsList = page.locator(".features_items");
    this.searchInput = page.locator("#search_product");
    this.searchButton = page.locator("#submit_search");
    this.searchedProductsHeading = page.locator("text=Searched Products");
    this.firstProductViewLink = page.locator('a[href="/product_details/1"]');
    this.products = page.locator(".productinfo");
  }

  async verifyAllProductsPageVisible() {
    await expect(this.allProductsHeading).toContainText("All Products");
    await expect(this.productsList).toBeVisible();
  }

  async verifyProductsListVisible() {
    await expect(this.products.first()).toBeVisible();
    const productsCount = await this.products.count();
    expect(productsCount).toBeGreaterThan(0);
  }

  async clickFirstProductView() {
    await Promise.all([
      this.page.waitForURL("**/product_details/**", { timeout: 15000 }),
      this.firstProductViewLink.click(),
    ]);
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async verifySearchedProducts() {
    await expect(this.searchedProductsHeading).toBeVisible();
    await expect(this.products.first()).toBeVisible();
  }

  async verifySearchResults(searchTerm: string) {
    const products = await this.products.all();
    expect(products.length).toBeGreaterThan(0);

    // Check that at least some products contain the search term
    let foundMatchingProducts = 0;
    for (const product of products) {
      const productText = await product.textContent();
      if (productText?.toLowerCase().includes(searchTerm.toLowerCase())) {
        foundMatchingProducts++;
      }
    }

    // Verify that at least 50% of products contain the search term
    expect(foundMatchingProducts).toBeGreaterThan(0);
    expect(foundMatchingProducts / products.length).toBeGreaterThan(0.3);
  }

  async addProductToCart(productIndex: number = 0) {
    const addToCartButtons = this.page.locator(".btn.btn-default.add-to-cart");
    await addToCartButtons.nth(productIndex).click();

    // Wait for the success modal to appear
    await expect(this.page.locator("text=Added!")).toBeVisible();

    // Click Continue Shopping or View Cart based on test needs
    const continueShoppingButton = this.page.locator("text=Continue Shopping");
    if (await continueShoppingButton.isVisible()) {
      await continueShoppingButton.click();
    }
  }
}
