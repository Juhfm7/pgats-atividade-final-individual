import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SignupLoginPage extends BasePage {
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  readonly loginHeading: Locator;
  readonly signupHeading: Locator;
  readonly errorMessage: Locator;
  readonly loginForm: Locator;
  readonly signupForm: Locator;

  constructor(page: Page) {
    super(page);
    this.loginEmailInput = page.locator('[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.signupNameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    this.loginHeading = page.locator("text=Login to your account");
    this.signupHeading = page.locator("text=New User Signup!");
    this.errorMessage = page.locator(".login-form p", { hasText: "incorrect" });
    this.loginForm = page.locator(".login-form");
    this.signupForm = page.locator(".signup-form");
  }

  async verifyLoginPageVisible() {
    await expect(this.loginHeading).toBeVisible();
    await expect(this.signupHeading).toBeVisible();
  }

  async loginUser(email: string, password: string) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  async signupUser(name: string, email: string) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  async verifyLoginError() {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(
      "Your email or password is incorrect!"
    );
  }

  async verifySignupError() {
    await expect(
      this.page.locator("text=Email Address already exist!")
    ).toBeVisible();
  }

  async verifyLoginFormVisible() {
    await expect(this.loginForm).toBeVisible();
  }

  async verifySignupFormVisible() {
    await expect(this.signupForm).toBeVisible();
  }
}
