import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  readonly subscriptionHeading: Locator;
  readonly subscriptionInput: Locator;
  readonly subscribeButton: Locator;
  readonly successMessage: Locator;
  readonly featuredItems: Locator;
  readonly recommendedItems: Locator;
  readonly categoryMenu: Locator;
  readonly brands: Locator;

  constructor(page: Page) {
    super(page);
    this.subscriptionHeading = page.locator("text=Subscription").first();
    this.subscriptionInput = page.locator("#susbscribe_email");
    this.subscribeButton = page.locator("#subscribe");
    this.successMessage = page.locator(".alert-success");
    this.featuredItems = page.locator(".features_items");
    this.recommendedItems = page.locator(".recommended_items");
    this.categoryMenu = page.locator(".category-products");
    this.brands = page.locator(".brands_products");
  }

  async verifyHomePageVisible() {
    await expect(this.featuredItems).toBeVisible();
    await expect(
      this.page
        .locator("text=Full-Fledged practice website for Automation Engineers")
        .first()
    ).toBeVisible();
  }

  async scrollToSubscription() {
    await this.scrollToBottom();
    await expect(this.subscriptionHeading).toBeVisible();
  }

  async subscribeToNewsletter(email: string) {
    await this.subscriptionInput.fill(email);
    await this.subscribeButton.click();
  }

  async verifySubscriptionSuccess() {
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toContainText(
      "You have been successfully subscribed!"
    );
  }

  async verifyRecommendedItemsVisible() {
    await expect(this.recommendedItems).toBeVisible();
  }

  async verifyCategoriesVisible() {
    await expect(this.categoryMenu).toBeVisible();
    await expect(this.page.locator("text=WOMEN")).toBeVisible();
    await expect(this.page.locator("text=MEN")).toBeVisible();
    await expect(this.page.locator("text=KIDS")).toBeVisible();
  }

  async verifyBrandsVisible() {
    await expect(this.brands).toBeVisible();
  }
}
