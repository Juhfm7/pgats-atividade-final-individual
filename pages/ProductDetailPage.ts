import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductDetailPage extends BasePage {
  readonly productName: Locator;
  readonly productCategory: Locator;
  readonly productPrice: Locator;
  readonly productAvailability: Locator;
  readonly productCondition: Locator;
  readonly productBrand: Locator;
  readonly productImages: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly reviewSection: Locator;
  readonly reviewNameInput: Locator;
  readonly reviewEmailInput: Locator;
  readonly reviewTextArea: Locator;
  readonly submitReviewButton: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.locator(".product-information h2");
    this.productCategory = page.locator(
      '.product-information p:has-text("Category:")'
    );
    this.productPrice = page.locator(".product-information span span");
    this.productAvailability = page.locator(
      '.product-information p:has-text("Availability:")'
    );
    this.productCondition = page.locator(
      '.product-information p:has-text("Condition:")'
    );
    this.productBrand = page.locator(
      '.product-information p:has-text("Brand:")'
    );
    this.productImages = page.locator(".product-details .view-product img");
    this.quantityInput = page.locator("#quantity");
    this.addToCartButton = page.locator(".btn.btn-default.cart");
    this.reviewSection = page.locator(".category-tab");
    this.reviewNameInput = page.locator("#name");
    this.reviewEmailInput = page.locator("#email");
    this.reviewTextArea = page.locator("#review");
    this.submitReviewButton = page.locator("#button-review");
  }

  async verifyProductDetailVisible() {
    await expect(this.productName).toBeVisible();
    await expect(this.productCategory).toBeVisible();
    await expect(this.productPrice).toBeVisible();
    await expect(this.productAvailability).toBeVisible();
    await expect(this.productCondition).toBeVisible();
    await expect(this.productBrand).toBeVisible();
  }

  async verifyProductImages() {
    await expect(this.productImages.first()).toBeVisible();
  }

  async getProductName(): Promise<string> {
    return (await this.productName.textContent()) || "";
  }

  async addToCart(quantity: number = 1) {
    await this.quantityInput.fill(quantity.toString());
    await this.addToCartButton.click();
  }

  async addReview(name: string, email: string, review: string) {
    await this.reviewNameInput.fill(name);
    await this.reviewEmailInput.fill(email);
    await this.reviewTextArea.fill(review);
    await this.submitReviewButton.click();
  }

  async verifyReviewSubmitted() {
    await expect(
      this.page.locator("text=Thank you for your review.")
    ).toBeVisible();
  }
}
