import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AccountCreatedPage extends BasePage {
  readonly accountCreatedHeading: Locator;
  readonly continueButton: Locator;
  readonly congratsText: Locator;

  constructor(page: Page) {
    super(page);
    this.accountCreatedHeading = page.locator('[data-qa="account-created"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
    this.congratsText = page.locator("text=Congratulations!");
  }

  async verifyAccountCreated() {
    await expect(this.accountCreatedHeading).toBeVisible();
    await expect(this.accountCreatedHeading).toContainText("Account Created!");
  }

  async clickContinue() {
    await this.continueButton.click();
  }
}
