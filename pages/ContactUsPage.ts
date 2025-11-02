import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ContactUsPage extends BasePage {
  readonly getInTouchHeading: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageInput: Locator;
  readonly fileUpload: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly homeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.getInTouchHeading = page.locator("text=Get In Touch");
    this.nameInput = page.locator('[data-qa="name"]');
    this.emailInput = page.locator('[data-qa="email"]');
    this.subjectInput = page.locator('[data-qa="subject"]');
    this.messageInput = page.locator('[data-qa="message"]');
    this.fileUpload = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('[data-qa="submit-button"]');
    this.successMessage = page.locator(".status.alert.alert-success");
    this.homeButton = page.locator(".btn.btn-success");
  }

  async verifyContactUsPageVisible() {
    await expect(this.getInTouchHeading).toBeVisible();
  }

  async fillContactForm(contactData: any) {
    await this.nameInput.fill(contactData.name);
    await this.emailInput.fill(contactData.email);
    await this.subjectInput.fill(contactData.subject);
    await this.messageInput.fill(contactData.message);

    if (contactData.file) {
      await this.fileUpload.setInputFiles(contactData.file);
    }
  }

  async submitForm() {
    // Set up dialog handler before clicking
    this.page.once("dialog", async (dialog) => {
      await dialog.accept();
    });
    await this.submitButton.click();

    // Wait for basic page load instead of networkidle due to ads
    await this.page.waitForLoadState("domcontentloaded");
  }

  async verifySuccessMessage() {
    // Wait for the success message to appear and be visible
    await this.page.waitForSelector(".status.alert.alert-success", {
      state: "visible",
      timeout: 15000,
    });

    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toContainText(
      "Success! Your details have been submitted successfully."
    );
  }

  async clickHome() {
    await this.homeButton.click();
  }
}
