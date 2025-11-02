import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly registerLoginLink: Locator;
  readonly subscriptionHeading: Locator;
  readonly subscriptionInput: Locator;
  readonly subscribeButton: Locator;
  readonly cartInfoTable: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator("#cart_info_table tbody tr");
    this.proceedToCheckoutButton = page.locator(".btn.btn-default.check_out");
    this.registerLoginLink = page.locator("text=Register / Login");
    this.subscriptionHeading = page.locator("text=Subscription").first();
    this.subscriptionInput = page.locator("#susbscribe_email");
    this.subscribeButton = page.locator("#subscribe");
    this.cartInfoTable = page.locator("#cart_info_table");
    this.emptyCartMessage = page.locator("text=Cart is empty!");
  }

  async verifyCartPageVisible() {
    // Verificar se estamos na página do carrinho através do breadcrumb
    await expect(this.page.locator("text=Shopping Cart")).toBeVisible();
  }

  async verifyCartHasProducts() {
    await expect(this.cartInfoTable).toBeVisible();
  }

  async verifyProductInCart(productName: string) {
    await expect(this.page.locator(`text=${productName}`)).toBeVisible();
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }

  async clickRegisterLogin() {
    await this.registerLoginLink.click();
  }

  async verifyCartEmpty() {
    await expect(this.emptyCartMessage).toBeVisible();
  }

  async removeProductFromCart(productIndex: number = 0) {
    const removeButtons = this.page.locator(".cart_quantity_delete");
    await removeButtons.nth(productIndex).click();
  }

  async getCartItemsCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async subscribeInCart(email: string) {
    await this.scrollToBottom();
    await expect(this.subscriptionHeading).toBeVisible();
    await this.subscriptionInput.fill(email);
    await this.subscribeButton.click();
  }
}
