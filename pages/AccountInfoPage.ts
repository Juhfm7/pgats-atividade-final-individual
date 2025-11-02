import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AccountInfoPage extends BasePage {
  readonly titleMr: Locator;
  readonly titleMrs: Locator;
  readonly nameInput: Locator;
  readonly passwordInput: Locator;
  readonly daySelect: Locator;
  readonly monthSelect: Locator;
  readonly yearSelect: Locator;
  readonly newsletterCheckbox: Locator;
  readonly offersCheckbox: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly companyInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly countrySelect: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly createAccountButton: Locator;
  readonly accountInfoHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.titleMr = page.locator("#id_gender1");
    this.titleMrs = page.locator("#id_gender2");
    this.nameInput = page.locator('[data-qa="name"]');
    this.passwordInput = page.locator('[data-qa="password"]');
    this.daySelect = page.locator('[data-qa="days"]');
    this.monthSelect = page.locator('[data-qa="months"]');
    this.yearSelect = page.locator('[data-qa="years"]');
    this.newsletterCheckbox = page.locator("#newsletter");
    this.offersCheckbox = page.locator("#optin");
    this.firstNameInput = page.locator('[data-qa="first_name"]');
    this.lastNameInput = page.locator('[data-qa="last_name"]');
    this.companyInput = page.locator('[data-qa="company"]');
    this.address1Input = page.locator('[data-qa="address"]');
    this.address2Input = page.locator('[data-qa="address2"]');
    this.countrySelect = page.locator('[data-qa="country"]');
    this.stateInput = page.locator('[data-qa="state"]');
    this.cityInput = page.locator('[data-qa="city"]');
    this.zipcodeInput = page.locator('[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');
    this.accountInfoHeading = page.locator("text=Enter Account Information");
  }

  async verifyAccountInfoPageVisible() {
    await expect(this.accountInfoHeading).toBeVisible();
  }

  async fillAccountInformation(accountData: any) {
    // Select title
    if (accountData.title === "Mr") {
      await this.titleMr.check();
    } else {
      await this.titleMrs.check();
    }

    // Fill account info
    await this.passwordInput.fill(accountData.password);
    await this.daySelect.selectOption(accountData.day);
    await this.monthSelect.selectOption(accountData.month);
    await this.yearSelect.selectOption(accountData.year);

    // Check newsletter and offers
    if (accountData.newsletter) {
      await this.newsletterCheckbox.check();
    }
    if (accountData.offers) {
      await this.offersCheckbox.check();
    }

    // Fill address information
    await this.firstNameInput.fill(accountData.firstName);
    await this.lastNameInput.fill(accountData.lastName);
    await this.companyInput.fill(accountData.company);
    await this.address1Input.fill(accountData.address1);
    await this.address2Input.fill(accountData.address2);
    await this.countrySelect.selectOption(accountData.country);
    await this.stateInput.fill(accountData.state);
    await this.cityInput.fill(accountData.city);
    await this.zipcodeInput.fill(accountData.zipcode);
    await this.mobileNumberInput.fill(accountData.mobileNumber);
  }

  async createAccount() {
    await this.createAccountButton.click();
  }
}
