import { Page, Locator, expect } from "@playwright/test";

export class BasePage {
  readonly page: Page;
  readonly header: Locator;
  readonly footer: Locator;
  readonly homeLink: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;
  readonly signupLoginLink: Locator;
  readonly testCasesLink: Locator;
  readonly apiTestingLink: Locator;
  readonly videoTutorialsLink: Locator;
  readonly contactUsLink: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;
  readonly loggedInUserText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator(".header-middle");
    this.footer = page.locator("#footer");
    this.homeLink = page.locator('a[href="/"]').first();
    this.productsLink = page.locator('a[href="/products"]');
    this.cartLink = page.locator('ul.navbar-nav a[href="/view_cart"]').first();
    this.signupLoginLink = page.locator('a[href="/login"]');
    this.testCasesLink = page.locator('a[href="/test_cases"]');
    this.apiTestingLink = page.locator('a[href="/api_list"]');
    this.videoTutorialsLink = page.locator(
      'a[href="https://www.youtube.com/c/AutomationExercise"]'
    );
    this.contactUsLink = page.locator('a[href="/contact_us"]');
    this.logoutLink = page.locator('a[href="/logout"]');
    this.deleteAccountLink = page.locator('a[href="/delete_account"]');
    this.loggedInUserText = page.locator("text=Logged in as").first();
  }

  async navigateToHome() {
    await this.page.goto("/", { waitUntil: "domcontentloaded" });
    await this.verifyPageLoaded();
  }

  async verifyPageLoaded() {
    await expect(this.header).toBeVisible();
    await expect(this.footer).toBeVisible();
  }

  async clickSignupLogin() {
    await this.signupLoginLink.click();
  }

  async clickProducts() {
    await Promise.all([
      this.page.waitForURL("**/products", { timeout: 15000 }),
      this.productsLink.click(),
    ]);
  }

  async clickCart() {
    await this.cartLink.click();
  }

  async clickContactUs() {
    await this.contactUsLink.click();
  }

  async clickLogout() {
    await Promise.all([
      this.page.waitForURL("**/login", { timeout: 15000 }),
      this.logoutLink.click(),
    ]);
  }

  async clickDeleteAccount() {
    await this.deleteAccountLink.click();
  }

  async verifyUserLoggedIn(username: string) {
    // More robust selector that looks for the specific logged in pattern
    const loggedInText = this.page.locator("text=Logged in as").first();

    // Wait for the element to be visible with longer timeout
    await expect(loggedInText).toBeVisible({ timeout: 10000 });
    await expect(loggedInText).toContainText(username);
  }

  async verifyUserLoggedOut() {
    // Wait for login page to load after logout
    await this.page.waitForURL("**/login");

    // Verify "Signup / Login" link is visible (user is logged out)
    await expect(this.signupLoginLink).toBeVisible({ timeout: 5000 });

    // Verify "Logged in as" text is NOT visible
    const loggedInText = this.page.locator("text=Logged in as").first();
    await expect(loggedInText).not.toBeVisible();
  }

  async scrollToBottom() {
    await this.page.evaluate(() =>
      window.scrollTo(0, document.body.scrollHeight)
    );
  }

  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async takeScreenshot(name: string) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }
}
